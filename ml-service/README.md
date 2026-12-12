# MANASU EARLY SUPPORT — Python ML & FastAPI Service

## Setup

```bash
cd ml-service
python -m venv venv
# Windows PowerShell:
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Run FastAPI Backend

```bash
uvicorn api.main:app --reload --port 8000
```

## Train Candidate Models (Requires Real Consented Longitudinal Data)

```bash
python -m src.train
```

If insufficient longitudinal data is available, `train.py` will cleanly report that the model cannot yet be trained or validated—no synthetic labels or fake accuracy metrics are generated.

## Deployment
- **Frontend (React + Vite):** Deploy root directory to Vercel with `VITE_API_BASE_URL` pointing to your FastAPI host.
- **Backend (FastAPI):** Deploy `ml-service/` to Render, Railway, or Fly.io with `DATABASE_URL`, `API_SECRET_KEY`, and `ALLOWED_ORIGINS` configured.
