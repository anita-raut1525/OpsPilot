from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == "Welcome to OpsPilot"


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "Healthy"


def test_dashboard():
    response = client.get("/api/dashboard")

    assert response.status_code == 200
    assert response.json()["application"] == "OpsPilot"
