"""
Persistent SQLite Database & Security Helpers for NAMMA MANASU.
Handles accounts, sessions, private journal entries, and MANASU BUDDY social tables.
Never stores plain-text passwords or exposes password hashes.
"""

import os
import sqlite3
import hashlib
import hmac
import secrets
from datetime import datetime, timezone, timedelta
from typing import Optional

DB_PATH = os.getenv("NAMMA_DB_PATH", os.path.join(os.path.dirname(__file__), "..", "data", "namma_manasu.db"))


def get_conn() -> sqlite3.Connection:
    os.makedirs(os.path.dirname(os.path.abspath(DB_PATH)), exist_ok=True)
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn


def init_db():
    conn = get_conn()
    try:
        conn.executescript(
            """
            CREATE TABLE IF NOT EXISTS users (
                user_id TEXT PRIMARY KEY,
                username TEXT UNIQUE NOT NULL,
                display_name TEXT NOT NULL,
                password_hash TEXT NOT NULL,
                college_email TEXT,
                college_verified INTEGER NOT NULL DEFAULT 0,
                recovery_token_hash TEXT,
                recovery_expires_at TEXT,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS user_sessions (
                token_hash TEXT PRIMARY KEY,
                user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                expires_at TEXT NOT NULL,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS journal_entries (
                entry_id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                title TEXT,
                content TEXT NOT NULL,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS buddy_profiles (
                user_id TEXT PRIMARY KEY REFERENCES users(user_id) ON DELETE CASCADE,
                department TEXT,
                year_of_study TEXT,
                avatar_emoji TEXT,
                short_intro TEXT NOT NULL DEFAULT '',
                interests_json TEXT NOT NULL DEFAULT '[]',
                buddy_types_json TEXT NOT NULL DEFAULT '[]',
                interaction_styles_json TEXT NOT NULL DEFAULT '[]',
                availability_json TEXT NOT NULL DEFAULT '[]',
                is_discoverable INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS buddy_requests (
                request_id TEXT PRIMARY KEY,
                sender_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                receiver_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                intro_note TEXT,
                status TEXT NOT NULL DEFAULT 'pending',
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS buddy_connections (
                connection_id TEXT PRIMARY KEY,
                user_a TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                user_b TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                created_at TEXT NOT NULL,
                UNIQUE(user_a, user_b)
            );

            CREATE TABLE IF NOT EXISTS buddy_messages (
                message_id TEXT PRIMARY KEY,
                connection_id TEXT NOT NULL REFERENCES buddy_connections(connection_id) ON DELETE CASCADE,
                sender_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                body TEXT NOT NULL,
                is_read INTEGER NOT NULL DEFAULT 0,
                sent_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS buddy_blocks (
                blocker_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                blocked_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                created_at TEXT NOT NULL,
                PRIMARY KEY (blocker_id, blocked_id)
            );

            CREATE TABLE IF NOT EXISTS buddy_reports (
                report_id TEXT PRIMARY KEY,
                reporter_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                reported_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                category TEXT NOT NULL,
                details TEXT,
                status TEXT NOT NULL DEFAULT 'pending_review',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS notifications (
                notification_id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                type TEXT NOT NULL,
                message TEXT NOT NULL,
                is_read INTEGER NOT NULL DEFAULT 0,
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS buddy_locations (
                user_id TEXT PRIMARY KEY REFERENCES users(user_id) ON DELETE CASCADE,
                lat REAL NOT NULL,
                lng REAL NOT NULL,
                updated_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS community_stories (
                story_id TEXT PRIMARY KEY,
                author_user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                topic TEXT NOT NULL DEFAULT 'Hope & Coping',
                author_display_name TEXT NOT NULL,
                is_anonymous INTEGER NOT NULL DEFAULT 1,
                reading_time_minutes INTEGER NOT NULL DEFAULT 2,
                content_advisory TEXT,
                status TEXT NOT NULL DEFAULT 'pending_review',
                auto_screen_flags_json TEXT NOT NULL DEFAULT '[]',
                moderation_notes TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                published_at TEXT
            );

            CREATE TABLE IF NOT EXISTS story_reports (
                report_id TEXT PRIMARY KEY,
                story_id TEXT NOT NULL REFERENCES community_stories(story_id) ON DELETE CASCADE,
                reporter_user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                reason TEXT NOT NULL,
                details TEXT,
                status TEXT NOT NULL DEFAULT 'pending_review',
                created_at TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS mood_checkins (
                checkin_id TEXT PRIMARY KEY,
                user_id TEXT NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
                checkin_date TEXT NOT NULL,
                mood_score INTEGER NOT NULL,
                updated_at TEXT NOT NULL,
                UNIQUE(user_id, checkin_date)
            );

            CREATE INDEX IF NOT EXISTS idx_journal_user ON journal_entries(user_id, updated_at);
            CREATE INDEX IF NOT EXISTS idx_mood_user_date ON mood_checkins(user_id, checkin_date);
            CREATE INDEX IF NOT EXISTS idx_requests_receiver ON buddy_requests(receiver_id, status);
            CREATE INDEX IF NOT EXISTS idx_messages_conn ON buddy_messages(connection_id, sent_at);
            CREATE INDEX IF NOT EXISTS idx_notif_user ON notifications(user_id, is_read, created_at);
            CREATE INDEX IF NOT EXISTS idx_stories_status ON community_stories(status, published_at);
            """
        )
        conn.commit()
    finally:
        conn.close()


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    dk = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=16384, r=8, p=1, dklen=32)
    return f"scrypt${salt.hex()}${dk.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        scheme, salt_hex, hash_hex = stored_hash.split("$")
        if scheme != "scrypt":
            return False
        salt = bytes.fromhex(salt_hex)
        expected = bytes.fromhex(hash_hex)
        actual = hashlib.scrypt(password.encode("utf-8"), salt=salt, n=16384, r=8, p=1, dklen=32)
        return hmac.compare_digest(actual, expected)
    except Exception:
        return False


def hash_token(raw_token: str) -> str:
    return hashlib.sha256(raw_token.encode("utf-8")).hexdigest()


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()
