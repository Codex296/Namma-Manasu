# NAMMA MANASU — FastAPI Backend Documentation

Base URL: `VITE_API_BASE_URL` (e.g., `http://localhost:8000`)

## Endpoints

### `GET /health`
Returns service health status.

### `POST /consent`
Records or withdraws explicit research consent for a pseudonymous participant.

### `POST /checkins`
Submits a structured voluntary wellbeing check-in (1–5 scales, optional skipped fields).

### `GET /checkins/history`
Requires `X-API-Key` header. Returns pseudonymous check-in history for a participant.

### `POST /support/followup`
Records the voluntary `future_support_need` (`1`, `0`, or `null`) follow-up response.

### `GET /ml/status`
Returns whether a validated ML model is currently available (`model_available: true/false`).

### `GET /ml/model-info`
Returns metadata for the active validated model, or an unavailable notice if no model has been trained and validated yet.

### `POST /ml/predict`
Requires `X-API-Key` header. Checks consent, validates features, and returns a prediction **only** if a validated model exists. Never fabricates predictions.
