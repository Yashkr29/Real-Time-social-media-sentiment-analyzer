from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class KeywordCreate(BaseModel):
    keyword: str = Field(..., min_length=1, max_length=255)
    is_active: bool = True


class KeywordResponse(BaseModel):
    id: int
    keyword: str
    is_active: bool
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class PostCreate(BaseModel):
    keyword_id: int
    platform: str = "mock"
    post_text: str = Field(..., min_length=1)
    author_name: str | None = None
    post_url: str | None = None
    sentiment: str | None = None
    confidence: float | None = None


class PostResponse(BaseModel):
    id: int
    keyword_id: int
    platform: str
    post_text: str
    author_name: str | None
    post_url: str | None
    sentiment: str | None
    confidence: float | None
    created_at: datetime
    collected_at: datetime

    model_config = ConfigDict(from_attributes=True)


class SentimentRequest(BaseModel):
    text: str = Field(..., min_length=1)


class SentimentResponse(BaseModel):
    text: str
    sentiment: str
    confidence: float
