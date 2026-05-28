from __future__ import annotations

import sys
from typing import Optional


def historical_risk_factor(athlete_id: str) -> float:
    """
    Wrap `database.get_athlete_historical_risk` so the API layer stays simple.
    """
    # Import lazily so backend startup doesn't fail if optional deps aren't installed.
    # `database.py` uses sqlite and should be available.
    from database import get_athlete_historical_risk

    try:
        risk = get_athlete_historical_risk(athlete_id)
    except Exception:
        # Demo fallback.
        return 0.0

    # `database.py` returns [0, 1] risk factor.
    if risk is None:
        return 0.0
    return float(risk)

