from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db


router = APIRouter(prefix="/keywords", tags=["Keywords"])


@router.post("/", response_model=schemas.KeywordResponse, status_code=status.HTTP_201_CREATED)
def create_keyword(keyword: schemas.KeywordCreate, db: Session = Depends(get_db)):
    return crud.create_keyword(db=db, keyword_data=keyword)


@router.get("/", response_model=list[schemas.KeywordResponse])
def read_keywords(db: Session = Depends(get_db)):
    return crud.get_keywords(db=db)


@router.delete("/{keyword_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_keyword(keyword_id: int, db: Session = Depends(get_db)):
    keyword = crud.get_keyword(db=db, keyword_id=keyword_id)
    if not keyword:
        raise HTTPException(status_code=404, detail="Keyword not found")

    crud.delete_keyword(db=db, keyword=keyword)
    return None
