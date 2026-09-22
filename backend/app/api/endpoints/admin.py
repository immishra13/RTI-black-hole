from fastapi import APIRouter
from app.services.rti_store import RTIStore, DEPARTMENTS_DB, USERS_DB

router = APIRouter()

@router.get("/analytics")
def get_system_analytics():
    """
    Get system transparency analytics & Human-in-the-Loop metrics.
    """
    apps = RTIStore.get_applications()
    total = len(apps)
    pending_review = len([a for a in apps if a.get("status") == "Pending Review" or a.get("humanReviewRequired")])
    high_conf = len([a for a in apps if not a.get("humanReviewRequired")])
    routed = len([a for a in apps if a.get("status") in ["Routed", "In Progress", "Responded"]])
    responded = len([a for a in apps if a.get("status") == "Responded"])

    human_rate = int((pending_review / total) * 100) if total > 0 else 0
    ai_acc = int((high_conf / total) * 100) if total > 0 else 0

    dept_counts = {}
    for app in apps:
        d_id = app.get("assignedDepartment") or "UNASSIGNED"
        dept_counts[d_id] = dept_counts.get(d_id, 0) + 1

    return {
        "totalApplications": total,
        "pendingReview": pending_review,
        "highConfidenceCount": high_conf,
        "routedCount": routed,
        "respondedCount": responded,
        "humanInterventionRate": human_rate,
        "aiAccuracyEstimate": ai_acc,
        "totalUsers": len(USERS_DB),
        "totalDepartments": len(DEPARTMENTS_DB),
        "deptDistribution": dept_counts
    }

@router.get("/users")
def get_users_list():
    return USERS_DB

@router.get("/departments")
def get_departments_list():
    return DEPARTMENTS_DB
