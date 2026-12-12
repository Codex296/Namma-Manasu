-- =============================================================================
-- NAMMA MANASU & MANASU EARLY SUPPORT — PostgreSQL Relational Schema
-- Strictly separates identifying account data from pseudonymous ML research data.
-- =============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. User Accounts (Identity Store - Isolated from ML Research)
CREATE TABLE IF NOT EXISTS user_accounts (
    account_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email_hash VARCHAR(128) UNIQUE NOT NULL, -- Salted/hashed identifier, never plain text
    password_hash TEXT NOT NULL,             -- Argon2/bcrypt hash, never plain text
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 2. Pseudonymous Research Participants (No PII)
CREATE TABLE IF NOT EXISTS research_participants (
    participant_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    pseudonym_token VARCHAR(64) UNIQUE NOT NULL,
    cohort_label VARCHAR(50),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Explicit Informed Consent Records
CREATE TABLE IF NOT EXISTS consent_records (
    consent_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES research_participants(participant_id) ON DELETE CASCADE,
    consent_version VARCHAR(20) NOT NULL,
    consented_to_research BOOLEAN NOT NULL,
    consented_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    withdrawn_at TIMESTAMPTZ NULL
);

-- 4. Structured Voluntary Check-Ins (1-5 scales, nullable for skipped items)
-- Private journal text is NEVER stored in this table or used for ML.
CREATE TABLE IF NOT EXISTS wellbeing_checkins (
    checkin_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES research_participants(participant_id) ON DELETE CASCADE,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    stress_score SMALLINT CHECK (stress_score BETWEEN 1 AND 5),
    academic_pressure SMALLINT CHECK (academic_pressure BETWEEN 1 AND 5),
    sleep_quality SMALLINT CHECK (sleep_quality BETWEEN 1 AND 5),
    loneliness_score SMALLINT CHECK (loneliness_score BETWEEN 1 AND 5),
    concentration_difficulty SMALLINT CHECK (concentration_difficulty BETWEEN 1 AND 5),
    daily_functioning_difficulty SMALLINT CHECK (daily_functioning_difficulty BETWEEN 1 AND 5),
    social_support_score SMALLINT CHECK (social_support_score BETWEEN 1 AND 5),
    workload_overwhelm SMALLINT CHECK (workload_overwhelm BETWEEN 1 AND 5),
    data_provenance VARCHAR(50) NOT NULL DEFAULT 'web_voluntary_checkin'
);

-- 5. Voluntary Follow-Up Labels (Prediction Target: future_support_need)
CREATE TABLE IF NOT EXISTS followup_labels (
    followup_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    participant_id UUID NOT NULL REFERENCES research_participants(participant_id) ON DELETE CASCADE,
    checkin_id UUID REFERENCES wellbeing_checkins(checkin_id) ON DELETE SET NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    -- 1 = Yes, 0 = No, NULL = Not answered (missing label, never 0)
    future_support_need SMALLINT CHECK (future_support_need IN (0, 1)),
    preferred_support_type VARCHAR(64) -- e.g., 'counsellor', 'trusted_person', 'support_service'
);

-- 6. Verified Support Directory Entries
CREATE TABLE IF NOT EXISTS support_directory (
    entry_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(200) NOT NULL,
    operator_org VARCHAR(200) NOT NULL,
    phone_number VARCHAR(50) NOT NULL,
    region VARCHAR(100) NOT NULL,
    languages TEXT[] NOT NULL,
    support_type VARCHAR(100) NOT NULL,
    is_24x7 BOOLEAN NOT NULL DEFAULT FALSE,
    source_url TEXT NOT NULL,
    last_verified_date DATE NOT NULL,
    verification_status VARCHAR(50) NOT NULL DEFAULT 'verified_official'
);

-- 7. Resource Content Metadata
CREATE TABLE IF NOT EXISTS resource_content (
    resource_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(250) NOT NULL,
    category VARCHAR(100) NOT NULL,
    summary TEXT NOT NULL,
    body_markdown TEXT NOT NULL,
    reviewed_by VARCHAR(150),
    published_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. ML Model Versions & Evaluation Metadata
CREATE TABLE IF NOT EXISTS model_versions (
    model_version_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name VARCHAR(100) NOT NULL, -- 'logistic_regression', 'random_forest', 'xgboost'
    version_tag VARCHAR(50) NOT NULL,
    is_validated BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    trained_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    training_sample_count INTEGER NOT NULL,
    pr_auc DOUBLE PRECISION,
    roc_auc DOUBLE PRECISION,
    brier_score DOUBLE PRECISION,
    f1_score DOUBLE PRECISION,
    notes TEXT
);
