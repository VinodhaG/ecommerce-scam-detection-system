from sqlalchemy import create_engine, Column, String, Float, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import uuid

DATABASE_URL = "sqlite:///scam_logs.db"

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine, autoflush=False)
Base = declarative_base()

class ScanLog(Base):
    __tablename__ = "scan_logs"

    id = Column(String, primary_key=True, index=True, default=lambda: str(uuid.uuid4()))
    url = Column(String)
    blacklist_status = Column(String)
    scam_score = Column(Float)
    risk_level = Column(String)
    tfidf_prediction = Column(String)
    confidence_score = Column(Float)
    scam_keywords_triggered = Column(Text)
    reasons = Column(Text)      # NEW FIELD
    timestamp = Column(DateTime, default=datetime.utcnow)
