import os
import tempfile
import jwt
from datetime import datetime, timezone, timedelta
from cryptography.hazmat.primitives.asymmetric import rsa
from fastapi.testclient import TestClient

# Use isolated temporary SQLite DB for tests
tmp_db = tempfile.NamedTemporaryFile(suffix=".db", delete=False)
tmp_db.close()
os.environ["NAMMA_DB_PATH"] = tmp_db.name
os.environ["CLERK_JWKS_URL"] = "https://example.clerk.accounts.dev/.well-known/jwks.json"

from api.main import app  # noqa: E402
from api.db import init_db  # noqa: E402
import api.clerk_auth as clerk_auth  # noqa: E402

init_db()
client = TestClient(app)

# Generate ephemeral RSA keypair to test real RS256 Clerk JWT verification
_private_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
_public_key = _private_key.public_key()


class _MockSigningKey:
    def __init__(self, key):
        self.key = key


class _MockJWKClient:
    uri = os.environ["CLERK_JWKS_URL"]

    def get_signing_key_from_jwt(self, token):
        return _MockSigningKey(_public_key)


clerk_auth._jwks_client = _MockJWKClient()
clerk_auth.CLERK_ISSUER = ""
os.environ["CLERK_ISSUER"] = ""


def make_clerk_jwt(sub: str, name: str, exp_minutes: int = 15) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": sub,
        "name": name,
        "iat": int(now.timestamp()),
        "exp": int((now + timedelta(minutes=exp_minutes)).timestamp()),
    }
    return jwt.encode(payload, _private_key, algorithm="RS256")


def test_clerk_auth_journal_and_buddy_isolation():
    # Unauthenticated access to private endpoints is rejected
    assert client.get("/auth/me").status_code == 401
    assert client.get("/journal").status_code == 401

    # Expired Clerk token is rejected
    expired_tok = make_clerk_jwt("user_expired", "Expired", exp_minutes=-5)
    assert client.get("/auth/me", headers={"Authorization": f"Bearer {expired_tok}"}).status_code == 401

    # Two distinct Clerk users
    alice_tok = make_clerk_jwt("user_alice_clerk", "Alice")
    bob_tok = make_clerk_jwt("user_bob_clerk", "Bob")
    alice_hdr = {"Authorization": f"Bearer {alice_tok}"}
    bob_hdr = {"Authorization": f"Bearer {bob_tok}"}

    # Auto-provisioned via Clerk sub; college_verified starts False until institutional email verified
    alice_me = client.get("/auth/me", headers=alice_hdr)
    assert alice_me.status_code == 200
    assert alice_me.json()["user"]["college_verified"] is False

    # Verify institutional emails via /auth/profile
    assert client.patch(
        "/auth/profile",
        json={"display_name": "Alice", "college_email": "alice@college.edu"},
        headers=alice_hdr,
    ).json()["user"]["college_verified"] is True

    assert client.patch(
        "/auth/profile",
        json={"display_name": "Bob", "college_email": "bob@college.edu"},
        headers=bob_hdr,
    ).json()["user"]["college_verified"] is True

    # Account-isolated Private Journal
    j_res = client.post(
        "/journal",
        json={"title": "Quiet evening", "content": "Private reflection."},
        headers=alice_hdr,
    )
    assert j_res.status_code == 200
    entry_id = j_res.json()["entry"]["entry_id"]

    assert len(client.get("/journal", headers=bob_hdr).json()["entries"]) == 0
    assert client.delete(f"/journal/{entry_id}", headers=bob_hdr).status_code == 404

    # Real Buddy discovery, friend request, accept, chat, and block
    assert client.put(
        "/buddy/profile",
        json={"short_intro": "Quiet study", "interests": ["Books"], "is_discoverable": True},
        headers=alice_hdr,
    ).status_code == 200
    assert client.put(
        "/buddy/profile",
        json={"short_intro": "Chai & study", "interests": ["Books"], "is_discoverable": True},
        headers=bob_hdr,
    ).status_code == 200

    disc = client.get("/buddy/discover", headers=alice_hdr).json()["profiles"]
    assert any(p["id"] == "user_bob_clerk" for p in disc)

    req_id = client.post(
        "/buddy/requests",
        json={"receiver_id": "user_bob_clerk", "intro_note": "Study together?"},
        headers=alice_hdr,
    ).json()["request_id"]

    conn_id = client.post(
        f"/buddy/requests/{req_id}/respond",
        json={"action": "accept"},
        headers=bob_hdr,
    ).json()["connection_id"]

    assert client.post(
        f"/buddy/conversations/{conn_id}/messages",
        json={"body": "Hello from Clerk-verified Bob!"},
        headers=bob_hdr,
    ).status_code == 200

    msgs = client.get(f"/buddy/conversations/{conn_id}/messages", headers=alice_hdr).json()["messages"]
    assert len(msgs) == 1

    # Block removes connection & prevents further requests
    assert client.post("/buddy/block", json={"target_user_id": "user_bob_clerk"}, headers=alice_hdr).status_code == 200
    assert client.post(
        "/buddy/requests",
        json={"receiver_id": "user_alice_clerk"},
        headers=bob_hdr,
    ).status_code == 403


def test_two_user_buddy_radar_without_college_verification():
    from api.db import get_conn

    # Two independent accounts without college email verification
    u1_tok = make_clerk_jwt("radar_user_1", "Aarav")
    u2_tok = make_clerk_jwt("radar_user_2", "Meera")
    u3_tok = make_clerk_jwt("radar_user_3", "FarAway")
    h1 = {"Authorization": f"Bearer {u1_tok}"}
    h2 = {"Authorization": f"Bearer {u2_tok}"}
    h3 = {"Authorization": f"Bearer {u3_tok}"}

    # Confirm college_verified stays False (not falsely marked verified)
    assert client.get("/auth/me", headers=h1).json()["user"]["college_verified"] is False
    assert client.get("/auth/me", headers=h2).json()["user"]["college_verified"] is False

    # Enable discoverability without college verification
    assert client.put("/buddy/profile", json={"is_discoverable": True, "interests": ["Music"]}, headers=h1).status_code == 200
    assert client.put("/buddy/profile", json={"is_discoverable": True, "interests": ["Art"]}, headers=h2).status_code == 200
    assert client.put("/buddy/profile", json={"is_discoverable": True}, headers=h3).status_code == 200

    # Discovery works without college verification
    disc = client.get("/buddy/discover", headers=h1).json()["profiles"]
    assert any(p["id"] == "radar_user_2" for p in disc)

    # Account 1 and Account 2 share nearby coordinates (~220m apart); Account 3 is >15km away
    # Also test a 4th user who goes straight to Radar without saving a profile first
    u4_tok = make_clerk_jwt("radar_user_4", "Kiran")
    h4 = {"Authorization": f"Bearer {u4_tok}"}
    lat1, lng1 = 12.971642, 77.594566
    lat2, lng2 = 12.973510, 77.595120
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": lat1, "lng": lng1}, headers=h1).status_code == 200
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": lat2, "lng": lng2}, headers=h2).status_code == 200
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": 13.1500, "lng": 77.6500}, headers=h3).status_code == 200
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": lat1, "lng": lng1}, headers=h4).status_code == 200
    assert client.get("/buddy/location", headers=h4).json()["location_enabled"] is True

    # Account 2 scans 1 km -> discovers Account 1 and Account 4, excludes self and out-of-range Account 3
    scan2 = client.post("/buddy/radar/scan", json={"lat": lat2, "lng": lng2, "radius_meters": 1000}, headers=h2)
    assert scan2.status_code == 200
    buddies2 = scan2.json()["buddies"]
    assert {b["id"] for b in buddies2} == {"radar_user_1", "radar_user_4"}
    u1_entry = next(b for b in buddies2 if b["id"] == "radar_user_1")
    assert u1_entry["displayName"] == "Aarav"
    assert u1_entry["approxLat"] != lat1  # Rounded approximate location only
    assert 100 <= u1_entry["approxDistanceMeters"] <= 400

    # Clean up Account 4 before mutual discovery checks
    assert client.post("/buddy/location", json={"location_enabled": False}, headers=h4).status_code == 200
    assert client.get("/buddy/location", headers=h4).json()["location_enabled"] is False

    # Mutual discovery: Account 1 scans 1 km -> discovers Account 2
    scan1 = client.post("/buddy/radar/scan", json={"lat": lat1, "lng": lng1, "radius_meters": 1000}, headers=h1)
    assert scan1.status_code == 200
    assert [b["id"] for b in scan1.json()["buddies"]] == ["radar_user_2"]

    # Stop sharing removes Account 2 from Account 1's scan
    assert client.post("/buddy/location", json={"location_enabled": False}, headers=h2).status_code == 200
    scan1_after_stop = client.post("/buddy/radar/scan", json={"lat": lat1, "lng": lng1, "radius_meters": 1000}, headers=h1)
    assert scan1_after_stop.json()["buddies"] == []

    # Re-enable Account 2, then simulate expired timestamp (>30 mins ago) -> cleaned up automatically
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": lat2, "lng": lng2}, headers=h2).status_code == 200
    conn = get_conn()
    expired_ts = (datetime.now(timezone.utc) - timedelta(minutes=45)).isoformat()
    conn.execute("UPDATE buddy_locations SET updated_at = ? WHERE user_id = ?", (expired_ts, "radar_user_2"))
    conn.commit()
    conn.close()
    scan1_expired = client.post("/buddy/radar/scan", json={"lat": lat1, "lng": lng1, "radius_meters": 1000}, headers=h1)
    assert scan1_expired.json()["buddies"] == []

    # Re-enable Account 2, then block Account 2 -> excluded from Radar
    assert client.post("/buddy/location", json={"location_enabled": True, "lat": lat2, "lng": lng2}, headers=h2).status_code == 200
    assert client.post("/buddy/block", json={"target_user_id": "radar_user_2"}, headers=h1).status_code == 200
    scan1_blocked = client.post("/buddy/radar/scan", json={"lat": lat1, "lng": lng1, "radius_meters": 1000}, headers=h1)
    assert scan1_blocked.json()["buddies"] == []


def test_stories_of_hope_moderation_workflow():
    author_tok = make_clerk_jwt("story_author", "Priya")
    other_tok = make_clerk_jwt("story_other", "Rohan")
    author_hdr = {"Authorization": f"Bearer {author_tok}"}
    other_hdr = {"Authorization": f"Bearer {other_tok}"}
    mod_hdr = {"X-API-Key": os.getenv("API_SECRET_KEY", "dev-only-secret-key")}

    # Submit a genuine hopeful story (anonymous)
    sub = client.post(
        "/stories",
        json={
            "title": "Taking one small step during finals",
            "content": "I felt overwhelmed all semester, so I finally spoke to a campus counsellor and started taking short evening walks.",
            "topic": "Academic Pressure",
            "is_anonymous": True,
        },
        headers=author_hdr,
    )
    assert sub.status_code == 200
    story_id = sub.json()["story_id"]
    assert sub.json()["status"] == "pending_review"

    # Pending story must NOT be public
    assert all(s["id"] != story_id for s in client.get("/stories").json()["stories"])

    # Another user cannot delete author's story
    assert client.delete(f"/stories/{story_id}", headers=other_hdr).status_code == 404

    # Moderator approves story with notes (notes must remain private)
    dec = client.post(
        f"/moderation/stories/{story_id}/decision",
        json={"status": "approved", "moderation_notes": "Internal mod note: safe & hopeful"},
        headers=mod_hdr,
    )
    assert dec.status_code == 200

    pub = [s for s in client.get("/stories").json()["stories"] if s["id"] == story_id]
    assert len(pub) == 1
    assert pub[0]["authorName"] == "Anonymous student"
    assert "moderationNotes" not in pub[0]
    assert "moderation_notes" not in pub[0]

    # Submit a flagged story and reject it -> stays hidden
    flagged = client.post(
        "/stories",
        json={
            "title": "Check out this link",
            "content": "Visit https://spam.example.com or email test@example.com for more details right now.",
            "topic": "Hope & Coping",
            "is_anonymous": False,
        },
        headers=author_hdr,
    )
    assert flagged.status_code == 200
    assert "spam_or_ads" in flagged.json()["auto_screen_flags"]
    assert "possible_pii" in flagged.json()["auto_screen_flags"]
    flagged_id = flagged.json()["story_id"]

    assert client.post(
        f"/moderation/stories/{flagged_id}/decision",
        json={"status": "rejected"},
        headers=mod_hdr,
    ).status_code == 200
    assert all(s["id"] != flagged_id for s in client.get("/stories").json()["stories"])
