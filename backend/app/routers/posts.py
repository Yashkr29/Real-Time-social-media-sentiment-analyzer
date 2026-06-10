from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db
from app.services.sentiment_service import analyze_text_sentiment


router = APIRouter(prefix="/posts", tags=["Posts"])


@router.post("/", response_model=schemas.PostResponse, status_code=status.HTTP_201_CREATED)
def create_post(post: schemas.PostCreate, db: Session = Depends(get_db)):
    keyword = crud.get_keyword(db=db, keyword_id=post.keyword_id)
    if not keyword:
        raise HTTPException(status_code=404, detail="Keyword not found")

    sentiment_result = analyze_text_sentiment(post.post_text)
    return crud.create_post(
        db=db,
        post_data=post,
        sentiment=sentiment_result["sentiment"],
        confidence=sentiment_result["confidence"],
    )


@router.get("/", response_model=list[schemas.PostResponse])
def read_posts(
    limit: Annotated[int, Query(ge=1, le=200)] = 50,
    db: Session = Depends(get_db),
):
    return crud.get_posts(db=db, limit=limit)
