from fastapi import APIRouter, HTTPException
from app.schemas.rti_schemas import AIAnalysisRequest, AIAnalysisResponse
from app.services.ai_engine import AINlpEngineService

router = APIRouter()

@router.post("/analyze-rti", response_model=AIAnalysisResponse)
def analyze_rti_endpoint(request: AIAnalysisRequest):
    """
    AI NLP Department Classification & Ambiguity Detection Endpoint.
    Analyzes application subject & description and returns recommended department & confidence score.
    """
    try:
        result = AINlpEngineService.analyze_rti(
            subject=request.subject,
            description=request.description,
            language=request.language or "English"
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
