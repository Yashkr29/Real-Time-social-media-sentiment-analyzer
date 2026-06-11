# Real-Time Social Media Sentiment Analyzer

A FastAPI and React project for monitoring social media sentiment, tracking keywords, storing posts, and visualizing live brand insights.

## Current Status

Phase 1, Phase 2, and the Phase 3 dashboard UI are implemented.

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

Phase 3 includes:

- React + Vite dashboard
- Tailwind CSS soft SaaS UI
- Backend health status
- Keyword manager
- Mock post creator
- Sentiment metrics
- Recharts sentiment distribution and trend charts
- Recent posts table
- Top terms panel
- Right-side sentiment alerts panel

Not included yet:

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
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
│   │   └── components/
│   │       ├── Layout.jsx
│   │       ├── MetricCard.jsx
│   │       ├── KeywordManager.jsx
│   │       ├── PostCreator.jsx
│   │       ├── SentimentPieChart.jsx
│   │       ├── SentimentTrendChart.jsx
│   │       ├── RecentPostsTable.jsx
│   │       └── TopTerms.jsx
│   ├── package.json
│   ├── postcss.config.js
│   ├── vite.config.js
│   └── index.html
└── docker-compose.yml
```

## Backend Quick Start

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

## Frontend Quick Start

Set up the frontend:

```powershell
cd frontend
npm install
```

Run the dashboard:

```powershell
npm run dev
```

Dashboard:

```text
http://localhost:5173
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

## Notes

The first sentiment request can be slow because the transformer model downloads and loads into memory. Later requests reuse the cached pipeline.
