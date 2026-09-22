from fastapi import APIRouter, HTTPException, Query
from typing import Optional, List
from app.schemas.rti_schemas import RTICreateRequest
from app.services.rti_store import RTIStore

router = APIRouter()

@router.post("")
def create_rti_application(payload: RTICreateRequest):
    """
    Submit a new RTI Application.
    """
    created = RTIStore.create_application(payload.model_dump())
    return created

@router.get("")
def get_rti_applications(citizen_uid: Optional[str] = Query(None)):
    """
    Get RTI applications list.
    """
    return RTIStore.get_applications(citizen_uid=citizen_uid)

@router.get("/{application_id}")
def get_single_rti(application_id: str):
    """
    Get single RTI application details by ID.
    """
    app = RTIStore.get_application_by_id(application_id)
    if not app:
        raise HTTPException(status_code=404, detail=f"Application {application_id} not found.")
    return app
