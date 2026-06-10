# Backend

FastAPI backend for the Real-Time Social Media Sentiment Analyzer.

## Stack

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL
- Pydantic v2
- python-dotenv
- pydantic-settings
- Hugging Face Transformers
- PyTorch

## Environment

Create `backend/.env` from `backend/.env.example`:

```text
DATABASE_URL=postgresql+psycopg2://sentiment_user:sentiment_pass@localhost:5432/sentiment_db
SENTIMENT_MODEL_NAME=cardiffnlp/twitter-roberta-base-sentiment-latest
```

## Install

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## Run

From the `backend` directory:

```powershell
uvicorn app.main:app --reload
```

Swagger:

```text
http://localhost:8000/docs
```

## Sentiment Service

The backend uses `cardiffnlp/twitter-roberta-base-sentiment-latest` through a Hugging Face sentiment-analysis pipeline.

The model pipeline is cached with `functools.lru_cache`, so it loads once per server process instead of once per request.

When `POST /posts/` creates a post, the backend analyzes `post_text` and stores:

- `sentiment`
- `confidence`

If model inference fails, the service returns:

```json
{
  "sentiment": "Neutral",
  "confidence": 0.0
}
```
