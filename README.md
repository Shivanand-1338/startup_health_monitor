# 🚀 Startup Health Monitor

A real-time startup monitoring system that tracks key business metrics, analyzes risks, and sends alerts via a Telegram bot using n8n workflows.

---

## 📌 Features

* 📊 Track core startup metrics:

  * Users
  * Revenue
  * Errors
* ⚡ Real-time analysis of system health
* 🚨 Automated alert detection
* 🤖 Telegram notifications via n8n workflow
* 🌐 FastAPI backend + React (Vite) frontend
* 🔄 Manual metric updates for demo/testing

---

## 🏗️ Tech Stack

### Backend

* FastAPI (Python)
* Uvicorn
* CORS Middleware

### Frontend

* React
* Vite
* Axios (for API calls)

### Automation

* n8n (workflow automation)
* Telegram Bot API

---

## 📂 Project Structure

```
startup-health-monitor/
│
├── backend/
│   ├── main.py          # FastAPI application
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx      # Main UI
│   │   ├── components/  # UI components
│   │   └── api.js       # API calls
│   ├── index.html
│   └── package.json
│
├── n8n-workflow/
│   └── workflow.json    # Telegram alert workflow
│
└── README.md
```

---

## ⚙️ Backend Setup (FastAPI)

### 1. Navigate to backend

```bash
cd backend
```

### 2. Create virtual environment

```bash
python -m venv venv
source venv/bin/activate   # Linux/Mac
venv\Scripts\activate      # Windows
```

### 3. Install dependencies

```bash
pip install fastapi uvicorn
```

### 4. Run server

```bash
uvicorn main:app --reload
```

### 5. API runs at:

```
http://127.0.0.1:8000
```

---

## 🔌 API Endpoints

| Method | Endpoint   | Description             |
| ------ | ---------- | ----------------------- |
| GET    | `/`        | Health check            |
| GET    | `/metrics` | Get current metrics     |
| POST   | `/update`  | Update metrics manually |
| POST   | `/analyze` | Analyze metrics         |
| GET    | `/alerts`  | Get last 5 alerts       |

---

## 💻 Frontend Setup (React + Vite)

### 1. Navigate to frontend

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run app

```bash
npm run dev
```

### 4. Open in browser

```
http://localhost:5173
```

---

## 🔄 n8n Workflow Setup (Telegram Alerts)

### 1. Install n8n

```bash
npm install -g n8n
```

### 2. Start n8n

```bash
n8n
```

### 3. Import Workflow

* Open n8n UI
* Import `workflow.json`

### 4. Configure Telegram Bot

* Create bot using BotFather
* Add bot token in n8n
* Set chat ID

### 5. Workflow Logic

* Trigger: HTTP request / webhook
* Call `/analyze` API
* If alerts exist → send Telegram message

---

## 🧠 How It Works

1. Metrics are updated manually or via UI
2. `/analyze` endpoint evaluates:

   * Low users → marketing suggestion
   * High errors → system warning
   * Low revenue → business alert
3. Alerts stored in memory
4. n8n detects alerts
5. Telegram bot sends notification

---

## 📊 Example Request

### Update Metrics

```json
POST /update
{
  "users": 300,
  "revenue": 2000,
  "errors": 150
}
```

### Analyze Response

```json
{
  "alerts": [
    "🚨 User drop detected",
    "🔥 High server errors",
    "⚠️ Revenue drop"
  ],
  "risk": "HIGH",
  "suggestions": [
    "Increase marketing campaigns",
    "Check backend system",
    "Improve pricing or offers"
  ]
}
```

---

## ⚠️ Notes

* Data is stored in memory (not persistent)
* Suitable for demo / MVP
* Can be extended with:

  * Database (PostgreSQL / MongoDB)
  * Authentication
  * Real-time dashboards (WebSockets)

---

## 🚀 Future Improvements

* 📈 Charts & analytics dashboard
* 🔔 Multi-channel alerts (Email, Slack)
* 🧠 AI-based predictions
* ☁️ Deployment (Docker + Cloud)

-
