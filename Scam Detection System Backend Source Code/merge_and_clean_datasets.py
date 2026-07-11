import pandas as pd
import os

# ======= Dataset Paths =======
base_path = "datasets"  # Make sure this folder exists and contains all 4 CSVs

paths = {
    "custom": os.path.join(base_path, "custom_dataset.csv"),
    "patterns": os.path.join(base_path, "pattern_classifications.csv"),
    "fake_reviews": os.path.join(base_path, "fake reviews dataset.csv"),
    "sms_spam": os.path.join(base_path, "spam.csv"),
    "custom_expansion": os.path.join(base_path, "200_custom_scam_samples.csv"),
    "fakeshop_targeted": os.path.join(base_path, "fakeshop_targeted_expansion.csv"),
    "product_style_boost": os.path.join(base_path, "product_style_scam_boost.csv")
}

# ======= Load Datasets =======

# 1. Custom dataset (product + review + refund)
df_custom = pd.read_csv(paths["custom"])
df_custom = df_custom[["product_text", "review_text", "refund_text", "label"]]
df_custom["text"] = (
    df_custom["product_text"].fillna("") + " " +
    df_custom["review_text"].fillna("") + " " +
    df_custom["refund_text"].fillna("")
)
df_custom = df_custom[["text", "label"]]

# 2. Pattern classifications (from deceptive_patterns.csv)
df_patterns = pd.read_csv(paths["patterns"])
df_patterns = df_patterns.rename(columns={"Pattern String": "text", "classification": "label"})
df_patterns["label"] = df_patterns["label"].map({1: "scam", 0: "legit"})
df_patterns = df_patterns[["text", "label"]]

# 3. Fake Reviews dataset (OR = real, CG = generated)
df_fake_reviews = pd.read_csv(paths["fake_reviews"])
df_fake_reviews = df_fake_reviews.rename(columns={"text_": "text"})
df_fake_reviews["label"] = df_fake_reviews["label"].map({"CG": "scam", "OR": "legit"})
df_fake_reviews = df_fake_reviews[["text", "label"]]

# 4. SMS Spam (spam = scam, ham = legit)
df_sms = pd.read_csv(paths["sms_spam"], encoding="ISO-8859-1", header=None)
df_sms.columns = ["label", "text", "col3", "col4", "col5"]  # Only label + text needed
df_sms = df_sms[["text", "label"]]
df_sms["label"] = df_sms["label"].map({"spam": "scam", "ham": "legit"})

# 5. Custom Expansion: 200 new scam samples
df_custom_expansion = pd.read_csv(paths["custom_expansion"])
df_custom_expansion = df_custom_expansion[["text", "label"]]
df_custom_expansion["text"] = df_custom_expansion["text"].astype(str).str.strip()
df_custom_expansion["label"] = df_custom_expansion["label"].astype(str).str.strip().str.lower()

# 6. Fakeshop Targeted Expansion
df_fakeshop = pd.read_csv(paths["fakeshop_targeted"])
df_fakeshop = df_fakeshop[["text", "label"]]
df_fakeshop["text"] = df_fakeshop["text"].astype(str).str.strip()
df_fakeshop["label"] = df_fakeshop["label"].astype(str).str.strip().str.lower()

# 7. Product Style Scam Boost
df_product_boost = pd.read_csv(paths["product_style_boost"])
df_product_boost = df_product_boost[["text", "label"]]
df_product_boost["text"] = df_product_boost["text"].astype(str).str.strip()
df_product_boost["label"] = df_product_boost["label"].astype(str).str.strip().str.lower()


# ======= Merge & Clean =======

# Merge all
dfs = [df_custom, df_patterns, df_fake_reviews, df_sms, df_custom_expansion, df_fakeshop, df_product_boost]
for df in dfs:
    df["text"] = (
        df["text"]
        .astype(str)
        .str.encode("ascii", errors="ignore")
        .str.decode("ascii")
        .str.strip()
    )
    df["label"] = df["label"].astype(str).str.strip().str.lower()

# Final merge
merged_df = pd.concat(dfs, ignore_index=True).dropna().drop_duplicates()
merged_df = merged_df[merged_df["label"].isin(["scam", "legit"])]

# ======= Save Output =======
output_path = os.path.join(base_path, "final_cleaned_dataset.csv")
merged_df.to_csv(output_path, index=False)

# ======= Summary =======
print(f"✅ Done! Merged dataset saved to: {output_path}")
print(f"Total rows: {len(merged_df)}")
print("🟢 Ready for TF-IDF training!")
