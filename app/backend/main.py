from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="OpsPilot API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "Welcome to OpsPilot",
        "status": "Running"
    }

@app.get("/health")
def health_check():
    return {
        "status": "Healthy",
        "application": "OpsPilot"
    }

# ==========================================

@app.get("/api/dashboard")
def dashboard():
    return {
        "application": "OpsPilot",
        "environment": "Development",
        "status": "Running",
        "cpu_usage": "35%",
        "memory_usage": "60%",
        "deployment_status": "Successful",
        "monitoring": "Active"
    }

    