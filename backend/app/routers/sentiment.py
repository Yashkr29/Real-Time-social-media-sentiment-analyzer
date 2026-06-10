from fastapi import APIRouter

from app import schemas
from app.services.sentiment_service import analyze_text_sentiment


router = APIRouter(prefix="/sentiment", tags=["Sentiment"])


@router.post("/analyze", response_model=schemas.SentimentResponse)
def analyze_sentiment(request: schemas.SentimentRequest):
    result = analyze_text_sentiment(request.text)
    return schemas.SentimentResponse(
        text=request.text,
        sentiment=result["sentiment"],
        confidence=result["confidence"],
    )
