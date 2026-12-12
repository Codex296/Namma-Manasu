"""
Inference Loader for MANASU EARLY SUPPORT.
Strictly checks whether a validated model exists before returning any prediction.
Never fabricates predictions.
"""

import os
import json
import joblib
import pandas as pd


def load_validated_model(model_dir: str = "./models"):
    model_path = os.path.join(model_dir, "validated_model.joblib")
    meta_path = os.path.join(model_dir, "model_metadata.json")
    if not (os.path.exists(model_path) and os.path.exists(meta_path)):
        return None, None
    model = joblib.load(model_path)
    with open(meta_path, "r") as f:
        metadata = json.load(f)
    return model, metadata


def predict_support_need(features: dict, model_dir: str = "./models") -> dict:
    model, metadata = load_validated_model(model_dir)
    if model is None or metadata is None:
        return {
            "available": False,
            "message": "No validated ML model is currently available. Predictions are disabled.",
        }

    feature_cols = metadata["feature_columns"]
    row = {col: features.get(col, None) for col in feature_cols}
    df = pd.DataFrame([row])
    prob = float(model.predict_proba(df)[0, 1])

    return {
        "available": True,
        "probability": prob,
        "gentle_message": (
            "Your recent check-ins suggest that additional support may be helpful. "
            "Would you like to explore some support options?"
            if prob >= 0.5
            else "Thank you for checking in. Support resources are always available whenever you want them."
        ),
    }
