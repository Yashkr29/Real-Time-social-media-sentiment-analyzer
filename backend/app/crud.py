from sqlalchemy.orm import Session

from app import models, schemas


def create_keyword(db: Session, keyword_data: schemas.KeywordCreate) -> models.Keyword:
    existing_keyword = (
        db.query(models.Keyword)
        .filter(models.Keyword.keyword == keyword_data.keyword)
        .first()
    )
    if existing_keyword:
        return existing_keyword

    keyword = models.Keyword(
        keyword=keyword_data.keyword,
        is_active=keyword_data.is_active,
    )
    db.add(keyword)
    db.commit()
    db.refresh(keyword)
    return keyword


def get_keywords(db: Session) -> list[models.Keyword]:
    return db.query(models.Keyword).order_by(models.Keyword.created_at.desc()).all()


def get_keyword(db: Session, keyword_id: int) -> models.Keyword | None:
    return db.query(models.Keyword).filter(models.Keyword.id == keyword_id).first()


def delete_keyword(db: Session, keyword: models.Keyword) -> None:
    db.delete(keyword)
    db.commit()


def create_post(
    db: Session,
    post_data: schemas.PostCreate,
    sentiment: str | None = None,
    confidence: float | None = None,
) -> models.Post:
    post_values = post_data.model_dump()
    post_values["sentiment"] = sentiment
    post_values["confidence"] = confidence

    post = models.Post(**post_values)
    db.add(post)
    db.commit()
    db.refresh(post)
    return post


def get_posts(db: Session, limit: int = 50) -> list[models.Post]:
    return db.query(models.Post).order_by(models.Post.created_at.desc()).limit(limit).all()
