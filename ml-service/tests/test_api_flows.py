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
