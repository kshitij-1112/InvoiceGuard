from functools import lru_cache
from pathlib import Path

from pydantic import AnyHttpUrl, Field
from pydantic_settings import BaseSettings, SettingsConfigDict

BACKEND_DIRECTORY = Path(__file__).resolve().parents[2]
PROJECT_ROOT = BACKEND_DIRECTORY.parent
ENV_FILE = PROJECT_ROOT / ".env"


class Settings(BaseSettings):
    """Application settings loaded from environment variables or the root .env."""

    model_config = SettingsConfigDict(
        env_file=ENV_FILE,
        env_file_encoding="utf-8",
        extra="ignore",
    )

    app_name: str = "InvoiceGuard"
    app_env: str = "development"
    app_debug: bool = True

    api_v1_prefix: str = "/api/v1"

    backend_host: str = "127.0.0.1"
    backend_port: int = 8000
    frontend_url: AnyHttpUrl = "http://localhost:5173"

    database_url: str = "sqlite:///./invoiceguard.db"

    session_secret: str = Field(
        default="development-only-change-me",
        min_length=16,
    )
    csrf_secret: str = Field(
        default="development-only-change-me-too",
        min_length=16,
    )
    session_cookie_name: str = "invoiceguard_session"
    session_cookie_secure: bool = False
    session_max_age_seconds: int = 28800

    upload_directory: str = "../uploads"
    max_upload_size_mb: int = 10
    allowed_upload_content_types: str = "application/pdf"

    n8n_webhook_base_url: str = "http://localhost:5678/webhook"
    n8n_webhook_secret: str = "development-only-webhook-secret"

    smtp_host: str = "localhost"
    smtp_port: int = 1025
    smtp_username: str = ""
    smtp_password: str = ""
    smtp_use_tls: bool = False
    email_from: str = "no-reply@invoiceguard.local"


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings."""

    return Settings()
