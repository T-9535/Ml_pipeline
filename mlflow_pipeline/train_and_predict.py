"""
MLflow Experiment Tracking & Compatibility Prediction Pipeline for InternFit.

Trains and compares regression models on the 5 multi-criteria placement
features (semantic similarity, skill match, academic eligibility, domain
alignment, location compatibility), logs parameters/metrics/models to MLflow,
loads the best MLflow model, and runs compatibility predictions on sample
student profiles using TF-IDF cosine similarity + structured features.
"""

import json
from pathlib import Path

import mlflow
import mlflow.sklearn
import numpy as np
import pandas as pd
from sklearn.ensemble import GradientBoostingRegressor
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_absolute_error, r2_score, root_mean_squared_error
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.model_selection import train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

FEATURE_COLUMNS = [
    "semantic_similarity",
    "skill_match",
    "academic_eligibility",
    "domain_alignment",
    "location_compatibility",
]

CRITERIA_WEIGHTS = {
    "semantic_similarity": 0.35,
    "skill_match": 0.25,
    "academic_eligibility": 0.15,
    "domain_alignment": 0.15,
    "location_compatibility": 0.10,
}

INTERNSHIPS = [
    {
        "id": "int-1",
        "company": "Anthropic",
        "title": "AI Alignment & Research Engineering Intern",
        "text": "python pytorch transformers nlp deep learning machine learning llm safety interpretability cuda",
        "skills": {"python", "pytorch", "transformers", "nlp", "git", "deep learning"},
        "domains": {"data science & ai", "computer vision & nlp", "research"},
        "min_cgpa": 3.5,
        "work_mode": "Hybrid",
        "city": "san francisco",
    },
    {
        "id": "int-2",
        "company": "Stripe",
        "title": "Core Infrastructure & Backend SWE Intern",
        "text": "typescript node.js postgresql rest apis git docker microservices payments distributed systems",
        "skills": {"typescript", "node.js", "postgresql", "rest apis", "git", "docker"},
        "domains": {"full-stack development", "cloud & devops", "distributed systems"},
        "min_cgpa": 3.3,
        "work_mode": "Remote",
        "city": "seattle",
    },
    {
        "id": "int-3",
        "company": "Snowflake",
        "title": "Cloud Data Analytics & BI Engineering Intern",
        "text": "sql python tableau pandas data modeling dbt snowflake analytics statistics dashboards",
        "skills": {"sql", "python", "tableau", "pandas", "data modeling", "git"},
        "domains": {"data science & ai", "business intelligence", "fintech / quant"},
        "min_cgpa": 3.2,
        "work_mode": "Hybrid",
        "city": "new york",
    },
    {
        "id": "int-4",
        "company": "Tesla",
        "title": "Autonomous Systems & Computer Vision Intern",
        "text": "c++ python opencv deep learning pytorch linux cuda computer vision robotics perception",
        "skills": {"c++", "python", "opencv", "deep learning", "pytorch", "linux"},
        "domains": {"computer vision & robotics", "data science & ai", "embedded systems"},
        "min_cgpa": 3.5,
        "work_mode": "In-Person",
        "city": "palo alto",
    },
]

SAMPLE_STUDENTS = [
    {
        "student_id": "stu-ml-01",
        "name": "Aarav (AI/ML Focus)",
        "resume_text": "Built transformer interpretability probes in PyTorch and Python for NLP safety benchmarks.",
        "skills": {"python", "pytorch", "transformers", "nlp", "git", "deep learning"},
        "domains": {"data science & ai", "computer vision & nlp", "research"},
        "cgpa": 3.82,
        "work_mode": "Hybrid",
        "city": "san francisco",
    },
    {
        "student_id": "stu-swe-02",
        "name": "Diya (Backend/Cloud Focus)",
        "resume_text": "Engineered scalable TypeScript and Node.js REST APIs backed by PostgreSQL and Docker containers.",
        "skills": {"typescript", "node.js", "postgresql", "rest apis", "git", "docker"},
        "domains": {"full-stack development", "cloud & devops", "distributed systems"},
        "cgpa": 3.65,
        "work_mode": "Remote",
        "city": "remote",
    },
]


def build_training_dataset(n_samples: int = 400, seed: int = 42) -> pd.DataFrame:
    """Generate deterministic multi-criteria training samples for compatibility prediction."""
    rng = np.random.default_rng(seed)
    data = {
        "semantic_similarity": rng.uniform(25, 99, size=n_samples),
        "skill_match": rng.uniform(10, 100, size=n_samples),
        "academic_eligibility": rng.uniform(15, 100, size=n_samples),
        "domain_alignment": rng.uniform(35, 98, size=n_samples),
        "location_compatibility": rng.uniform(20, 100, size=n_samples),
    }
    df = pd.DataFrame(data)
    noise = rng.normal(0.0, 1.5, size=n_samples)
    weighted_target = sum(df[col] * weight for col, weight in CRITERIA_WEIGHTS.items()) + noise
    df["compatibility_score"] = np.clip(np.round(weighted_target, 2), 15.0, 100.0)
    return df


def extract_pair_features(student: dict, job: dict) -> dict:
    """Compute the 5 prediction features for a (student, internship) pair."""
    vectorizer = TfidfVectorizer(stop_words="english")
    tfidf_matrix = vectorizer.fit_transform([student["resume_text"], job["text"]])
    raw_cos = float(cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0])

    req_skills = job["skills"]
    skill_overlap = len(student["skills"] & req_skills) / max(len(req_skills), 1)
    semantic_similarity = min(99.0, max(25.0, (raw_cos * 1.35 + skill_overlap * 0.18) * 115.0))
    skill_match = min(100.0, max(10.0, skill_overlap * 100.0))

    if student["cgpa"] >= job["min_cgpa"]:
        academic_eligibility = min(100.0, 85.0 + (student["cgpa"] - job["min_cgpa"]) * 25.0)
    else:
        academic_eligibility = max(15.0, 70.0 - (job["min_cgpa"] - student["cgpa"]) * 60.0)

    domain_overlap = len(student["domains"] & job["domains"])
    if domain_overlap >= 2:
        domain_alignment = 98.0
    elif domain_overlap == 1:
        domain_alignment = 85.0
    else:
        domain_alignment = 38.0

    if job["work_mode"] == "Remote" and student["work_mode"] == "Remote":
        location_compatibility = 100.0
    elif student["work_mode"] == job["work_mode"] and student["city"] == job["city"]:
        location_compatibility = 100.0
    elif student["work_mode"] == job["work_mode"]:
        location_compatibility = 75.0
    else:
        location_compatibility = 45.0

    return {
        "semantic_similarity": round(semantic_similarity, 2),
        "skill_match": round(skill_match, 2),
        "academic_eligibility": round(academic_eligibility, 2),
        "domain_alignment": round(domain_alignment, 2),
        "location_compatibility": round(location_compatibility, 2),
    }


def main() -> None:
    repo_root = Path(__file__).resolve().parent.parent
    tracking_dir = repo_root / "mlruns"
    tracking_dir.mkdir(parents=True, exist_ok=True)
    mlflow.set_tracking_uri(tracking_dir.as_uri())
    mlflow.set_experiment("InternFit-Placement-Prediction")

    df = build_training_dataset()
    X = df[FEATURE_COLUMNS]
    y = df["compatibility_score"]
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

    candidates = [
        (
            "ridge_regressor",
            Pipeline([("scaler", StandardScaler()), ("regressor", Ridge(alpha=1.0))]),
            {"model_family": "Ridge", "alpha": 1.0},
        ),
        (
            "gradient_boosting_regressor",
            GradientBoostingRegressor(
                n_estimators=120, max_depth=3, learning_rate=0.08, random_state=42
            ),
            {
                "model_family": "GradientBoostingRegressor",
                "n_estimators": 120,
                "max_depth": 3,
                "learning_rate": 0.08,
            },
        ),
    ]

    best_run = {"run_id": None, "name": None, "rmse": float("inf"), "r2": 0.0}

    for run_name, estimator, params in candidates:
        with mlflow.start_run(run_name=run_name) as run:
            estimator.fit(X_train, y_train)
            preds = estimator.predict(X_test)

            mae = float(mean_absolute_error(y_test, preds))
            rmse = float(root_mean_squared_error(y_test, preds))
            r2 = float(r2_score(y_test, preds))

            mlflow.log_params(
                {
                    **params,
                    "n_train": len(X_train),
                    "n_test": len(X_test),
                    "features": ",".join(FEATURE_COLUMNS),
                }
            )
            mlflow.log_metrics({"mae": mae, "rmse": rmse, "r2_score": r2})
            mlflow.sklearn.log_model(
                sk_model=estimator,
                artifact_path="model",
                input_example=X_test.iloc[:2],
            )

            print(f"[{run_name}] MAE={mae:.3f}, RMSE={rmse:.3f}, R2={r2:.4f}")
            if rmse < best_run["rmse"]:
                best_run = {
                    "run_id": run.info.run_id,
                    "name": run_name,
                    "rmse": rmse,
                    "r2": r2,
                }

    if best_run["r2"] < 0.85:
        raise RuntimeError(f"Model quality gate failed: R2={best_run['r2']:.4f} < 0.85")

    print(f"Selected best MLflow model: {best_run['name']} (run_id={best_run['run_id']})")
    loaded_model = mlflow.sklearn.load_model(f"runs:/{best_run['run_id']}/model")

    all_predictions = []
    for student in SAMPLE_STUDENTS:
        feature_rows = [extract_pair_features(student, job) for job in INTERNSHIPS]
        feature_df = pd.DataFrame(feature_rows)[FEATURE_COLUMNS]
        predicted_scores = loaded_model.predict(feature_df)

        ranked = []
        for job, feats, score in zip(INTERNSHIPS, feature_rows, predicted_scores):
            ranked.append(
                {
                    "internship_id": job["id"],
                    "company": job["company"],
                    "title": job["title"],
                    "predicted_score": round(float(np.clip(score, 15.0, 100.0)), 2),
                    "features": feats,
                }
            )
        ranked.sort(key=lambda item: item["predicted_score"], reverse=True)
        all_predictions.append(
            {
                "student_id": student["student_id"],
                "student_name": student["name"],
                "recommendations": ranked,
            }
        )

    output_path = Path(__file__).resolve().parent / "predictions.json"
    output_payload = {
        "best_model": best_run,
        "predictions": all_predictions,
    }
    output_path.write_text(json.dumps(output_payload, indent=2), encoding="utf-8")

    with mlflow.start_run(run_id=best_run["run_id"]):
        mlflow.log_artifact(str(output_path), artifact_path="predictions")

    print(f"Saved inference predictions to {output_path}")
    for entry in all_predictions:
        top = entry["recommendations"][0]
        print(
            f"  -> {entry['student_name']}: Top Match = {top['company']} "
            f"({top['title']}) | Predicted Score = {top['predicted_score']}"
        )


if __name__ == "__main__":
    main()
