from pydantic_settings import BaseSettings
from pydantic import field_validator
import os


class Settings(BaseSettings):
    database_url: str = "sqlite:///./dhanmitr.db"
    secret_key: str = "dev-secret-key-replace-in-production"
    allowed_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]
    debug: bool = True

    @field_validator("allowed_origins", mode="before")
    @classmethod
    def parse_origins(cls, v):
        if isinstance(v, str):
            return [o.strip() for o in v.split(",")]
        return v

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8"}


settings = Settings()
