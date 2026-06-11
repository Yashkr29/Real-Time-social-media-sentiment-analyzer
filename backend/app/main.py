from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import models
from app.database import engine
from app.routers import keywords, posts, realtime, sentiment


models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Real-Time Social Media Sentiment Analyzer API")

origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(keywords.router)
app.include_router(posts.router)
app.include_router(realtime.router)
app.include_router(sentiment.router)


@app.get("/")
def read_root():
    return {"message": "Real-Time Social Media Sentiment Analyzer API"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}
