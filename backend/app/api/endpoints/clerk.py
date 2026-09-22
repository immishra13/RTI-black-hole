from fastapi import APIRouter, HTTPException
from app.schemas.rti_schemas import ClerkRouteRequest
from app.services.rti_store import RTIStore

router = APIRouter()

@router.get("/applications")
def get_clerk_applications():
    """
    Get all applications in the Clerk review queue.
    """
    return RTIStore.get_applications()

@router.patch("/applications/{application_id}/route")
def route_rti_application(application_id: str, payload: ClerkRouteRequest):
    """
    Clerk routes application to department with remarks.
    """
    updated = RTIStore.route_application(
        app_id=application_id,
        dept_id=payload.departmentId,
        clerk_uid=payload.clerkUid,
        remarks=payload.remarks,
        decision_type=payload.decisionType
    )
    if not updated:
        raise HTTPException(status_code=404, detail=f"Application {application_id} not found.")
    return updated
