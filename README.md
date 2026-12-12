# NAMMA MANASU

> *"A little more understood. A little less alone."*

**NAMMA MANASU** is a student-focused mental wellness platform designed as a peaceful, welcoming digital safe space—featuring emotional check-ins, verified crisis & helpline support, somatic grounding tools, student wellbeing & digital balance resources, and the **MANASU EARLY SUPPORT** explainable machine-learning research prototype.

---

## Visual Design & Atmosphere

Designed with a calm, dreamy pastel sky and classical architectural framing:

| Token | Hex | Usage |
|---|---|---|
| Pure White | `#FFFFFF` | Clean surfaces, hero typography |
| Cloud White | `#F8FAFD` | Primary page background |
| Lavender | `#DCD3F0` | Architectural columns, soft borders |
| Soft Lilac | `#EEE8F8` | Subtle section backgrounds, active states |
| Pastel Pink | `#F6DDE7` | Sunset sky gradient |
| Peach | `#F8E2D4` | Warm horizon glow |
| Sky Blue | `#CDE7F5` | Atmospheric sky & calm accents |
| Powder Blue | `#BBD7EE` | Mid-sky depth |
| Deep Muted Blue | `#46546D` | High-contrast readable body & heading text |
| Soft Periwinkle | `#9295C7` | Primary action accents & focus rings |

---

## Core Features

1. **Immersive Dreamscape Homepage (`src/components/dreamscape/`)**
   - Classical lavender arch framing a pastel sky (`AnimatedSky`, `ParallaxArch`, `FloatingClouds`, `AtmosphericParticles`) with `framer-motion` entrances and `prefers-reduced-motion` support.
   - Minimal floating navigation (`Home`, `Check-in`, `Find Support`, `Self-help`, `My Wellbeing`, `About`) and a clear **Get Help** action.
2. **Emotional Check-In & Private Journal (`src/modules/journal/`)**
   - Voluntary mood check-ins, guided prompts, and a shoulder-surfing privacy blur shield.
   - 100% client-side `localStorage` for private journal entries (never used for ML training).
3. **Crisis Support & Verified Helpline Directory (`src/modules/crisis/`, `src/modules/resources/`)**
   - Immediate, zero-login access to verified 24/7 helplines (including Tele-MANAS `14416`, Vandrevala Foundation `9999 666 555`, National Emergency `112`), source URLs, and a 6-step personal safety plan.
4. **Self-Help & Student Wellbeing (`src/modules/tools/`, `src/modules/lifestyle/`)**
   - Box & 4-7-8 breathing pacer, 5-4-3-2-1 sensory grounding, study-life balance planner, digital wellbeing & screen-time awareness guides, and anonymized student stories.
5. **MANASU EARLY SUPPORT — ML Research Module (`src/modules/early-support/`, `ml-service/`)**
   - Investigates whether changes in voluntary weekly wellbeing check-ins can help estimate `future_support_need`.
   - Compares Logistic Regression, Random Forest, and XGBoost with student-level splitting and `shap.TreeExplainer` explainability.
   - Predictions remain disabled until sufficient consented longitudinal data is collected and validated.

---

## Project Structure

```text
├── src/
│   ├── components/
│   │   ├── common/          # Navbar, Footer, CrisisModal
│   │   └── dreamscape/      # DreamscapeHero, AnimatedSky, FloatingClouds, ParallaxArch, etc.
│   ├── constants/           # Design tokens, helplines, articles, stories, lifestyle data
│   ├── modules/
│   │   ├── home/            # HomePage
│   │   ├── crisis/          # CrisisSupportPage
│   │   ├── journal/         # JournalPage
│   │   ├── tools/           # WellbeingToolsPage
│   │   ├── lifestyle/       # StudentLifestylePage & subcomponents
│   │   ├── resources/       # HelplineDirectoryPage, ArticlesAndStoriesPage
│   │   └── early-support/   # EarlySupportPage (MANASU EARLY SUPPORT UI)
│   ├── pages/               # AboutPage, PrivacyPage, ContactPage
│   ├── services/api.js      # FastAPI backend client (VITE_API_BASE_URL)
│   └── utils/audioEngine.js # Web Audio API ambient soundscapes
├── ml-service/
│   ├── api/main.py          # FastAPI backend
│   ├── database/schema.sql  # PostgreSQL relational schema
│   ├── docs/                # DATA_DICTIONARY.md, API_DOCUMENTATION.md
│   ├── src/                 # preprocessing, feature_engineering, train, evaluate, explain, predict
│   └── requirements.txt
└── .env.example
```

---

## Setup & Running Locally

### Frontend (React + Vite)
```bash
npm install
npm run dev
# Production build:
npm run build
```

### Backend & ML Service (Python + FastAPI)
```bash
cd ml-service
python -m venv venv
.\venv\Scripts\Activate.ps1   # Windows PowerShell
pip install -r requirements.txt
uvicorn api.main:app --reload --port 8000
```

Configure `.env` from `.env.example` (`VITE_API_BASE_URL`, `DATABASE_URL`, `API_SECRET_KEY`, `ALLOWED_ORIGINS`).

---

## Ethics & Safety
- **Non-diagnostic:** NAMMA MANASU is an educational, peer-support, and research platform—not a medical diagnostic tool.
- **No fabricated ML results:** Predictions and accuracy metrics are never fabricated when validated longitudinal data is unavailable.
- **English-only UI:** All visible interface text is in English.
