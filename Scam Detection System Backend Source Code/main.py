# ========== Imports ==========
from fastapi import FastAPI
from pydantic import BaseModel
import os
import requests
from dotenv import load_dotenv
from final_scraper import handle_index_page, scrape_product_page
from predict_tfidf import predict_scam_label
from database import ScanLog, SessionLocal
from sqlalchemy.orm import Session
from datetime import datetime
from uuid import uuid4
from urllib.parse import urlparse
from fastapi.middleware.cors import CORSMiddleware


# ========== Setup ==========
load_dotenv()
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # 🔁 Use "*" for now, can restrict later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ========== Pydantic Model ==========
class ScanRequest(BaseModel):
    url: str

# ========== Google Safe Browsing Check Function ==========
def check_google_safebrowsing(url: str) -> bool:
    api_url = f"https://safebrowsing.googleapis.com/v4/threatMatches:find?key={GOOGLE_API_KEY}"
    payload = {
        "client": {
            "clientId": "scam-detector",
            "clientVersion": "1.0"
        },
        "threatInfo": {
            "threatTypes": ["MALWARE", "SOCIAL_ENGINEERING", "UNWANTED_SOFTWARE", "POTENTIALLY_HARMFUL_APPLICATION"],
            "platformTypes": ["ANY_PLATFORM"],
            "threatEntryTypes": ["URL"],
            "threatEntries": [{"url": url}]
        }
    }
    response = requests.post(api_url, json=payload)
    if response.status_code == 200:
        result = response.json()
        return bool(result.get("matches"))
    else:
        print("Safe Browsing API Error:", response.status_code)
        return False

def is_valid_url_format(url: str) -> bool:
    try:
        result = urlparse(url)
        return all([result.scheme in ("http", "https"), result.netloc])
    except:
        return False
# ========== Routes ==========
# ========== Scam Keyword Detector ==========

def detect_scam_keywords(text):
    scam_keywords = [
        # Refund-related
        "no refund", "non-refundable", "final sale", "no returns", "no cancellations", "buyer assumes all risk",

        # Product exaggeration
        "identical to", "looks like", "just like", "RM2000 for RM89", "90% off", "flash deal", "VIP offer", "limited drop",

        # Reviews or deceptive tone
        "everyone thinks it’s real", "people think it’s branded", "steal", "can’t believe this price", "too good", "unreal value"
    ]
    flags_triggered = [kw for kw in scam_keywords if kw.lower() in text.lower()]
    return len(flags_triggered), flags_triggered

# ========== Scam Keyword → Reason Mapping ==========
keyword_reason_map = {
    # Refund-related
    "no refund": "No refund policy detected",
    "non-refundable": "Refunds not allowed",
    "final sale": "Final sale with no return",
    "no returns": "Returns not accepted",
    "no cancellations": "Cancellation not permitted",
    "buyer assumes all risk": "All purchase risk on buyer",

    # Product exaggeration
    "identical to": "Fake product resemblance claim",
    "looks like": "Product mimics branded item",
    "just like": "Unrealistic product similarity",
    "RM2000 for RM89": "Exaggerated price drop",
    "90% off": "Suspicious discount rate",
    "flash deal": "Pressure-selling tactic (flash deal)",
    "VIP offer": "Too-good-to-be-true VIP offer",
    "limited drop": "Artificial urgency via limited drop",

    # Review tone / deception
    "everyone thinks it’s real": "Deceptive user reviews",
    "people think it’s branded": "Tricking users with brand claims",
    "steal": "Too good to be true deal",
    "can’t believe this price": "Unrealistic pricing strategy",
    "too good": "Unbelievable value claim",
    "unreal value": "Suspiciously exaggerated value",
}

def get_risk_label(score):
    if score >= 0.8:
        return "High Risk"
    elif score >= 0.5:
        return "Moderate"
    else:
        return "Safe"

from datetime import datetime, timedelta

def save_scan_to_db(scan_data: dict):
    db: Session = SessionLocal()

    # ✅ NEW: Skip duplicate if same URL scanned in last 5 seconds
    recent = db.query(ScanLog).filter(
        ScanLog.url == scan_data["url"],
        ScanLog.timestamp >= datetime.utcnow() - timedelta(seconds=5)
    ).first()

    if recent:
        db.close()
        return  # Skip duplicate entry

    # ✅ Save new log
    log = ScanLog(
        id=str(uuid4()),
        url=scan_data["url"],
        blacklist_status=scan_data["blacklist_status"],
        scam_score=scan_data["scam_score"],
        risk_level=scan_data["risk_level"],
        tfidf_prediction=scan_data["tfidf_prediction"],
        confidence_score=scan_data["confidence_score"],
        scam_keywords_triggered=", ".join(scan_data["scam_keywords_triggered"]),
        reasons="\n".join(scan_data["reasons"]),

    )
    db.add(log)
    db.commit()
    db.close()

@app.get("/")
def read_root():
    return {"message": "Scam Detection Backend is working!"}

@app.post("/scan-url")
def scan_url(data: ScanRequest):
    url_to_check = data.url
    if not is_valid_url_format(url_to_check):
        return {
            "error": "❌ Sorry, the URL you entered appears invalid. Please enter a valid e-commerce URL."
        }
    is_blacklisted = check_google_safebrowsing(url_to_check)

    if is_blacklisted:
        return {
            "url": url_to_check,
            "risk_level": "Red",
            "reason": "This site is blacklisted by Google Safe Browsing."
        }
    else:
        return {
            "url": url_to_check,
            "risk_level": "Yellow",
            "reason": "URL not blacklisted. Further content analysis required (NLP)."
        }


def generate_tip(prediction: str, triggered_keywords: list, scam_score: float) -> str:
    kws = [kw.lower() for kw in triggered_keywords]

    # Multi-condition rule
    if "90% off" in kws and "no refund" in kws:
        return "🚫 Do not purchase from sites that promise 90% OFF and no return policy."

    # Single keyword rules
    if any(kw in kws for kw in ["flash deal", "limited drop"]):
        return "⚠️ Watch out for fake urgency tactics like flash deals or limited drops."
    if any(kw in kws for kw in ["identical to", "just like", "looks like"]):
        return "⚠️ Be cautious of products mimicking branded items."
    if any(kw in kws for kw in ["no refund", "non-refundable", "no cancellations"]):
        return "⚠️ Avoid sites that don’t allow refunds or cancellations."

    # Score-based fallback
    if scam_score >= 0.8:
        return "🚫 High scam risk detected. Avoid this site entirely."
    elif scam_score >= 0.5:
        return "⚠️ Moderate risk. Review refund policy and customer reviews carefully."

    if prediction == "legit" and scam_score < 0.4:
        return "✅ This site appears safe, but always double-check seller details and payment safety."

    return "⚠️ Proceed with caution. Check refund policy, product reviews, and contact details before purchasing."

@app.post("/full-scan")
def full_scan(data: ScanRequest):
    url_to_check = data.url
    if not url_to_check.strip():
        return {
            "error": "❌ No URL provided. Please enter a valid e-commerce URL."
        }
    if not is_valid_url_format(url_to_check):
        return {
            "error": "❌ Sorry, the URL you entered appears invalid. Please enter a valid e-commerce URL."
        }
    is_blacklisted = check_google_safebrowsing(url_to_check)

    if is_blacklisted:
        result_dict = {
            "url": url_to_check,
            "blacklist_status": "❌ Blacklisted by Google Safe Browsing",
            "proceeded_with": "Blocked by Threat Intelligence",
            "risk_level": "🚫 High Risk (Red)",
            "scam_score": 1.0,
            "tfidf_prediction": "N/A",
            "confidence_score": 1.0,
            "scam_keywords_triggered": [],
            "reasons": ["Flagged by Google Safe Browsing"],
        }
        save_scan_to_db(result_dict)
        return result_dict

    # Not blacklisted, proceed to scraping
    if "index" in url_to_check:
        results = handle_index_page(url_to_check)
        combined_text = ""
        for page in results:
            combined_text += page.get("product", "") + " "
            combined_text += page.get("reviews", "") + " "
            combined_text += page.get("refund", "") + " "
        nlp_result = predict_scam_label(combined_text)
        keyword_count, triggered_flags = detect_scam_keywords(combined_text)
        # Generate reasons dynamically from scam keywords
        reasons = [keyword_reason_map[k] for k in triggered_flags if k in keyword_reason_map]


        # Add a safety explanation if nothing was flagged and model predicts legit
        if not reasons and nlp_result["prediction"] == "legit":
            reasons = ["This site appears legitimate based on NLP prediction and no scam keywords were detected."]

        score_breakdown = {
            "tfidf_predicted_scam": nlp_result["prediction"] == "scam",
            "high_confidence": nlp_result["confidence"] >= 0.7,
            "scam_keywords_flagged": keyword_count >= 2
        }
        score = sum(score_breakdown.values())
        scam_score = round(score / 3, 2)
        tips = generate_tip(nlp_result["prediction"], triggered_flags, scam_score)
        if score_breakdown["tfidf_predicted_scam"]:
            if nlp_result["confidence"] >= 0.7 or score_breakdown["scam_keywords_flagged"]:
                risk_level = "🚫 High Risk (Red)"
            else:
                risk_level = "⚠️ Moderate (Yellow)"
        else:
            risk_level = get_risk_label(scam_score)

        result_dict = {
            "url": url_to_check,
            "blacklist_status": "Not blacklisted by Google Safe Browsing ✅",
            "proceeded_with": "Scraping + TF-IDF + Keyword Flagging",
            "risk_level": risk_level,
            "scam_score": scam_score,
            "score_breakdown": score_breakdown,
            "tfidf_prediction": nlp_result["prediction"],
            "confidence_score": nlp_result["confidence"],
            "scam_keywords_triggered": triggered_flags,
            "scraped_data": results,
            "reasons": reasons,
            "tips": tips,
        }
        save_scan_to_db(result_dict)
        return result_dict


    else:
        result = scrape_product_page(url_to_check)
        combined_text = (
                result.get("product", "") + " " +
                result.get("reviews", "") + " " +
                result.get("refund", "")
        )
        # Simple fallback for non-hosted sites, GSB already passed at this point — safe to fallback
        if "localhost" not in url_to_check and "127.0.0.1" not in url_to_check:
            result_dict = {
                "url": url_to_check,
                "blacklist_status": "Not blacklisted by Google Safe Browsing ✅",
                "proceeded_with": "Scraping skipped (non-shopping site or scraping could not be triggered)",
                "risk_level": "Not Applicable",
                "scam_score": 0.0,
                "score_breakdown": {
                    "tfidf_predicted_scam": False,
                    "high_confidence": False,
                    "scam_keywords_flagged": False
                },
                "tfidf_prediction": "Not Applicable",
                "confidence_score": 0.0,
                "scam_keywords_triggered": [],
                "product": "❌ Not Found",
                "reviews": "❌ Not Found",
                "refund": "❌ Not Found",
                "reasons": ["Scam evaluation is not applicable. This website is either not a shopping site or the content could not be scraped for analysis."],
                "tips": "⚠️ This tool is designed to evaluate online shopping websites only, based on extracted information."
            }
            save_scan_to_db(result_dict)  # ✅ Save before returning
            return result_dict
        nlp_result = predict_scam_label(combined_text)
        keyword_count, triggered_flags = detect_scam_keywords(combined_text)
        # Generate reasons dynamically from scam keywords
        reasons = [keyword_reason_map[k] for k in triggered_flags if k in keyword_reason_map]

        # Add a safety explanation if nothing was flagged and model predicts legit
        if not reasons and nlp_result["prediction"] == "legit":
            reasons = ["This site appears legitimate based on NLP prediction and no scam keywords were detected."]

        score_breakdown = {
            "tfidf_predicted_scam": nlp_result["prediction"] == "scam",
            "high_confidence": nlp_result["confidence"] >= 0.7,
            "scam_keywords_flagged": keyword_count >= 2
        }
        score = sum(score_breakdown.values())
        scam_score = round(score / 3, 2)
        tips = generate_tip(nlp_result["prediction"], triggered_flags, scam_score)
        if score_breakdown["tfidf_predicted_scam"]:
            if nlp_result["confidence"] >= 0.7 or score_breakdown["scam_keywords_flagged"]:
                risk_level = "🚫 High Risk (Red)"
            else:
                risk_level = "⚠️ Moderate (Yellow)"
        else:
            risk_level = get_risk_label(scam_score)

        result_dict = {
            "url": url_to_check,
            "blacklist_status": "Not blacklisted by Google Safe Browsing ✅",
            "proceeded_with": "Scraping + TF-IDF + Keyword Flagging",
            "risk_level": risk_level,
            "scam_score": scam_score,
            "score_breakdown": score_breakdown,
            "tfidf_prediction": nlp_result["prediction"],
            "confidence_score": nlp_result["confidence"],
            "scam_keywords_triggered": triggered_flags,
            "product": result.get("product", "❌"),
            "reviews": result.get("reviews", "❌"),
            "refund": result.get("refund", "❌"),
            "reasons": reasons,
            "tips": tips,
        }
        save_scan_to_db(result_dict)
        return result_dict

from fastapi.responses import JSONResponse

@app.get("/api/scan-logs")
def get_scan_logs():
    db: Session = SessionLocal()
    logs = db.query(ScanLog).order_by(ScanLog.timestamp.desc()).all()
    db.close()

    response = []
    for log in logs:
        response.append({
            "id": log.id,
            "url": log.url,
            "blacklist_status": log.blacklist_status,
            "scam_score": log.scam_score,
            "risk_level": log.risk_level,
            "tfidf_prediction": log.tfidf_prediction,
            "confidence_score": log.confidence_score,
            "scam_keywords_triggered": log.scam_keywords_triggered,
            "reasons": log.reasons,
            "timestamp": log.timestamp.strftime("%Y-%m-%d %H:%M:%S") if log.timestamp else None
        })

    return JSONResponse(content=response)
