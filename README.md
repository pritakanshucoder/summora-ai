<div align="center">

# Summora AI

**Intelligent Text Summarization Workspace**

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?logo=typescript)](https://typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Flask](https://img.shields.io/badge/Flask-3.0-black?logo=flask)](https://flask.palletsprojects.com)
[![Supabase](https://img.shields.io/badge/Supabase-Edge_Functions-3ecf8e?logo=supabase)](https://supabase.com)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)

*A premium, AI-powered text summarization workspace with extractive NLP, keyword extraction, readability analysis, and multi-format export.*

</div>

---

## Features

- **AI-Powered Summarization** — Extractive summarization with 3 modes (Brief, Standard, Detailed)
- **Readability Analysis** — Flesch-Kincaid scoring with circular progress indicators
- **Keyword Extraction** — Frequency-based keyword and topic extraction with visualization
- **History Management** — Persistent summary history with Supabase PostgreSQL
- **Multi-Format Export** — Download as TXT, PDF, copy to clipboard, or export full analysis report
- **Responsive Dashboard** — Beautiful sidebar navigation with 7 functional tabs
- **Serverless Backend** — Supabase Edge Functions for instant summarization
- **Flask Backend** — Optional Python Flask server with transformer model support

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS 3.4 |
| Icons | Lucide React |
| Charts | Chart.js |
| PDF Export | jsPDF |
| Database | Supabase PostgreSQL |
| Serverless | Supabase Edge Functions (Deno) |
| Backend | Python Flask + Transformers |
| NLP | Extractive summarization, Flesch-Kincaid, keyword frequency |

---

## Project Structure

```
Summora-AI/
├── src/                          # Frontend React app
│   ├── components/
│   │   ├── Dashboard.tsx         # Welcome dashboard with stats
│   │   ├── Summarizer.tsx        # AI summarization workspace
│   │   ├── Insights.tsx          # Readability & compression analysis
│   │   ├── Keywords.tsx          # Keyword extraction & visualization
│   │   ├── History.tsx           # Summary history management
│   │   ├── ExportCenter.tsx      # Multi-format export
│   │   └── AboutProject.tsx      # Project info page
│   ├── lib/
│   │   ├── supabase.ts           # Supabase client
│   │   └── summarizer.ts         # API service layer
│   ├── App.tsx                   # Main app with sidebar navigation
│   ├── index.css                 # Global styles & animations
│   └── main.tsx                  # Entry point
│
├── backend/                      # Python Flask backend (optional)
│   ├── app.py                    # Flask application
│   ├── requirements.txt          # Python dependencies
│   ├── utils/
│   │   ├── summarizer.py         # Extractive summarization engine
│   │   ├── keyword_extractor.py  # Keyword extraction module
│   │   ├── insights.py           # Readability & metrics
│   │   └── history_manager.py   # JSON-based history
│   ├── exports/                  # Generated export files
│   └── data/
│       └── history.json          # Local history storage
│
├── supabase/
│   └── functions/
│       └── summarize/
│           └── index.ts          # Edge function (serverless API)
│
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.10+ (for Flask backend, optional)

### Frontend Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/summora-ai.git
cd summora-ai

# Install dependencies
npm install

# Start development server
npm run dev
```

### Flask Backend Setup (Optional)

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start Flask server
python app.py
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

---

## API Endpoints

### Edge Function (Serverless)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/functions/v1/summarize` | Summarize text + extract keywords + insights |

### Flask Backend (Optional)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/summarize` | Summarize text |
| POST | `/api/keywords` | Extract keywords |
| POST | `/api/insights` | Compute text insights |
| GET | `/api/history` | Get summary history |
| DELETE | `/api/history/<id>` | Delete history item |
| GET | `/api/health` | Health check |

---

## Deployment

### Vercel (Frontend)

```bash
npm run build
# Deploy the dist/ folder to Vercel
```

### Render (Flask Backend)

```bash
# Set build command: pip install -r backend/requirements.txt
# Set start command: cd backend && gunicorn app:app
```

### Railway (Full Stack)

```bash
# Connect GitHub repo and auto-deploy
```

---

## Future Scope

- [ ] Abstractive summarization with BART/T5 transformer models
- [ ] Document upload support (PDF, DOCX parsing)
- [ ] Multi-language summarization
- [ ] Chrome extension for in-page summarization
- [ ] User authentication with personal dashboards
- [ ] Real-time collaborative workspace

---

## License

This project is licensed under the MIT License.

---

<div align="center">

**Built with care by PRITAKANSHU ADAK **

</div>
