from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from app.schemas.rti_schemas import DeptStatusRequest, CpioResponseRequest
from app.services.rti_store import RTIStore

router = APIRouter()

@router.get("/applications")
def get_department_applications(department_id: Optional[str] = Query(None)):
    """
    Get applications assigned to a department.
    """
    apps = RTIStore.get_applications()
    if not department_id:
        return apps
    return [
        a for a in apps 
        if a.get("assignedDepartment") == department_id or 
           a.get("status") in ["Routed", "In Progress", "Responded"]
    ]

@router.patch("/applications/{application_id}/status")
def update_department_status(application_id: str, payload: DeptStatusRequest):
    """
    Update department status (e.g. In Progress).
    """
    updated = RTIStore.update_dept_status(
        app_id=application_id,
        status=payload.status,
        note=payload.note
    )
    if not updated:
        raise HTTPException(status_code=404, detail=f"Application {application_id} not found.")
    return updated

@router.post("/applications/{application_id}/response")
def submit_cpio_response(application_id: str, payload: CpioResponseRequest):
    """
    Submit official CPIO response.
    """
    updated = RTIStore.submit_cpio_response(
        app_id=application_id,
        cpio_name=payload.cpioName,
        summary=payload.summary,
        remarks=payload.remarks,
        attachment_url=payload.attachmentUrl,
        faa=payload.firstAppellateAuthority
    )
    if not updated:
        raise HTTPException(status_code=404, detail=f"Application {application_id} not found.")
    return updated
