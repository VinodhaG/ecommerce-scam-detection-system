# AI-Powered Scam Detection System for Fake E-commerce Websites

Detects fake shopping websites in real-time using machine learning and NLP, helping protect online shoppers from e-commerce scams.

## Problem Statement

Existing scam detection tools are often limited by outdated data, poor usability, and a lack of real-time and seasonal scam awareness — making them ineffective against modern fake shopping websites.

## Aim

To develop an AI-powered scam detection system using machine learning and NLP to detect fake shopping websites in real-time, enhancing online shopping security through scam detection and user education.

## Objectives

- Analyze the limitations of existing fake shopping website detection systems, including their accuracy, adaptability, and usability
- Develop a system capable of detecting fake shopping websites in real-time by evaluating key characteristics associated with online scams
- Improve user security and awareness by providing meaningful scam detection insights
- Assess the system's effectiveness against various types of fraudulent activities and emerging scam tactics

## Features

- **URL Blacklist Check** — cross-references URLs against known scam/blacklist databases
- **NLP-Based Scam Detection** — analyzes website content using natural language processing to flag scam indicators
- **Scam Keyword Detection** — identifies common scam-related keywords and phrasing
- **Traffic Light Risk Indicator** — visual risk classification (low/medium/high) for quick user understanding
- **Scam Awareness Module** — educates users on common e-commerce scam tactics
- **Admin Login & Dashboard** — management interface for monitoring scans and system activity

## Results

Achieved ~85-90% detection accuracy — a 15-25% improvement over baseline URL-only or blacklist-only detection approaches.

## Tech Stack

**Frontend:** React.js with Next.js
**Backend:** FastAPI (Python)
**Database:** SQLite (scan logs)
**Machine Learning:** TF-IDF + Logistic Regression
**Web Scraping:** BeautifulSoup, requests
**APIs:** Google Safe Browsing API

## Domain Research Areas

- Cybersecurity
- Online Fraud & E-Commerce Scams
- AI in Cybersecurity & Fraud Detection
- NLP-Based Detection of Fake Shopping Websites
- AI & NLP Algorithms for Scam Detection

## Setup

> This project requires backend and frontend environments to run locally, along with a Google Safe Browsing API key.

## Datasets

Due to file size constraints, the full e-commerce product reviews dataset (~325MB) is not included in 
this repository. Data was sourced from publicly available platforms such as Kaggle, GitHub, and other 
open-source dataset repositories, covering e-commerce product reviews and scam/legitimate website samples 
used for TF-IDF model training.

## Screenshots

<img width="1056" height="534" alt="image" src="https://github.com/user-attachments/assets/6ef87399-36f3-4e3b-92cf-89256c892ea8" />

<img width="858" height="624" alt="image" src="https://github.com/user-attachments/assets/575461eb-e6de-4807-a226-8b01a2df7a8c" />

<img width="1017" height="598" alt="image" src="https://github.com/user-attachments/assets/f98e0593-a12e-4e04-92d4-7c453395e50d" />

<img width="752" height="641" alt="image" src="https://github.com/user-attachments/assets/4dc5ac58-4cdf-4e5d-827c-399a3c3b719f" />
