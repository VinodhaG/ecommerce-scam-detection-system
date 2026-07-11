import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
import joblib

# ===== Step 1: Load Final Cleaned Dataset =====
df = pd.read_csv("datasets/final_cleaned_dataset.csv")
print("✅ Dataset Loaded")
print(f"Total samples: {len(df)}")

# ===== Step 2: Prepare Data =====
df.dropna(subset=["text", "label"], inplace=True)
df["label"] = df["label"].map({"scam": 1, "legit": 0})

# ===== Step 3: Split Data =====
X_train, X_test, y_train, y_test = train_test_split(
    df["text"], df["label"], test_size=0.2, random_state=42, stratify=df["label"]
)

# ===== Step 4: TF-IDF Vectorization =====
vectorizer = TfidfVectorizer(
    ngram_range=(1, 2),
    min_df=5,
    max_features=7000,
    stop_words="english"
)
X_train_tfidf = vectorizer.fit_transform(X_train)
X_test_tfidf = vectorizer.transform(X_test)
print("✅ TF-IDF Vectorization complete")
print("Vocabulary size:", len(vectorizer.vocabulary_))
print("Training shape:", X_train_tfidf.shape, " Test shape:", X_test_tfidf.shape)

# ===== Step 5: Train Model =====
model = LogisticRegression(max_iter=1000)
model.fit(X_train_tfidf, y_train)

# ===== Step 6: Evaluate Model =====
y_pred = model.predict(X_test_tfidf)
print("\n📊 Model Evaluation:")
print("Accuracy:", accuracy_score(y_test, y_pred))
print("\nClassification Report:\n", classification_report(y_test, y_pred, target_names=["legit", "scam"]))

# ===== Step 7: Save Artifacts =====
joblib.dump(model, "tfidf_model.joblib")
joblib.dump(vectorizer, "tfidf_vectorizer.joblib")
print("💾 Model and vectorizer saved as tfidf_model.joblib and tfidf_vectorizer.joblib")

