# Real-Time Social Media Sentiment Analyzer

Backend foundation for a real-time social media sentiment analyzer.

## Current Status

Phase 1 and Phase 2 are implemented.

Phase 1 includes:

- FastAPI backend
- PostgreSQL connection with Docker Compose
- SQLAlchemy models
- Keyword CRUD APIs
- Post storage APIs
- Health and root endpoints

Phase 2 includes:

- Hugging Face transformer sentiment analysis
- Model: `cardiffnlp/twitter-roberta-base-sentiment-latest`
- Sentiment labels: `Negative`, `Neutral`, `Positive`
- Automatic sentiment analysis when posts are created
- Direct sentiment analysis endpoint

Not included yet:

- Frontend
- Real Twitter/X or social media API integration
- Authentication
- Alembic migrations
- Model fine-tuning

## Project Structure

```text
real-time-sentiment-analyzer/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── crud.py
│   │   ├── routers/
│   │   │   ├── keywords.py
│   │   │   ├── posts.py
│   │   │   └── sentiment.py
│   │   └── services/
│   │       └── sentiment_service.py
│   ├── requirements.txt
│   ├── .env.example
│   └── README.md
└── docker-compose.yml
```

## Quick Start

Start PostgreSQL:

```powershell
docker compose up -d
```

Set up the backend:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Run the API:

```powershell
uvicorn app.main:app --reload
```

Swagger UI:

```text
http://localhost:8000/docs
```

## API Overview

- `GET /`
- `GET /health`
- `POST /keywords/`
- `GET /keywords/`
- `DELETE /keywords/{keyword_id}`
- `POST /posts/`
- `GET /posts/`
- `POST /sentiment/analyze`

## Phase 2 Test Flow

Create a keyword:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/keywords/" -ContentType "application/json" -Body '{"keyword":"iPhone","is_active":true}'
```

Create a positive post:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/posts/" -ContentType "application/json" -Body '{"keyword_id":1,"platform":"mock","post_text":"Love the new iPhone camera!","author_name":"user_positive"}'
```

Create a negative post:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/posts/" -ContentType "application/json" -Body '{"keyword_id":1,"platform":"mock","post_text":"Customer support is terrible.","author_name":"user_negative"}'
```

Create a neutral post:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/posts/" -ContentType "application/json" -Body '{"keyword_id":1,"platform":"mock","post_text":"The phone was released today.","author_name":"user_neutral"}'
```

Analyze sentiment directly:

```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8000/sentiment/analyze" -ContentType "application/json" -Body '{"text":"This update is amazing."}'
```

Check stored posts:

```powershell
Invoke-RestMethod "http://localhost:8000/posts/?limit=10"
```

## Notes

The first sentiment request can be slow because the transformer model downloads and loads into memory. Later requests reuse the cached pipeline.
