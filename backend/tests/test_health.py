from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root_health_check_returns_ok() -> None:
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "InvoiceGuard",
        "environment": "development",
    }


def test_versioned_health_check_returns_ok() -> None:
    response = client.get("/api/v1/health")

    assert response.status_code == 200
    assert response.json() == {
        "status": "ok",
        "service": "InvoiceGuard",
        "environment": "development",
    }


def test_openapi_schema_is_available() -> None:
    response = client.get("/api/v1/openapi.json")

    assert response.status_code == 200
    assert response.json()["info"]["title"] == "InvoiceGuard"
