import os
from pydantic import BaseModel

class Settings(BaseModel):
    PROJECT_NAME: str = "RTI BLACK HOLE API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    BACKEND_CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173"
    ]

settings = Settings()
