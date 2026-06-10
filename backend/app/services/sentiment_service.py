import re
from functools import lru_cache

from transformers import pipeline

from app.config import settings


LABEL_MAP = {
    "LABEL_0": "Negative",
    "LABEL_1": "Neutral",
    "LABEL_2": "Positive",
    "negative": "Negative",
    "neutral": "Neutral",
    "positive": "Positive",
}


def preprocess_text(text: str) -> str:
    cleaned_text = text.strip()
    cleaned_text = re.sub(r"https?://\S+|www\.\S+", "http", cleaned_text)
    cleaned_text = re.sub(r"@\w+", "@user", cleaned_text)
    cleaned_text = re.sub(r"\s+", " ", cleaned_text)
    return cleaned_text


@lru_cache(maxsize=1)
def get_sentiment_pipeline():
    model_name = settings.sentiment_model_name
    return pipeline("sentiment-analysis", model=model_name, tokenizer=model_name)


def normalize_label(label: str) -> str:
    return LABEL_MAP.get(label, label.capitalize())


def analyze_text_sentiment(text: str) -> dict[str, str | float]:
    if not text or not text.strip():
        return {"sentiment": "Neutral", "confidence": 0.0}

    cleaned_text = preprocess_text(text)

    try:
        # This is pretrained inference only. Fine-tuning will be added in a later phase.
        sentiment_pipeline = get_sentiment_pipeline()
        result = sentiment_pipeline(cleaned_text)[0]
        return {
            "sentiment": normalize_label(result["label"]),
            "confidence": round(float(result["score"]), 4),
        }
    except Exception:
        return {"sentiment": "Neutral", "confidence": 0.0}
