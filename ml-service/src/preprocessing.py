"""
Data Validation & Preprocessing for MANASU EARLY SUPPORT.
- Validates required columns and 1-5 scale bounds.
- Preserves missing feature values as NaN (never treats missingness as distress).
- Excludes missing `future_support_need` labels from supervised training (never treats as 0).
"""

import pandas as pd
import numpy as np

FEATURE_COLUMNS = [
    "stress_score",
    "academic_pressure",
    "sleep_quality",
    "loneliness_score",
    "concentration_difficulty",
    "daily_functioning_difficulty",
    "social_support_score",
    "workload_overwhelm",
]

TARGET_COLUMN = "future_support_need"


def validate_and_clean(df: pd.DataFrame) -> pd.DataFrame:
    """Validate schema, enforce 1-5 bounds, and filter valid consented records."""
    required = {"participant_id", "submitted_at", "consented_to_research"}
    missing_req = required - set(df.columns)
    if missing_req:
        raise ValueError(f"Missing required columns: {missing_req}")

    cleaned = df.copy()
    cleaned["submitted_at"] = pd.to_datetime(cleaned["submitted_at"], errors="coerce")
    cleaned = cleaned.dropna(subset=["participant_id", "submitted_at"])

    # Only include records with explicit research consent
    cleaned = cleaned[cleaned["consented_to_research"] == True].copy()

    # Enforce 1-5 scale bounds; out-of-range values become NaN
    for col in FEATURE_COLUMNS:
        if col in cleaned.columns:
            cleaned[col] = pd.to_numeric(cleaned[col], errors="coerce")
            cleaned.loc[(cleaned[col] < 1) | (cleaned[col] > 5), col] = np.nan
        else:
            cleaned[col] = np.nan

    # Sort by participant and time
    cleaned = cleaned.sort_values(["participant_id", "submitted_at"]).reset_index(drop=True)
    return cleaned


def filter_labeled_records(df: pd.DataFrame) -> pd.DataFrame:
    """Exclude rows where `future_support_need` is missing (never impute as 0)."""
    if TARGET_COLUMN not in df.columns:
        raise ValueError(f"Target column '{TARGET_COLUMN}' not found.")
    labeled = df[df[TARGET_COLUMN].isin([0, 1])].copy()
    labeled[TARGET_COLUMN] = labeled[TARGET_COLUMN].astype(int)
    return labeled
