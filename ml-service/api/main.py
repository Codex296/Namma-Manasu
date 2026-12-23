"""
NAMMA MANASU & MANASU EARLY SUPPORT — FastAPI Backend
Provides persistent SQLite-backed endpoints for:
- Authentication & session management (scrypt password hashing, rate limiting)
- Account-isolated private journal entries
- Real MANASU BUDDY profiles, friend requests, connections, 1-to-1 chat, blocks, reports & notifications
- Privacy-first Buddy Radar geospatial discovery
- Voluntary wellbeing check-ins & ML status/prediction
"""

import os
import re
import json
import math
import uuid
import secrets
import logging
from collections import defaultdict
from datetime import datetime, timezone, timedelta
from typing import Optional, Dict, Any, List

from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from src.predict import load_validated_model, predict_support_need
from api.db import get_conn, init_db, now_iso
from api.clerk_auth import get_current_clerk_user

load_dotenv()

logger = logging.getLogger("namma_manasu")

API_SECRET_KEY = os.getenv("API_SECRET_KEY", "dev-only-secret-key")
ML_MODEL_DIR = os.getenv("ML_MODEL_DIR", "./models")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
ALLOWED_COLLEGE_DOMAINS = [
    d.strip().lower()
    for d in os.getenv("ALLOWED_COLLEGE_DOMAINS", "college.edu,ac.in,edu.in").split(",")
    if d.strip()
]

app = FastAPI(
    title="NAMMA MANASU API",
    version="2.0.0",
    description="Privacy-preserving backend for NAMMA MANASU accounts, private journal, MANASU BUDDY, and EARLY SUPPORT.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip().rstrip("/") for o in ALLOWED_ORIGINS if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    init_db()


# =============================================================================
# Security: Clerk Authentication & Institutional Domain Verification
# =============================================================================


def is_college_email_approved(email: Optional[str]) -> bool:
    if not email or "@" not in email:
        return False
    domain = email.strip().lower().split("@")[-1]
    return any(domain == d or domain.endswith(f".{d}") for d in ALLOWED_COLLEGE_DOMAINS)


def verify_api_key(x_api_key: Optional[str] = Header(default=None)):
    if x_api_key != API_SECRET_KEY:
        raise HTTPException(status_code=401, detail="Invalid or missing API key.")


# =============================================================================
# Profile & College Verification Endpoints (Authenticated via Clerk)
# =============================================================================

class ProfileUpdateRequest(BaseModel):
    display_name: str = Field(..., min_length=1, max_length=60)
    college_email: Optional[str] = None


@app.get("/auth/me")
def get_me(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    return {
        "user": {
            "user_id": current_user["user_id"],
            "display_name": current_user["display_name"],
            "college_email": current_user["college_email"],
            "college_verified": current_user["college_verified"],
        }
    }


@app.patch("/auth/profile")
def update_account_profile(payload: ProfileUpdateRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        verified = current_user["college_verified"]
        email = current_user["college_email"]
        if payload.college_email is not None:
            email = payload.college_email.strip()
            verified = is_college_email_approved(email)

        conn.execute(
            "UPDATE users SET display_name = ?, college_email = ?, college_verified = ? WHERE user_id = ?",
            (payload.display_name.strip(), email, 1 if verified else 0, current_user["user_id"]),
        )
        conn.commit()
        return {
            "user": {
                "user_id": current_user["user_id"],
                "display_name": payload.display_name.strip(),
                "college_email": email,
                "college_verified": bool(verified),
            }
        }
    finally:
        conn.close()


# =============================================================================
# Account-Isolated Private Journal Endpoints
# =============================================================================

class JournalEntryCreate(BaseModel):
    title: Optional[str] = Field(None, max_length=150)
    content: str = Field(..., min_length=1, max_length=25000)


class JournalEntryUpdate(BaseModel):
    title: Optional[str] = Field(None, max_length=150)
    content: str = Field(..., min_length=1, max_length=25000)


@app.get("/journal")
def list_journal_entries(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        rows = conn.execute(
            "SELECT entry_id, title, content, created_at, updated_at FROM journal_entries WHERE user_id = ? ORDER BY updated_at DESC",
            (current_user["user_id"],),
        ).fetchall()
        return {"entries": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.post("/journal")
def create_journal_entry(payload: JournalEntryCreate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    entry_id = str(uuid.uuid4())
    now = now_iso()
    conn = get_conn()
    try:
        conn.execute(
            "INSERT INTO journal_entries (entry_id, user_id, title, content, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
            (entry_id, current_user["user_id"], payload.title, payload.content, now, now),
        )
        conn.commit()
        return {
            "entry": {
                "entry_id": entry_id,
                "title": payload.title,
                "content": payload.content,
                "created_at": now,
                "updated_at": now,
            }
        }
    finally:
        conn.close()


@app.put("/journal/{entry_id}")
def update_journal_entry(entry_id: str, payload: JournalEntryUpdate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    now = now_iso()
    conn = get_conn()
    try:
        cur = conn.execute(
            "UPDATE journal_entries SET title = ?, content = ?, updated_at = ? WHERE entry_id = ? AND user_id = ?",
            (payload.title, payload.content, now, entry_id, current_user["user_id"]),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Journal entry not found.")
        return {"status": "updated", "updated_at": now}
    finally:
        conn.close()


@app.delete("/journal/{entry_id}")
def delete_journal_entry(entry_id: str, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        cur = conn.execute(
            "DELETE FROM journal_entries WHERE entry_id = ? AND user_id = ?",
            (entry_id, current_user["user_id"]),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Journal entry not found.")
        return {"status": "deleted"}
    finally:
        conn.close()


@app.get("/journal/export")
def export_journal_entries(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        rows = conn.execute(
            "SELECT entry_id, title, content, created_at, updated_at FROM journal_entries WHERE user_id = ? ORDER BY created_at DESC",
            (current_user["user_id"],),
        ).fetchall()
        return {"exported_at": now_iso(), "entries": [dict(r) for r in rows]}
    finally:
        conn.close()


class MoodCheckinSave(BaseModel):
    checkin_date: str = Field(..., pattern=r"^\d{4}-\d{2}-\d{2}$")
    mood_score: int = Field(..., ge=1, le=5)


@app.get("/mood-checkins")
def list_mood_checkins(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        rows = conn.execute(
            "SELECT checkin_date, mood_score, updated_at FROM mood_checkins WHERE user_id = ? ORDER BY checkin_date DESC",
            (current_user["user_id"],),
        ).fetchall()
        return {"checkins": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.post("/mood-checkins")
def save_mood_checkin(payload: MoodCheckinSave, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    now = now_iso()
    checkin_id = f"mood_{uuid.uuid4().hex[:12]}"
    conn = get_conn()
    try:
        conn.execute(
            """
            INSERT INTO mood_checkins (checkin_id, user_id, checkin_date, mood_score, updated_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(user_id, checkin_date) DO UPDATE SET
                mood_score = excluded.mood_score,
                updated_at = excluded.updated_at
            """,
            (checkin_id, current_user["user_id"], payload.checkin_date, payload.mood_score, now),
        )
        conn.commit()
        return {"status": "saved", "checkin_date": payload.checkin_date, "mood_score": payload.mood_score}
    finally:
        conn.close()


# =============================================================================
# Real MANASU BUDDY Endpoints (Profiles, Discovery, Requests, Chat, Safety)
# =============================================================================

class BuddyProfileUpdate(BaseModel):
    display_name: Optional[str] = Field(None, min_length=1, max_length=60)
    department: Optional[str] = Field(None, max_length=100)
    year_of_study: Optional[str] = Field(None, max_length=40)
    avatar_emoji: Optional[str] = Field(None, max_length=16)
    short_intro: str = Field("", max_length=500)
    interests: List[str] = []
    buddy_types: List[str] = []
    interaction_styles: List[str] = []
    availability: List[str] = []
    is_discoverable: bool = False


class FriendRequestCreate(BaseModel):
    receiver_id: str
    intro_note: Optional[str] = Field(None, max_length=300)


class FriendRequestRespond(BaseModel):
    action: str = Field(..., pattern="^(accept|decline)$")


class MessageCreate(BaseModel):
    body: str = Field(..., min_length=1, max_length=2000)


class BlockUserRequest(BaseModel):
    target_user_id: str


class ReportUserRequest(BaseModel):
    target_user_id: str
    category: str = Field(..., min_length=2, max_length=80)
    details: Optional[str] = Field(None, max_length=1000)


def create_notification(conn, user_id: str, ntype: str, message: str):
    conn.execute(
        "INSERT INTO notifications (notification_id, user_id, type, message, is_read, created_at) VALUES (?, ?, ?, ?, 0, ?)",
        (str(uuid.uuid4()), user_id, ntype, message, now_iso()),
    )


def is_blocked(conn, user_a: str, user_b: str) -> bool:
    row = conn.execute(
        "SELECT 1 FROM buddy_blocks WHERE (blocker_id = ? AND blocked_id = ?) OR (blocker_id = ? AND blocked_id = ?)",
        (user_a, user_b, user_b, user_a),
    ).fetchone()
    return row is not None


@app.get("/buddy/profile")
def get_my_buddy_profile(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        row = conn.execute(
            """
            SELECT u.user_id, u.display_name, u.college_verified,
                   p.department, p.year_of_study, p.avatar_emoji, p.short_intro,
                   p.interests_json, p.buddy_types_json, p.interaction_styles_json, p.availability_json,
                   p.is_discoverable, p.updated_at
            FROM users u
            LEFT JOIN buddy_profiles p ON p.user_id = u.user_id
            WHERE u.user_id = ?
            """,
            (current_user["user_id"],),
        ).fetchone()
        return {
            "profile": {
                "user_id": row["user_id"],
                "display_name": row["display_name"],
                "college_verified": bool(row["college_verified"]),
                "department": row["department"] or "",
                "year_of_study": row["year_of_study"] or "",
                "avatar_emoji": row["avatar_emoji"] or "",
                "short_intro": row["short_intro"] or "",
                "interests": json.loads(row["interests_json"] or "[]"),
                "buddy_types": json.loads(row["buddy_types_json"] or "[]"),
                "interaction_styles": json.loads(row["interaction_styles_json"] or "[]"),
                "availability": json.loads(row["availability_json"] or "[]"),
                "is_discoverable": bool(row["is_discoverable"]),
            }
        }
    finally:
        conn.close()


@app.put("/buddy/profile")
def update_my_buddy_profile(payload: BuddyProfileUpdate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    now = now_iso()
    conn = get_conn()
    try:
        clean_display_name = (payload.display_name or "").strip() or current_user["display_name"]
        if clean_display_name:
            conn.execute(
                "UPDATE users SET display_name = ? WHERE user_id = ?",
                (clean_display_name, current_user["user_id"]),
            )
        conn.execute(
            """
            INSERT INTO buddy_profiles (
                user_id, department, year_of_study, avatar_emoji, short_intro,
                interests_json, buddy_types_json, interaction_styles_json, availability_json,
                is_discoverable, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(user_id) DO UPDATE SET
                department = excluded.department,
                year_of_study = excluded.year_of_study,
                avatar_emoji = excluded.avatar_emoji,
                short_intro = excluded.short_intro,
                interests_json = excluded.interests_json,
                buddy_types_json = excluded.buddy_types_json,
                interaction_styles_json = excluded.interaction_styles_json,
                availability_json = excluded.availability_json,
                is_discoverable = excluded.is_discoverable,
                updated_at = excluded.updated_at
            """,
            (
                current_user["user_id"],
                (payload.department or "").strip(),
                (payload.year_of_study or "").strip(),
                (payload.avatar_emoji or "").strip(),
                payload.short_intro.strip(),
                json.dumps(payload.interests),
                json.dumps(payload.buddy_types),
                json.dumps(payload.interaction_styles),
                json.dumps(payload.availability),
                1 if payload.is_discoverable else 0,
                now,
            ),
        )
        conn.commit()
        return {
            "status": "saved",
            "updated_at": now,
            "profile": {
                "user_id": current_user["user_id"],
                "display_name": clean_display_name,
                "college_verified": bool(current_user["college_verified"]),
                "department": (payload.department or "").strip(),
                "year_of_study": (payload.year_of_study or "").strip(),
                "avatar_emoji": (payload.avatar_emoji or "").strip(),
                "short_intro": payload.short_intro.strip(),
                "interests": payload.interests,
                "buddy_types": payload.buddy_types,
                "interaction_styles": payload.interaction_styles,
                "availability": payload.availability,
                "is_discoverable": bool(payload.is_discoverable),
            },
        }
    finally:
        conn.close()


@app.get("/buddy/discover")
def discover_buddies(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT u.user_id, u.display_name, u.college_verified,
                   p.department, p.year_of_study, p.avatar_emoji, p.short_intro,
                   p.interests_json, p.buddy_types_json, p.interaction_styles_json, p.availability_json
            FROM users u
            JOIN buddy_profiles p ON p.user_id = u.user_id
            WHERE u.user_id != ?
              AND p.is_discoverable = 1
              AND NOT EXISTS (
                  SELECT 1 FROM buddy_blocks b
                  WHERE (b.blocker_id = ? AND b.blocked_id = u.user_id)
                     OR (b.blocker_id = u.user_id AND b.blocked_id = ?)
              )
            ORDER BY p.updated_at DESC
            """,
            (current_user["user_id"], current_user["user_id"], current_user["user_id"]),
        ).fetchall()

        profiles = [
            {
                "id": r["user_id"],
                "displayName": r["display_name"],
                "department": r["department"] or "",
                "yearOfStudy": r["year_of_study"] or "",
                "avatarEmoji": r["avatar_emoji"] or "",
                "shortIntro": r["short_intro"] or "",
                "interests": json.loads(r["interests_json"] or "[]"),
                "buddyTypes": json.loads(r["buddy_types_json"] or "[]"),
                "interactionStyles": json.loads(r["interaction_styles_json"] or "[]"),
                "availability": json.loads(r["availability_json"] or "[]"),
            }
            for r in rows
        ]
        return {"profiles": profiles}
    finally:
        conn.close()


@app.post("/buddy/requests")
def send_friend_request(payload: FriendRequestCreate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    sender_id = current_user["user_id"]
    receiver_id = payload.receiver_id

    if sender_id == receiver_id:
        raise HTTPException(status_code=400, detail="You cannot send a friend request to yourself.")

    conn = get_conn()
    try:
        if is_blocked(conn, sender_id, receiver_id):
            raise HTTPException(status_code=403, detail="Cannot connect with this user.")

        target = conn.execute(
            "SELECT user_id, display_name FROM users WHERE user_id = ?",
            (receiver_id,),
        ).fetchone()
        if not target:
            raise HTTPException(status_code=404, detail="Recipient not found.")

        ua, ub = sorted([sender_id, receiver_id])
        already_conn = conn.execute(
            "SELECT 1 FROM buddy_connections WHERE user_a = ? AND user_b = ?", (ua, ub)
        ).fetchone()
        if already_conn:
            raise HTTPException(status_code=409, detail="You are already connected with this buddy.")

        existing_req = conn.execute(
            """
            SELECT 1 FROM buddy_requests
            WHERE ((sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?))
              AND status = 'pending'
            """,
            (sender_id, receiver_id, receiver_id, sender_id),
        ).fetchone()
        if existing_req:
            raise HTTPException(status_code=409, detail="A pending friend request already exists.")

        req_id = str(uuid.uuid4())
        now = now_iso()
        conn.execute(
            "INSERT INTO buddy_requests (request_id, sender_id, receiver_id, intro_note, status, created_at, updated_at) VALUES (?, ?, ?, ?, 'pending', ?, ?)",
            (req_id, sender_id, receiver_id, payload.intro_note, now, now),
        )
        create_notification(
            conn,
            receiver_id,
            "friend_request",
            f"{current_user['display_name']} sent you a friend request.",
        )
        conn.commit()
        return {"request_id": req_id, "status": "pending"}
    finally:
        conn.close()


@app.get("/buddy/requests")
def get_friend_requests(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        incoming = conn.execute(
            """
            SELECT r.request_id, r.sender_id, r.intro_note, r.status, r.created_at,
                   u.display_name, p.department, p.year_of_study, p.short_intro
            FROM buddy_requests r
            JOIN users u ON u.user_id = r.sender_id
            LEFT JOIN buddy_profiles p ON p.user_id = r.sender_id
            WHERE r.receiver_id = ? AND r.status = 'pending'
            ORDER BY r.created_at DESC
            """,
            (uid,),
        ).fetchall()

        outgoing = conn.execute(
            """
            SELECT r.request_id, r.receiver_id, r.intro_note, r.status, r.created_at,
                   u.display_name, p.department, p.year_of_study
            FROM buddy_requests r
            JOIN users u ON u.user_id = r.receiver_id
            LEFT JOIN buddy_profiles p ON p.user_id = r.receiver_id
            WHERE r.sender_id = ? AND r.status = 'pending'
            ORDER BY r.created_at DESC
            """,
            (uid,),
        ).fetchall()

        return {
            "incoming": [dict(r) for r in incoming],
            "outgoing": [dict(r) for r in outgoing],
        }
    finally:
        conn.close()


@app.post("/buddy/requests/{request_id}/respond")
def respond_to_request(request_id: str, payload: FriendRequestRespond, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        req = conn.execute(
            "SELECT * FROM buddy_requests WHERE request_id = ? AND receiver_id = ? AND status = 'pending'",
            (request_id, uid),
        ).fetchone()
        if not req:
            raise HTTPException(status_code=404, detail="Pending friend request not found for your account.")

        now = now_iso()
        new_status = "accepted" if payload.action == "accept" else "declined"
        conn.execute(
            "UPDATE buddy_requests SET status = ?, updated_at = ? WHERE request_id = ?",
            (new_status, now, request_id),
        )

        connection_id = None
        if payload.action == "accept":
            ua, ub = sorted([req["sender_id"], req["receiver_id"]])
            connection_id = str(uuid.uuid4())
            conn.execute(
                "INSERT OR IGNORE INTO buddy_connections (connection_id, user_a, user_b, created_at) VALUES (?, ?, ?, ?)",
                (connection_id, ua, ub, now),
            )
            create_notification(
                conn,
                req["sender_id"],
                "request_accepted",
                f"{current_user['display_name']} accepted your friend request.",
            )

        conn.commit()
        return {"status": new_status, "connection_id": connection_id}
    finally:
        conn.close()


@app.delete("/buddy/requests/{request_id}")
def cancel_request(request_id: str, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        cur = conn.execute(
            "UPDATE buddy_requests SET status = 'cancelled', updated_at = ? WHERE request_id = ? AND sender_id = ? AND status = 'pending'",
            (now_iso(), request_id, current_user["user_id"]),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Pending outgoing request not found.")
        return {"status": "cancelled"}
    finally:
        conn.close()


@app.get("/buddy/connections")
def list_connections(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT c.connection_id, c.created_at,
                   CASE WHEN c.user_a = ? THEN c.user_b ELSE c.user_a END AS buddy_id,
                   u.display_name, p.department, p.year_of_study, p.avatar_emoji
            FROM buddy_connections c
            JOIN users u ON u.user_id = (CASE WHEN c.user_a = ? THEN c.user_b ELSE c.user_a END)
            LEFT JOIN buddy_profiles p ON p.user_id = u.user_id
            WHERE c.user_a = ? OR c.user_b = ?
            ORDER BY c.created_at DESC
            """,
            (uid, uid, uid, uid),
        ).fetchall()
        return {"connections": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.delete("/buddy/connections/{connection_id}")
def remove_connection(connection_id: str, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        cur = conn.execute(
            "DELETE FROM buddy_connections WHERE connection_id = ? AND (user_a = ? OR user_b = ?)",
            (connection_id, uid, uid),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Connection not found.")
        return {"status": "disconnected"}
    finally:
        conn.close()


@app.get("/buddy/conversations/{connection_id}/messages")
def get_messages(connection_id: str, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        c = conn.execute(
            "SELECT * FROM buddy_connections WHERE connection_id = ? AND (user_a = ? OR user_b = ?)",
            (connection_id, uid, uid),
        ).fetchone()
        if not c:
            raise HTTPException(status_code=403, detail="You do not have access to this conversation.")

        conn.execute(
            "UPDATE buddy_messages SET is_read = 1 WHERE connection_id = ? AND sender_id != ?",
            (connection_id, uid),
        )
        conn.commit()

        rows = conn.execute(
            "SELECT message_id, sender_id, body, is_read, sent_at FROM buddy_messages WHERE connection_id = ? ORDER BY sent_at ASC",
            (connection_id,),
        ).fetchall()
        return {"messages": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.post("/buddy/conversations/{connection_id}/messages")
def send_message(connection_id: str, payload: MessageCreate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        c = conn.execute(
            "SELECT * FROM buddy_connections WHERE connection_id = ? AND (user_a = ? OR user_b = ?)",
            (connection_id, uid, uid),
        ).fetchone()
        if not c:
            raise HTTPException(status_code=403, detail="You cannot message someone you are not connected with.")

        other_id = c["user_b"] if c["user_a"] == uid else c["user_a"]
        if is_blocked(conn, uid, other_id):
            raise HTTPException(status_code=403, detail="Messaging is disabled between blocked accounts.")

        msg_id = str(uuid.uuid4())
        now = now_iso()
        conn.execute(
            "INSERT INTO buddy_messages (message_id, connection_id, sender_id, body, is_read, sent_at) VALUES (?, ?, ?, ?, 0, ?)",
            (msg_id, connection_id, uid, payload.body.strip(), now),
        )
        create_notification(
            conn,
            other_id,
            "new_message",
            f"New message from {current_user['display_name']}.",
        )
        conn.commit()
        return {"message": {"message_id": msg_id, "sender_id": uid, "body": payload.body.strip(), "sent_at": now}}
    finally:
        conn.close()


@app.post("/buddy/block")
def block_user(payload: BlockUserRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    target = payload.target_user_id
    if uid == target:
        raise HTTPException(status_code=400, detail="Cannot block yourself.")
    conn = get_conn()
    try:
        conn.execute(
            "INSERT OR IGNORE INTO buddy_blocks (blocker_id, blocked_id, created_at) VALUES (?, ?, ?)",
            (uid, target, now_iso()),
        )
        ua, ub = sorted([uid, target])
        conn.execute("DELETE FROM buddy_connections WHERE user_a = ? AND user_b = ?", (ua, ub))
        conn.execute(
            "UPDATE buddy_requests SET status = 'declined', updated_at = ? WHERE ((sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)) AND status = 'pending'",
            (now_iso(), uid, target, target, uid),
        )
        conn.commit()
        return {"status": "blocked"}
    finally:
        conn.close()


@app.post("/buddy/report")
def report_user(payload: ReportUserRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        report_id = str(uuid.uuid4())
        conn.execute(
            "INSERT INTO buddy_reports (report_id, reporter_id, reported_id, category, details, status, created_at) VALUES (?, ?, ?, ?, ?, 'pending_review', ?)",
            (report_id, current_user["user_id"], payload.target_user_id, payload.category, payload.details, now_iso()),
        )
        conn.commit()
        return {"status": "reported", "report_id": report_id}
    finally:
        conn.close()


@app.get("/notifications")
def get_notifications(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        rows = conn.execute(
            "SELECT notification_id, type, message, is_read, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 30",
            (current_user["user_id"],),
        ).fetchall()
        unread = sum(1 for r in rows if r["is_read"] == 0)
        return {"unread_count": unread, "notifications": [dict(r) for r in rows]}
    finally:
        conn.close()


@app.post("/notifications/read")
def mark_notifications_read(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        conn.execute("UPDATE notifications SET is_read = 1 WHERE user_id = ?", (current_user["user_id"],))
        conn.commit()
        return {"status": "read"}
    finally:
        conn.close()


# =============================================================================
# MANASU BUDDY — Live Nearby Radar Endpoints (Authenticated & Persistent)
# =============================================================================

def haversine_meters(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    r = 6371000.0
    phi1, phi2 = math.radians(lat1), math.radians(lat2)
    dphi = math.radians(lat2 - lat1)
    dlambda = math.radians(lon2 - lon1)
    a = math.sin(dphi / 2) ** 2 + math.cos(phi1) * math.cos(phi2) * math.sin(dlambda / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


class BuddyLocationUpdate(BaseModel):
    location_enabled: bool = False
    lat: Optional[float] = Field(None, ge=-90, le=90)
    lng: Optional[float] = Field(None, ge=-180, le=180)


class BuddyRadarScanRequest(BaseModel):
    lat: float = Field(..., ge=-90, le=90)
    lng: float = Field(..., ge=-180, le=180)
    radius_meters: int = Field(1000, ge=100, le=10000)


@app.get("/buddy/location")
def get_buddy_location_status(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    cutoff = (datetime.now(timezone.utc) - timedelta(minutes=30)).isoformat()
    conn = get_conn()
    try:
        conn.execute("DELETE FROM buddy_locations WHERE updated_at < ?", (cutoff,))
        conn.commit()
        row = conn.execute(
            "SELECT updated_at FROM buddy_locations WHERE user_id = ?",
            (uid,),
        ).fetchone()
        return {"location_enabled": row is not None, "updated_at": row["updated_at"] if row else None}
    finally:
        conn.close()


@app.post("/buddy/location")
def update_buddy_location(payload: BuddyLocationUpdate, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        if not payload.location_enabled:
            conn.execute("DELETE FROM buddy_locations WHERE user_id = ?", (uid,))
            conn.commit()
            return {"status": "cleared", "location_enabled": False}

        if payload.lat is None or payload.lng is None:
            raise HTTPException(status_code=400, detail="Latitude and longitude are required.")

        now = now_iso()
        # Ensure a buddy_profiles row exists for display metadata
        conn.execute(
            """
            INSERT OR IGNORE INTO buddy_profiles (user_id, short_intro, is_discoverable, updated_at)
            VALUES (?, '', 1, ?)
            """,
            (uid, now),
        )
        conn.execute(
            """
            INSERT INTO buddy_locations (user_id, lat, lng, updated_at)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(user_id) DO UPDATE SET lat = excluded.lat, lng = excluded.lng, updated_at = excluded.updated_at
            """,
            (uid, payload.lat, payload.lng, now),
        )
        conn.commit()
        logger.info("Buddy location updated (sharing enabled)")
        return {"status": "updated", "location_enabled": True, "updated_at": now}
    finally:
        conn.close()


@app.post("/buddy/radar/scan")
def scan_nearby_buddies(payload: BuddyRadarScanRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    cutoff = (datetime.now(timezone.utc) - timedelta(minutes=30)).isoformat()
    conn = get_conn()
    try:
        # Clean up expired location records
        conn.execute("DELETE FROM buddy_locations WHERE updated_at < ?", (cutoff,))
        conn.commit()

        rows = conn.execute(
            """
            SELECT l.user_id, l.lat, l.lng, u.display_name, p.interests_json, p.buddy_types_json
            FROM buddy_locations l
            JOIN users u ON u.user_id = l.user_id
            LEFT JOIN buddy_profiles p ON p.user_id = l.user_id
            WHERE l.user_id != ?
              AND NOT EXISTS (
                  SELECT 1 FROM buddy_blocks b
                  WHERE (b.blocker_id = ? AND b.blocked_id = l.user_id)
                     OR (b.blocker_id = l.user_id AND b.blocked_id = ?)
              )
            """,
            (uid, uid, uid),
        ).fetchall()

        nearby = []
        for r in rows:
            dist = haversine_meters(payload.lat, payload.lng, r["lat"], r["lng"])
            if dist <= payload.radius_meters:
                nearby.append({
                    "id": r["user_id"],
                    "displayName": r["display_name"],
                    "approxLat": round(r["lat"], 3),
                    "approxLng": round(r["lng"], 3),
                    "approxDistanceMeters": int(round(dist, -1)),
                    "interests": json.loads(r["interests_json"] or "[]"),
                    "buddyTypes": json.loads(r["buddy_types_json"] or "[]"),
                })

        nearby.sort(key=lambda x: x["approxDistanceMeters"])
        logger.info("Buddy radar scan completed: radius=%sm matches=%s", payload.radius_meters, len(nearby))
        return {"count": len(nearby), "buddies": nearby, "radius_meters": payload.radius_meters, "expires_in_minutes": 30}
    finally:
        conn.close()


# =============================================================================
# Stories of Hope — User Submissions & Human-Moderated Pipeline
# =============================================================================

SAFETY_FLAG_PATTERNS = [
    ("self_harm_encouragement", re.compile(r"\b(kill yourself|end your life|suicide method|how to die|better off dead|encourage self[- ]?harm)\b", re.I)),
    ("hopelessness_encouragement", re.compile(r"\b(give up completely|nothing will ever get better|no point trying anymore|hopeless forever)\b", re.I)),
    ("spam_or_ads", re.compile(r"(https?://\S+|buy now|promo code|telegram\.me|wa\.me)", re.I)),
    ("possible_pii", re.compile(r"([a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+|\b\d{10}\b)")),
]


def screen_story_content(title: str, content: str) -> List[str]:
    """Initial automated screening only. Never auto-publishes or auto-rejects genuine sadness."""
    combined = f"{title}\n{content}"
    flags = []
    for flag_name, pattern in SAFETY_FLAG_PATTERNS:
        if pattern.search(combined):
            flags.append(flag_name)
    return flags


class StorySubmitRequest(BaseModel):
    title: str = Field(..., min_length=3, max_length=140)
    content: str = Field(..., min_length=20, max_length=8000)
    topic: Optional[str] = Field("Hope & Coping", max_length=60)
    is_anonymous: bool = True


class StoryReportRequest(BaseModel):
    reason: str = Field(..., min_length=3, max_length=120)
    details: Optional[str] = Field(None, max_length=1000)


class StoryModerationDecision(BaseModel):
    status: str = Field(..., pattern="^(approved|needs_revision|rejected|pending_review)$")
    content_advisory: Optional[str] = Field(None, max_length=300)
    moderation_notes: Optional[str] = Field(None, max_length=500)


@app.get("/stories")
def list_published_stories():
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT story_id, title, content, topic, author_display_name, is_anonymous,
                   reading_time_minutes, content_advisory, published_at, created_at
            FROM community_stories
            WHERE status = 'approved'
            ORDER BY COALESCE(published_at, created_at) DESC
            """
        ).fetchall()
        stories = []
        for r in rows:
            stories.append({
                "id": r["story_id"],
                "title": r["title"],
                "content": r["content"],
                "topic": r["topic"],
                "authorName": "Anonymous student" if r["is_anonymous"] else r["author_display_name"],
                "isAnonymous": bool(r["is_anonymous"]),
                "readingTimeMinutes": r["reading_time_minutes"],
                "contentAdvisory": r["content_advisory"],
                "publishedAt": r["published_at"] or r["created_at"],
            })
        return {"stories": stories}
    finally:
        conn.close()


@app.post("/stories")
def submit_story(payload: StorySubmitRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    title = payload.title.strip()
    content = payload.content.strip()
    topic = (payload.topic or "Hope & Coping").strip() or "Hope & Coping"
    word_count = len(content.split())
    reading_time = max(1, math.ceil(word_count / 180))
    flags = screen_story_content(title, content)

    story_id = f"story_{uuid.uuid4().hex[:12]}"
    now = now_iso()
    conn = get_conn()
    try:
        conn.execute(
            """
            INSERT INTO community_stories (
                story_id, author_user_id, title, content, topic,
                author_display_name, is_anonymous, reading_time_minutes,
                status, auto_screen_flags_json, created_at, updated_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending_review', ?, ?, ?)
            """,
            (
                story_id,
                uid,
                title,
                content,
                topic,
                current_user["display_name"],
                1 if payload.is_anonymous else 0,
                reading_time,
                json.dumps(flags),
                now,
                now,
            ),
        )
        conn.commit()
        return {
            "story_id": story_id,
            "status": "pending_review",
            "auto_screen_flags": flags,
            "message": "Your story will be reviewed before it appears publicly.",
        }
    finally:
        conn.close()


@app.get("/stories/mine")
def list_my_stories(current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        rows = conn.execute(
            """
            SELECT story_id, title, content, topic, is_anonymous, reading_time_minutes,
                   status, content_advisory, created_at, published_at
            FROM community_stories
            WHERE author_user_id = ?
            ORDER BY created_at DESC
            """,
            (uid,),
        ).fetchall()
        return {
            "stories": [
                {
                    "id": r["story_id"],
                    "title": r["title"],
                    "content": r["content"],
                    "topic": r["topic"],
                    "isAnonymous": bool(r["is_anonymous"]),
                    "readingTimeMinutes": r["reading_time_minutes"],
                    "status": r["status"],
                    "contentAdvisory": r["content_advisory"],
                    "createdAt": r["created_at"],
                    "publishedAt": r["published_at"],
                }
                for r in rows
            ]
        }
    finally:
        conn.close()


@app.delete("/stories/{story_id}")
def delete_my_story(story_id: str, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    uid = current_user["user_id"]
    conn = get_conn()
    try:
        cur = conn.execute(
            "DELETE FROM community_stories WHERE story_id = ? AND author_user_id = ?",
            (story_id, uid),
        )
        conn.commit()
        if cur.rowcount == 0:
            raise HTTPException(status_code=404, detail="Story not found or not owned by you.")
        return {"status": "deleted", "story_id": story_id}
    finally:
        conn.close()


@app.post("/stories/{story_id}/report")
def report_story(story_id: str, payload: StoryReportRequest, current_user: Dict[str, Any] = Depends(get_current_clerk_user)):
    conn = get_conn()
    try:
        exists = conn.execute(
            "SELECT story_id FROM community_stories WHERE story_id = ? AND status = 'approved'",
            (story_id,),
        ).fetchone()
        if not exists:
            raise HTTPException(status_code=404, detail="Published story not found.")
        report_id = f"srep_{uuid.uuid4().hex[:12]}"
        conn.execute(
            """
            INSERT INTO story_reports (report_id, story_id, reporter_user_id, reason, details, created_at)
            VALUES (?, ?, ?, ?, ?, ?)
            """,
            (report_id, story_id, current_user["user_id"], payload.reason.strip(), (payload.details or "").strip(), now_iso()),
        )
        conn.commit()
        return {"report_id": report_id, "status": "pending_review"}
    finally:
        conn.close()


@app.get("/moderation/stories", dependencies=[Depends(verify_api_key)])
def moderation_list_stories(status: Optional[str] = None):
    conn = get_conn()
    try:
        if status:
            rows = conn.execute(
                "SELECT * FROM community_stories WHERE status = ? ORDER BY created_at DESC",
                (status,),
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM community_stories ORDER BY created_at DESC").fetchall()
        return {
            "stories": [
                {
                    "id": r["story_id"],
                    "title": r["title"],
                    "content": r["content"],
                    "topic": r["topic"],
                    "authorDisplayName": r["author_display_name"],
                    "isAnonymous": bool(r["is_anonymous"]),
                    "status": r["status"],
                    "autoScreenFlags": json.loads(r["auto_screen_flags_json"] or "[]"),
                    "contentAdvisory": r["content_advisory"],
                    "moderationNotes": r["moderation_notes"],
                    "createdAt": r["created_at"],
                }
                for r in rows
            ]
        }
    finally:
        conn.close()


@app.post("/moderation/stories/{story_id}/decision", dependencies=[Depends(verify_api_key)])
def moderation_decide_story(story_id: str, payload: StoryModerationDecision):
    conn = get_conn()
    try:
        row = conn.execute("SELECT story_id FROM community_stories WHERE story_id = ?", (story_id,)).fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="Story not found.")
        now = now_iso()
        published_at = now if payload.status == "approved" else None
        conn.execute(
            """
            UPDATE community_stories
            SET status = ?, content_advisory = ?, moderation_notes = ?, updated_at = ?,
                published_at = COALESCE(?, published_at)
            WHERE story_id = ?
            """,
            (payload.status, payload.content_advisory, payload.moderation_notes, now, published_at, story_id),
        )
        conn.commit()
        return {"story_id": story_id, "status": payload.status}
    finally:
        conn.close()


# =============================================================================
# MANASU EARLY SUPPORT — Check-In & ML Research Endpoints
# =============================================================================

CONSENT_STORE: Dict[str, bool] = {}
CHECKINS_STORE: Dict[str, List[Dict[str, Any]]] = {}
FOLLOWUP_STORE: List[Dict[str, Any]] = []


class ConsentRequest(BaseModel):
    participant_id: str = Field(..., min_length=4, max_length=64)
    consented_to_research: bool
    consent_version: str = "1.0"


class CheckinRequest(BaseModel):
    participant_id: str = Field(..., min_length=4, max_length=64)
    stress_score: Optional[int] = Field(None, ge=1, le=5)
    academic_pressure: Optional[int] = Field(None, ge=1, le=5)
    sleep_quality: Optional[int] = Field(None, ge=1, le=5)
    loneliness_score: Optional[int] = Field(None, ge=1, le=5)
    concentration_difficulty: Optional[int] = Field(None, ge=1, le=5)
    daily_functioning_difficulty: Optional[int] = Field(None, ge=1, le=5)
    social_support_score: Optional[int] = Field(None, ge=1, le=5)
    workload_overwhelm: Optional[int] = Field(None, ge=1, le=5)


class FollowupRequest(BaseModel):
    participant_id: str = Field(..., min_length=4, max_length=64)
    future_support_need: Optional[int] = Field(None, ge=0, le=1)
    preferred_support_type: Optional[str] = None


class PredictRequest(BaseModel):
    participant_id: str = Field(..., min_length=4, max_length=64)
    features: Dict[str, Optional[float]]


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "namma-manasu-api", "timestamp": now_iso()}


@app.post("/consent")
def record_consent(payload: ConsentRequest):
    CONSENT_STORE[payload.participant_id] = payload.consented_to_research
    return {
        "participant_id": payload.participant_id,
        "consented_to_research": payload.consented_to_research,
        "consent_version": payload.consent_version,
        "recorded_at": now_iso(),
    }


@app.post("/checkins")
def submit_checkin(payload: CheckinRequest):
    entry = payload.model_dump()
    entry["submitted_at"] = now_iso()
    CHECKINS_STORE.setdefault(payload.participant_id, []).append(entry)
    return {"status": "recorded", "submitted_at": entry["submitted_at"]}


@app.get("/checkins/history", dependencies=[Depends(verify_api_key)])
def get_checkin_history(participant_id: str):
    return {"participant_id": participant_id, "checkins": CHECKINS_STORE.get(participant_id, [])}


@app.post("/support/followup")
def submit_followup(payload: FollowupRequest):
    entry = payload.model_dump()
    entry["recorded_at"] = now_iso()
    FOLLOWUP_STORE.append(entry)
    return {"status": "recorded", "recorded_at": entry["recorded_at"]}


@app.get("/ml/status")
def ml_status():
    model, metadata = load_validated_model(ML_MODEL_DIR)
    if model is None:
        return {
            "model_available": False,
            "message": "No validated ML model is trained yet. Longitudinal consented data is required.",
        }
    return {
        "model_available": True,
        "message": "Validated ML model is loaded.",
        "selected_model": metadata.get("selected_model"),
    }


@app.get("/ml/model-info")
def ml_model_info():
    _, metadata = load_validated_model(ML_MODEL_DIR)
    if metadata is None:
        return {
            "model_available": False,
            "message": "Model metadata unavailable until a model is trained and validated.",
        }
    return {"model_available": True, **metadata}


@app.post("/ml/predict", dependencies=[Depends(verify_api_key)])
def ml_predict(payload: PredictRequest):
    if not CONSENT_STORE.get(payload.participant_id, False):
        raise HTTPException(status_code=403, detail="Explicit research consent is required for ML predictions.")

    result = predict_support_need(payload.features, ML_MODEL_DIR)
    if not result.get("available"):
        raise HTTPException(status_code=503, detail=result.get("message"))
    return result
