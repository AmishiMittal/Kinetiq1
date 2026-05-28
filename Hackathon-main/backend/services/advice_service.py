from __future__ import annotations

from functools import lru_cache
from typing import List, Optional, Tuple


def _format_top_factors(top3: List[Tuple[str, float]]) -> str:
    if not top3:
        return "general load management and technique checks."
    parts = []
    for name, val in top3[:3]:
        # Use absolute SHAP contribution magnitude.
        parts.append(f"{name} (impact {abs(val):.3f})")
    return ", ".join(parts) + "."


@lru_cache(maxsize=256)
def _fallback_advice(risk_score: int, top3_factors_key: Tuple[Tuple[str, float], ...]) -> str:
    top3_str = _format_top_factors(list(top3_factors_key))
    if risk_score >= 75:
        return (
            f"Risk is high ({risk_score}%). Prioritize reducing total high-speed/plyometric exposure, "
            f"then reintroduce with controlled volume and strict landing mechanics. "
            f"Focus on {top3_str} during the next recovery-to-training block."
        )
    if risk_score >= 40:
        return (
            f"Risk is moderate ({risk_score}%). Use a short de-load (24-72h) and emphasize mobility + "
            f"technique to limit fatigue-related breakdowns. Focus on {top3_str} when adjusting the week plan."
        )
    return (
        f"Risk is low ({risk_score}%). Continue planned loading, keep recovery consistent, and monitor early "
        f"fatigue signs. Maintain attention to {top3_str} to sustain the current performance baseline."
    )


class AdviceService:
    def __init__(self):
        self._advisor = None

    def _get_ai_advice(
        self,
        risk_score: float,
        top3_factors: List[Tuple[str, float]],
        spatial_notes: Optional[str] = None,
        temporal_notes: Optional[str] = None,
    ) -> str:
        try:
            from advisor import InjuryAdvisor

            if self._advisor is None:
                self._advisor = InjuryAdvisor()

            spatial = spatial_notes or "Biomechanical landing observations indicate valgus/rotation variability."
            temporal = temporal_notes or "Temporal decay suggests fatigue-related movement pattern changes."
            return self._advisor.get_advice(risk_score, spatial, temporal)
        except Exception as e:
            return f"(AI advice unavailable) {e}"

    def get_advice(
        self,
        risk_score: int,
        top3_factors: List[Tuple[str, float]],
        use_ai_advice: bool = False,
    ) -> str:
        """
        Provide advice text. Falls back deterministically if AI isn't configured.
        """
        top3_key = tuple((n, float(v)) for n, v in (top3_factors or [])[:3])
        if use_ai_advice:
            # Convert risk to percentage format expected by the prompt.
            return self._get_ai_advice(
                risk_score=float(risk_score),
                top3_factors=top3_factors,
            )
        return _fallback_advice(risk_score, top3_key)

