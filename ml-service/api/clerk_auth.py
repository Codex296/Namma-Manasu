"""
Clerk JWT Session Verification for FastAPI.
Verifies Clerk-issued RS256 session tokens using Clerk's JWKS endpoint.
Never trusts client-supplied user IDs or college verification flags.
"""

import os
from typing import Dict, Any, Optional
import jwt
from jwt import PyJWKClient
from fastapi import Header, HTTPException
from dotenv import load_dotenv

from api.db import get_conn, now_iso

# Load ml-service/.env first, then root .env as fallback
load_dotenv(os.path.join(os.path.dirname(__file__), "..", ".env"))
load_dotenv()

CLERK_JWKS_URL = os.getenv("CLERK_JWKS_URL", "").strip()
CLERK_ISSUER = os.getenv("CLERK_ISSUER", "").strip()

_jwks_client: Optional[PyJWKClient] = None


def get_jwks_client() -> PyJWKClient:
    global _jwks_client
    jwks_url = os.getenv("CLERK_JWKS_URL", "").strip() or CLERK_JWKS_URL
    if not jwks_url:
        raise HTTPException(
            status_code=503,
            detail="Clerk authentication is not configured on the backend (CLERK_JWKS_URL missing).",
        )
    if _jwks_client is None or _jwks_client.uri != jwks_url:
        _jwks_client = PyJWKClient(jwks_url, cache_keys=True)
    return _jwks_client


def verify_clerk_token(raw_token: str) -> Dict[str, Any]:
    client = get_jwks_client()
    try:
        signing_key = client.get_signing_key_from_jwt(raw_token)
        decode_kwargs: Dict[str, Any] = {
            "algorithms": ["RS256"],
            "options": {"verify_aud": False},
        }
        issuer = os.getenv("CLERK_ISSUER", "").strip() or CLERK_ISSUER
        if issuer:
            decode_kwargs["issuer"] = issuer
        claims = jwt.decode(raw_token, signing_key.key, **decode_kwargs)
        if not claims.get("sub"):
            raise HTTPException(status_code=401, detail="Invalid Clerk token: missing subject.")
        return claims
    except HTTPException:
        raise
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired. Please sign in again.")
    except jwt.InvalidTokenError as exc:
        raise HTTPException(status_code=401, detail=f"Invalid authentication token: {exc}")


def get_current_clerk_user(authorization: Optional[str] = Header(default=None)) -> Dict[str, Any]:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=401, detail="Clerk authentication required.")

    raw_token = authorization.split(" ", 1)[1].strip()
    claims = verify_clerk_token(raw_token)
    clerk_user_id = claims["sub"]

    conn = get_conn()
    try:
        row = conn.execute(
            "SELECT user_id, username, display_name, college_email, college_verified FROM users WHERE user_id = ?",
            (clerk_user_id,),
        ).fetchone()

        if not row:
            # Provision local profile row keyed by canonical Clerk user ID (sub)
            now = now_iso()
            default_display = claims.get("name") or claims.get("given_name") or "Student"
            conn.execute(
                """
                INSERT INTO users (user_id, username, display_name, password_hash, college_email, college_verified, created_at)
                VALUES (?, ?, ?, ?, ?, 0, ?)
                """,
                (clerk_user_id, clerk_user_id, default_display, "clerk_managed", None, now),
            )
            conn.execute(
                "INSERT OR IGNORE INTO buddy_profiles (user_id, updated_at) VALUES (?, ?)",
                (clerk_user_id, now),
            )
            conn.commit()
            row = conn.execute(
                "SELECT user_id, username, display_name, college_email, college_verified FROM users WHERE user_id = ?",
                (clerk_user_id,),
            ).fetchone()

        return {
            "user_id": row["user_id"],
            "username": row["username"],
            "display_name": row["display_name"],
            "college_email": row["college_email"],
            "college_verified": bool(row["college_verified"]),
        }
    finally:
        conn.close()
