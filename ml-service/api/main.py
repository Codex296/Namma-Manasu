"""
NAMMA MANASU & MANASU EARLY SUPPORT — FastAPI Backend
Provides endpoints for consent, voluntary check-ins, follow-ups, and ML status/prediction.
"""

import os
from typing import Optional, Dict, Any, List
from datetime import datetime, timezone
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from dotenv import load_dotenv

from src.predict import load_validated_model, predict_support_need

load_dotenv()

API_SECRET_KEY = os.getenv("API_SECRET_KEY", "dev-only-secret-key")
ML_MODEL_DIR = os.getenv("ML_MODEL_DIR", "./models")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

app = FastAPI(
    title="NAMMA MANASU & MANASU EARLY SUPPORT API",
    version="1.0.0",
    description="Privacy-preserving backend for voluntary student wellbeing check-ins and explainable ML research.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[o.strip() for o in ALLOWED_ORIGINS if o.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory research store for local development (replace with PostgreSQL pool in production)
CONSENT_STORE: Dict[str, bool] = {}
CHECKINS_STORE: Dict[str, List[Dict[str, Any]]] = {}
FOLLOWUP_STORE: List[Dict[str, Any]] = []


def verify_api_key(x_api_key: Optional[str] = Header(default=None)):
    if x_api_key != API_SECRET_KEY:
        raise HTTPException(status_code=401, detail="Invalid or missing API key.")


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
    return {"status": "ok", "service": "namma-manasu-api", "timestamp": datetime.now(timezone.utc).isoformat()}


@app.post("/consent")
def record_consent(payload: ConsentRequest):
    CONSENT_STORE[payload.participant_id] = payload.consented_to_research
    return {
        "participant_id": payload.participant_id,
        "consented_to_research": payload.consented_to_research,
        "consent_version": payload.consent_version,
        "recorded_at": datetime.now(timezone.utc).isoformat(),
    }


@app.post("/checkins")
def submit_checkin(payload: CheckinRequest):
    entry = payload.model_dump()
    entry["submitted_at"] = datetime.now(timezone.utc).isoformat()
    CHECKINS_STORE.setdefault(payload.participant_id, []).append(entry)
    return {"status": "recorded", "submitted_at": entry["submitted_at"]}


@app.get("/checkins/history", dependencies=[Depends(verify_api_key)])
def get_checkin_history(participant_id: str):
    return {"participant_id": participant_id, "checkins": CHECKINS_STORE.get(participant_id, [])}


@app.post("/support/followup")
def submit_followup(payload: FollowupRequest):
    entry = payload.model_dump()
    entry["recorded_at"] = datetime.now(timezone.utc).isoformat()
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
