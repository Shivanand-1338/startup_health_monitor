
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global data (manual control)
current_metrics = {
    "users": 1000,
    "revenue": 5000,
    "errors": 12
}

alerts_log = []


@app.get("/")
def home():
    return {"message": "Startup Monitor Running 🚀"}


# Get metrics (NO RANDOM NOW)
@app.get("/metrics")
def get_metrics():
    return current_metrics


# Manually update metrics (for demo control)
@app.post("/update")
def update_metrics(data: dict):
    global current_metrics
    current_metrics = data
    return {"message": "Updated successfully", "data": current_metrics}


# Analyze
@app.post("/analyze")
def analyze(data: dict):
    alerts = []
    suggestions = []
    risk = "LOW"

    if data["users"] < 500:
        alerts.append("🚨 User drop detected")
        suggestions.append("Increase marketing campaigns")
        risk = "MEDIUM"

    if data["errors"] > 100:
        alerts.append("🔥 High server errors")
        suggestions.append("Check backend system")
        risk = "HIGH"

    if data["revenue"] < 3000:
        alerts.append("⚠️ Revenue drop")
        suggestions.append("Improve pricing or offers")

    if alerts:
        alerts_log.append({
            "alerts": alerts,
            "time": datetime.now().strftime("%H:%M:%S")
        })

    return {
        "alerts": alerts,
        "risk": risk,
        "suggestions": suggestions
    }


# Get alerts
@app.get("/alerts")
def get_alerts():
    return {"alerts": alerts_log[-5:]}  # only last 5
