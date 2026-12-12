"""
Temporal Feature Engineering for MANASU EARLY SUPPORT.
Computes longitudinal features per participant without leaking future records.
"""

import pandas as pd
import numpy as np
from src.preprocessing import FEATURE_COLUMNS


def engineer_temporal_features(df: pd.DataFrame) -> pd.DataFrame:
    """Create 7-day avg, 28-day avg, week-over-week delta, and check-in counts."""
    out = df.copy()
    out = out.sort_values(["participant_id", "submitted_at"]).reset_index(drop=True)

    # Number of completed check-ins per participant up to current row
    out["completed_checkins_count"] = out.groupby("participant_id").cumcount() + 1

    # Days since previous check-in (support gap indicator)
    out["days_since_last_checkin"] = (
        out.groupby("participant_id")["submitted_at"].diff().dt.total_seconds() / 86400.0
    )

    for col in FEATURE_COLUMNS:
        # Change from previous check-in
        out[f"{col}_delta_prev"] = out.groupby("participant_id")[col].diff()
        # Direction of change (-1, 0, 1)
        out[f"{col}_direction"] = np.sign(out[f"{col}_delta_prev"])

        # Rolling averages based on recent check-ins (proxy for 7d/28d when weekly)
        out[f"{col}_7d_avg"] = (
            out.groupby("participant_id")[col]
            .transform(lambda s: s.rolling(window=2, min_periods=1).mean())
        )
        out[f"{col}_28d_avg"] = (
            out.groupby("participant_id")[col]
            .transform(lambda s: s.rolling(window=4, min_periods=1).mean())
        )

    return out
