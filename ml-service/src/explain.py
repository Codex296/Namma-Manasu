"""
SHAP Explainability Module for MANASU EARLY SUPPORT.
Uses shap.TreeExplainer for XGBoost to generate:
- Global feature importance summary
- SHAP beeswarm plot
- SHAP bar plot
- Individual prediction waterfall plot

IMPORTANT: SHAP values explain how features contributed to a model output (attribution).
They do NOT prove causation and are NEVER a clinical explanation.
"""

import os
import shap
import matplotlib.pyplot as plt
import pandas as pd


def explain_xgboost_model(model, X_sample: pd.DataFrame, output_dir: str = "./reports") -> dict:
    """Generate SHAP plots and feature contribution summary for a trained XGBoost model."""
    os.makedirs(output_dir, exist_ok=True)
    explainer = shap.TreeExplainer(model)
    shap_values = explainer(X_sample)

    # 1. Global Beeswarm Plot
    plt.figure()
    shap.plots.beeswarm(shap_values, show=False)
    beeswarm_path = os.path.join(output_dir, "shap_beeswarm.png")
    plt.savefig(beeswarm_path, bbox_inches="tight", dpi=150)
    plt.close()

    # 2. Global Bar Plot
    plt.figure()
    shap.plots.bar(shap_values, show=False)
    bar_path = os.path.join(output_dir, "shap_bar.png")
    plt.savefig(bar_path, bbox_inches="tight", dpi=150)
    plt.close()

    # 3. Individual Waterfall Plot (first sample)
    waterfall_path = None
    if len(X_sample) > 0:
        plt.figure()
        shap.plots.waterfall(shap_values[0], show=False)
        waterfall_path = os.path.join(output_dir, "shap_waterfall_sample0.png")
        plt.savefig(waterfall_path, bbox_inches="tight", dpi=150)
        plt.close()

    return {
        "beeswarm_plot": beeswarm_path,
        "bar_plot": bar_path,
        "waterfall_plot": waterfall_path,
        "note": "SHAP values represent model attribution only, not causation or clinical diagnosis.",
    }
