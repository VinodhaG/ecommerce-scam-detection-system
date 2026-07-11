import os
import pandas as pd

BASE_DIR = "datasets"

# Define paths for each dataset
DATASETS = {
    "custom": os.path.join(BASE_DIR, "custom_generated", "custom_dataset.csv"),
    "fake_reviews": os.path.join(BASE_DIR, "fake_reviews_mexwell", "fake reviews dataset.csv"),
    "sms_spam": os.path.join(BASE_DIR, "sms_spam", "spam.csv"),
    "emails": os.path.join(BASE_DIR, "emails", "emails.csv"),
    "deceptive": os.path.join(BASE_DIR, "deceptive_patterns", "pattern_classifications.csv")
}

def clean_text(text):
    if pd.isnull(text):
        return ""
    return str(text).replace("\n", " ").replace("\r", " ").strip()

# Load and preprocess custom dataset
def load_custom_dataset():
    df = pd.read_csv(DATASETS["custom"])
    df = df.rename(columns={
        "product_text": "product_text",
        "review_text": "review_text",
        "refund_text": "refund_text",
        "label": "label"
    })
    df = df.dropna()
    return df

# Load and preprocess fake reviews dataset
def load_fake_reviews():
    df = pd.read_csv(DATASETS["fake_reviews"])
    df["product_text"] = "Generic Product"
    df["review_text"] = df["text_"].apply(clean_text)
    df["refund_text"] = "Refund policy info unavailable"
    df["label"] = df["label"].map({"OR": "legit", "CG": "scam"})
    return df[["product_text", "review_text", "refund_text", "label"]].dropna()

# Load and preprocess SMS spam dataset
def load_sms_spam():
    df = pd.read_csv(DATASETS["sms_spam"], encoding="latin-1")
    df = df.rename(columns={df.columns[0]: "label", df.columns[1]: "review_text"})
    df["product_text"] = "SMS Offer"
    df["refund_text"] = "Not applicable"
    df["label"] = df["label"].map({"ham": "legit", "spam": "scam"})
    return df[["product_text", "review_text", "refund_text", "label"]].dropna()

# Load and preprocess email dataset
def load_emails():
    df = pd.read_csv(DATASETS["emails"], encoding="latin-1", on_bad_lines="skip")
    df["review_text"] = df["message"].apply(clean_text)
    df["product_text"] = "Email Content"
    df["refund_text"] = "Not applicable"
    df["label"] = "scam"  # assuming all are scam for baseline
    return df[["product_text", "review_text", "refund_text", "label"]].dropna()

# Load and preprocess deceptive patterns dataset
def load_deceptive_patterns():
    df = pd.read_csv(DATASETS["deceptive"])
    df["product_text"] = "Product Description"
    df["review_text"] = df["Pattern String"]
    df["refund_text"] = "Generated from patterns"
    df["label"] = df["label"].map({0: "legit", 1: "scam"})
    return df[["product_text", "review_text", "refund_text", "label"]].dropna()

# Merge everything
def merge_all():
    dfs = [
        load_custom_dataset(),
        load_fake_reviews(),
        load_sms_spam(),
        load_emails(),
        load_deceptive_patterns()
    ]
    merged_df = pd.concat(dfs, ignore_index=True)
    merged_df = merged_df.sample(frac=1).reset_index(drop=True)
    merged_df.to_csv(os.path.join(BASE_DIR, "merged_dataset.csv"), index=False)
    print("✅ All datasets merged and saved to merged_dataset.csv")

if __name__ == "__main__":
    merge_all()
