"""
Training Pipeline for MANASU EARLY SUPPORT.
Compares:
1. Logistic Regression (baseline)
2. Random Forest (comparison)
3. XGBoost Classifier (primary candidate, binary:logistic)

Uses student-level GroupShuffleSplit / time-aware splitting to prevent data leakage.
If sufficient longitudinal labeled data is unavailable, exits cleanly and reports why.
"""

import os
import json
import joblib
import numpy as np
import pandas as pd
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import Pipeline
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from xgboost import XGBClassifier

from src.preprocessing import validate_and_clean, filter_labeled_records, FEATURE_COLUMNS, TARGET_COLUMN
from src.feature_engineering import engineer_temporal_features
from src.evaluate import evaluate_binary_classifier

MIN_PARTICIPANTS = 20
MIN_LABELED_ROWS = 50


def train_and_select_model(raw_csv_path: str, model_dir: str = "./models") -> dict:
    """Train candidate models only if sufficient real longitudinal data exists."""
    if not os.path.exists(raw_csv_path):
        return {
            "trained": False,
            "reason": f"Dataset not found at '{raw_csv_path}'. No synthetic data will be generated.",
        }

    df_raw = pd.read_csv(raw_csv_path)
    df_clean = validate_and_clean(df_raw)
    df_feat = engineer_temporal_features(df_clean)
    df_labeled = filter_labeled_records(df_feat)

    n_participants = df_labeled["participant_id"].nunique()
    n_rows = len(df_labeled)

    if n_participants < MIN_PARTICIPANTS or n_rows < MIN_LABELED_ROWS:
        return {
            "trained": False,
            "reason": (
                f"Insufficient longitudinal labeled data for meaningful training/validation "
                f"(found {n_rows} labeled rows across {n_participants} participants; "
                f"require at least {MIN_LABELED_ROWS} rows and {MIN_PARTICIPANTS} participants)."
            ),
        }

    feature_cols = [
        c for c in df_labeled.columns
        if c in FEATURE_COLUMNS or c.endswith("_delta_prev") or c.endswith("_7d_avg") or c.endswith("_28d_avg")
        or c in ["completed_checkins_count", "days_since_last_checkin"]
    ]

    X = df_labeled[feature_cols]
    y = df_labeled[TARGET_COLUMN].values
    groups = df_labeled["participant_id"].values

    # Student-level split to prevent same-student leakage
    gss = GroupShuffleSplit(n_splits=1, test_size=0.25, random_state=42)
    train_idx, test_idx = next(gss.split(X, y, groups))

    X_train, X_test = X.iloc[train_idx], X.iloc[test_idx]
    y_train, y_test = y[train_idx], y[test_idx]

    # Compute class imbalance ratio for XGBoost
    pos_count = max(int((y_train == 1).sum()), 1)
    neg_count = max(int((y_train == 0).sum()), 1)
    scale_pos_weight = neg_count / pos_count

    candidates = {
        "logistic_regression": Pipeline([
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
            ("clf", LogisticRegression(class_weight="balanced", max_iter=1000, random_state=42)),
        ]),
        "random_forest": Pipeline([
            ("imputer", SimpleImputer(strategy="median")),
            ("clf", RandomForestClassifier(n_estimators=200, class_weight="balanced", random_state=42)),
        ]),
        "xgboost": XGBClassifier(
            objective="binary:logistic",
            eval_metric="logloss",
            scale_pos_weight=scale_pos_weight,
            max_depth=4,
            learning_rate=0.05,
            n_estimators=200,
            reg_lambda=1.0,
            random_state=42,
        ),
    }

    results = {}
    best_name = None
    best_pr_auc = -1.0

    for name, model in candidates.items():
        model.fit(X_train, y_train)
        y_prob = model.predict_proba(X_test)[:, 1]
        metrics = evaluate_binary_classifier(y_test, y_prob)
        results[name] = metrics
        pr_auc = metrics.get("pr_auc") or 0.0
        if pr_auc > best_pr_auc:
            best_pr_auc = pr_auc
            best_name = name

    os.makedirs(model_dir, exist_ok=True)
    best_model = candidates[best_name]
    joblib.dump(best_model, os.path.join(model_dir, "validated_model.joblib"))

    metadata = {
        "model_available": True,
        "selected_model": best_name,
        "feature_columns": feature_cols,
        "evaluation": results,
    }
    with open(os.path.join(model_dir, "model_metadata.json"), "w") as f:
        json.dump(metadata, f, indent=2)

    return {"trained": True, "metadata": metadata}


if __name__ == "__main__":
    summary = train_and_select_model("./data/raw/checkins.csv")
    print(json.dumps(summary, indent=2))
