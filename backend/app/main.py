from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings

# Import endpoint routers
from app.api.endpoints import ai, rti, clerk, department, admin

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="AI-Powered RTI Application Routing & Transparency Engine Backend API"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(ai.router, prefix="/api/ai", tags=["AI Engine"])
app.include_router(rti.router, prefix="/api/rti", tags=["RTI Applications"])
app.include_router(clerk.router, prefix="/api/clerk", tags=["Clerk Review & Routing"])
app.include_router(department.router, prefix="/api/department", tags=["Department CPIO"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin & Analytics"])

@app.get("/")
def root():
    return {
        "status": "online",
        "service": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "rti-black-hole-backend"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
