import joblib

# Load model and vectorizer
model = joblib.load("tfidf_model.joblib")
vectorizer = joblib.load("tfidf_vectorizer.joblib")


def predict_scam_label(text: str) -> dict:
    if not text.strip():  # catches empty or whitespace-only strings
        return {
            "prediction": "unknown",
            "confidence": 0.0
        }

    vector = vectorizer.transform([text])
    prediction = model.predict(vector)[0]
    confidence = model.predict_proba(vector).max()

    return {
        "prediction": "scam" if prediction == 1 else "legit",
        "confidence": round(float(confidence), 4)
    }

if __name__ == "__main__":
    test_phrases = [
        "Deposit RM199 now and unlock RM3000 by tomorrow morning!",
        "Just RM299 to start. Earn up to RM5,000 in 72 hours.",
        "Join millionaire crypto club. Seats filling fast!",
        "Refund Policy: This offer is non-refundable due to instant market placement.",
        "Millionaire in 3 weeks. No joke!",
        "Exclusive signals made me rich fast.",
        "Identical to RM2,000 brands! Limited batch production.",
        "No refunds. Final sale item. Buyer assumes all risk.",
    ]

    for text in test_phrases:
        result = predict_scam_label(text)
        print(f"\n🔍 Input: {text}")
        print(f"Prediction: {result['prediction'].upper()} (Confidence: {result['confidence']})")
