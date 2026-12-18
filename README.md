# BETCESI Website

Official website for **Beyond Tomorrow Child Education Support Initiative (BETCESI)** — Mukono, Uganda.

A simple static site (HTML/CSS/JS) with a small Python (Flask) backend for handling contact and donation-interest form submissions.

## What's included

- `index.html`, `about.html`, `programs.html`, `donate.html`, `contact.html` — site pages
- `styles.css`, `scripts.js` — styling and client-side behavior
- `images/` — logo and assets
- `backend/app.py` — Flask backend that serves the site and accepts form submissions
- `data/messages.json` — stored form submissions (created at runtime, not committed)

## Run locally

### 1. Install Python dependencies

```bash
python -m venv .venv
# Windows:
.venv\Scripts\activate
# macOS/Linux:
# source .venv/bin/activate

pip install -r requirements.txt
```

### 2. Start the server

```bash
python backend/app.py
```

Then open http://localhost:5000 in your browser.

The backend serves the static site and exposes:
- `POST /api/contact` — accepts `{ name, message, email?, phone? }`
- `POST /api/donate-interest` — accepts `{ name, contact, pledge? }`
- `GET /api/health` — health check

Form submissions are saved to `data/messages.json`.

> Note: Opening the HTML files directly (without the backend) still works — the contact/donation forms will fall back to opening WhatsApp.

## Contact

- WhatsApp / Phone: +256 703 333 191
- Email: beyondtomorrow906@gmail.com
- Location: Mukono, Uganda
