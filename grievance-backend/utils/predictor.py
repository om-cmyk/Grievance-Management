import joblib
import re
from nltk.corpus import stopwords
import nltk

nltk.download('stopwords')
stop_words = set(stopwords.words('english'))

# Load model
model = joblib.load("model/model.pkl")
vectorizer = joblib.load("model/vectorizer.pkl")

# Clean text
def clean_text(text):
    text = str(text).lower()
    text = re.sub(r'[^a-zA-Z ]', '', text)

    important_words = {"no", "not", "nor"}

    words = text.split()
    words = [w for w in words if (w not in stop_words or w in important_words)]

    return " ".join(words)

# 🔥 SMART PREDICT (RULE + ML)
def smart_predict(text):
    text_lower = text.lower()

    # Rule-based detection
    if "water" in text_lower:
        return "water"
    if "electricity" in text_lower or "power" in text_lower:
        return "electricity"
    if "garbage" in text_lower or "waste" in text_lower:
        return "waste"
    if "road" in text_lower or "pothole" in text_lower:
        return "road"

    # ML fallback
    clean = clean_text(text)
    vec = vectorizer.transform([clean])
    return model.predict(vec)[0]

# Sentiment
def get_sentiment(text):
    if any(w in text.lower() for w in ["no", "not", "issue", "problem"]):
        return "Negative"
    return "Neutral"

# Priority
def get_priority(text):
    if any(w in text.lower() for w in ["urgent", "emergency", "asap"]):
        return "High"
    return "Medium"