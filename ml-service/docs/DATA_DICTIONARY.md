# MANASU EARLY SUPPORT — Data Dictionary

## 1. Prediction Target
- **`future_support_need`** (`int` | `NULL`):
  - Voluntary answer to: *"During the past seven days, did you feel you needed additional emotional or wellbeing support?"*
  - `1` = Yes
  - `0` = No
  - `NULL` / Missing = Not answered (excluded from supervised training; never imputed as `0`).
  - **Scope:** Measures self-reported support need only. Does NOT represent clinical diagnosis, suicide risk, or professionally assessed mental illness.

## 2. Candidate Input Features (1–5 Scale)
| Feature Name | Scale | Direction | Missing Handling |
|---|---|---|---|
| `stress_score` | 1–5 | Higher = more stress | Preserved as `NaN`; never imputed as distress |
| `academic_pressure` | 1–5 | Higher = more pressure | Preserved as `NaN` |
| `sleep_quality` | 1–5 | Higher = better sleep | Preserved as `NaN` |
| `loneliness_score` | 1–5 | Higher = more lonely | Preserved as `NaN` |
| `concentration_difficulty` | 1–5 | Higher = more difficulty | Preserved as `NaN` |
| `daily_functioning_difficulty` | 1–5 | Higher = more difficulty | Preserved as `NaN` |
| `social_support_score` | 1–5 | Higher = more support | Preserved as `NaN` |
| `workload_overwhelm` | 1–5 | Higher = more overwhelmed | Preserved as `NaN` |

## 3. Temporal Features (Engineered)
Computed per `participant_id` ordered by `submitted_at`:
- `*_7d_avg`: Rolling 7-day mean.
- `*_28d_avg`: Rolling 28-day mean.
- `*_delta_prev`: Change from previous check-in.
- `completed_checkins_count`: Cumulative count of check-ins.
- `days_since_last_checkin`: Support gap indicator.

## 4. Excluded Data
- Names, emails, phone numbers, precise GPS locations, crisis disclosures, and **private journal text** are strictly excluded from ML datasets.
