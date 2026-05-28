from __future__ import annotations

import math
import random
from dataclasses import dataclass
from typing import List, Tuple


DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]


def clamp(v: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, v))


def make_history(seed: int, risk_score: int) -> List[Tuple[str, float, float]]:
    """
    Create a stable, deterministic 3-day history for the UI.
    """
    rnd = random.Random(seed)

    # Higher risk -> lower recovery + higher relative load (within UI scale).
    base_load = 0.9 + (risk_score / 100.0) * 1.2  # ~0.9..2.1
    base_recovery = 90 - (risk_score / 100.0) * 60  # ~90..30

    days = DAY_LABELS[:3]
    out: List[Tuple[str, float, float]] = []
    for i, day in enumerate(days):
        # Gentle trend noise.
        load = base_load * (1.0 + rnd.uniform(-0.08, 0.08)) * (0.98 + i * 0.02)
        recovery = base_recovery * (1.0 + rnd.uniform(-0.12, 0.12)) * (1.0 - i * 0.02)

        out.append(
            (
                day,
                float(clamp(load, 0.5, 2.0)),
                float(clamp(recovery, 0, 100)),
            )
        )
    return out

