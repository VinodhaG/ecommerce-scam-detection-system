import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression

# === Load the trained model and vectorizer ===
model = joblib.load("tfidf_model.joblib")
vectorizer = joblib.load("tfidf_vectorizer.joblib")

def predict_text_risk(text_blocks: list[str]) -> tuple[str, float]:
    combined_text = " ".join(text_blocks)
    X_vector = vectorizer.transform([combined_text])
    prediction = model.predict(X_vector)[0]
    proba = model.predict_proba(X_vector)[0].max()

    # Convert to traffic light signal
    if prediction == 1:  # scam
        risk = "Red" if proba > 0.80 else "Yellow"
        reason = "Scam-like patterns detected in content."
    else:
        risk = "Green"
        reason = "No scam indicators found."

    return risk, reason
