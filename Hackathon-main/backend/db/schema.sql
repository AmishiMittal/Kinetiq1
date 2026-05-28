-- Injury Monitor PostgreSQL schema

CREATE TABLE IF NOT EXISTS athletes (
    id VARCHAR(64) PRIMARY KEY,
    name VARCHAR(128) NOT NULL,
    prev_injuries INT NOT NULL DEFAULT 0,
    fatigue_index DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS workload_history (
    id SERIAL PRIMARY KEY,
    athlete_id VARCHAR(64) NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
    day_label VARCHAR(8) NOT NULL,
    load_value DOUBLE PRECISION NOT NULL,
    recovery_score DOUBLE PRECISION NOT NULL,
    recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS risk_assessments (
    id SERIAL PRIMARY KEY,
    athlete_id VARCHAR(64) NOT NULL REFERENCES athletes(id) ON DELETE CASCADE,
    risk_score INT NOT NULL CHECK (risk_score >= 0 AND risk_score <= 100),
    advice TEXT NOT NULL DEFAULT '',
    ml_risk_prob DOUBLE PRECISION,
    top_factors JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_workload_athlete ON workload_history(athlete_id);
CREATE INDEX IF NOT EXISTS idx_risk_athlete_created ON risk_assessments(athlete_id, created_at DESC);
