from __future__ import annotations

from typing import List, Tuple


def _risk_prob_to_percent(prob: float) -> int:
    try:
        return int(round(float(prob) * 100.0))
    except Exception:
        return 0


class PredictionService:
    def __init__(self):
        # Lazy imports to keep startup faster and avoid unnecessary heavy deps if unused.
        self._ml_pipeline = None
        self._build_demo_df = None

    def _ensure_ml_loaded(self):
        if self._ml_pipeline is not None and self._build_demo_df is not None:
            return

        from model import run_pipeline as ml_run_pipeline
        import run_pipeline as run_pipeline_module

        self._ml_pipeline = ml_run_pipeline
        self._build_demo_df = run_pipeline_module.build_demo_df

    def generate_demo_squad(self, count: int = 6, use_ai_advice: bool = False) -> List[dict]:
        """
        Produce the exact shape the React UI expects:
        [{id, name, riskScore, advice, history: [{day, load, recovery}]}]
        """
        self._ensure_ml_loaded()
        from backend.services.advice_service import AdviceService
        from backend.services.db_service import historical_risk_factor
        from backend.utils.synthetic import make_history

        # Keep demo generation responsive: `model.run_pipeline()` computes SHAP values
        # over the full dataset, so a smaller synthetic set is much faster.
        df = self._build_demo_df(900)
        result = self._ml_pipeline(df, output_dir="output")
        flagged = result.get("flagged_explanations", []) or []

        # Sort highest risk first for a stable squad ordering.
        flagged.sort(key=lambda r: float(r.get("risk_score", 0.0)), reverse=True)
        if not flagged:
            # Extreme fallback: synthesize a squad with descending risk.
            athletes = []
            for i in range(count):
                risk = int(round(100 - (i / max(1, count - 1)) * 60))
                athletes.append(
                    {
                        "id": i + 1,
                        "name": f"Player_{i + 1}",
                        "riskScore": risk,
                        "advice": AdviceService().get_advice(risk, [], use_ai_advice=use_ai_advice),
                        "history": [
                            {"day": d, "load": l, "recovery": rcv}
                            for (d, l, rcv) in make_history(seed=1000 + i, risk_score=risk)
                        ],
                    }
                )
            return athletes

        advice_service = AdviceService()
        athletes: List[dict] = []
        for i in range(count):
            item = flagged[i % len(flagged)]
            idx = int(item.get("player_idx", i))
            prob = float(item.get("risk_score", 0.0))
            risk_score = _risk_prob_to_percent(prob)

            # Optional: incorporate the (demo) historical factor from database.py.
            # The current DB demo returns a fixed value for `user_01`, so this mainly preserves intent.
            hist_factor = historical_risk_factor("user_01")
            adj = 1.0 + (hist_factor * 0.15)  # small adjustment so it stays within 0-100
            risk_score = max(0, min(100, int(round(risk_score * adj))))

            # Pull SHAP top-3 risk factors and use them for advice.
            top3 = item.get("top3_risk_factors", []) or []
            top3_typed: List[Tuple[str, float]] = [(str(a), float(b)) for (a, b) in top3[:3]]

            player_id = None
            if "player_id" in df.columns:
                try:
                    player_id = int(df.iloc[idx]["player_id"])
                except Exception:
                    player_id = None
            if player_id is None:
                player_id = idx + 1

            athletes.append(
                {
                    "id": int(player_id),
                    "name": f"Player_{player_id}",
                    "riskScore": int(risk_score),
                    "advice": advice_service.get_advice(
                        risk_score=int(risk_score),
                        top3_factors=top3_typed,
                        use_ai_advice=use_ai_advice,
                    ),
                    "history": [
                        {"day": d, "load": l, "recovery": rcv}
                        for (d, l, rcv) in make_history(seed=idx + 1234, risk_score=int(risk_score))
                    ],
                }
            )

        return athletes

