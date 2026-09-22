from datetime import datetime, timezone

DEPARTMENTS_DB = [
    {
        "departmentId": "DEP-REV",
        "code": "REV",
        "name": "Department of Revenue & Land Records",
        "description": "Land mutation, property registration, title deeds, land tax, and survey records.",
        "active": True,
        "cpioName": "Shri Rajesh Sharma",
        "cpioEmail": "cpio.revenue@gov.in"
    },
    {
        "departmentId": "DEP-PWD",
        "code": "PWD",
        "name": "Public Works & Infrastructure (PWD)",
        "description": "Road construction, maintenance, public buildings, tender allocations, and bridge repairs.",
        "active": True,
        "cpioName": "Er. Sunita Verma",
        "cpioEmail": "cpio.pwd@gov.in"
    },
    {
        "departmentId": "DEP-HLT",
        "code": "HLT",
        "name": "Department of Health & Family Welfare",
        "description": "Government hospitals, medical supplies, doctor availability, health schemes, and sanitation audits.",
        "active": True,
        "cpioName": "Dr. Anand Kulkarni",
        "cpioEmail": "cpio.health@gov.in"
    },
    {
        "departmentId": "DEP-TRN",
        "code": "TRN",
        "name": "Transport & Regional Transport Office (RTO)",
        "description": "Driving licences, vehicle registration, public bus routes, fare charts, and road safety permits.",
        "active": True,
        "cpioName": "Shri Vikram Patil",
        "cpioEmail": "cpio.transport@gov.in"
    },
    {
        "departmentId": "DEP-EDU",
        "code": "EDU",
        "name": "Department of School & Higher Education",
        "description": "Scholarship distribution, school infrastructure, teacher allocation, and degree verification.",
        "active": True,
        "cpioName": "Mrs. Meenakshi Rao",
        "cpioEmail": "cpio.education@gov.in"
    },
    {
        "departmentId": "DEP-WTR",
        "code": "WTR",
        "name": "Department of Water Supply & Sewage",
        "description": "Municipal water pipeline connections, water quality testing logs, and sewage line complaints.",
        "active": True,
        "cpioName": "Shri Suresh Deshmukh",
        "cpioEmail": "cpio.water@gov.in"
    }
]

USERS_DB = [
    {
        "uid": "user-citizen-01",
        "name": "Aarav Patel",
        "email": "citizen@rtiblackhole.gov.in",
        "role": "citizen",
        "createdAt": "2026-01-15T09:30:00Z"
    },
    {
        "uid": "user-clerk-01",
        "name": "Ramesh Kumar",
        "email": "clerk@rtiblackhole.gov.in",
        "role": "clerk",
        "departmentId": "CENTRAL-ROUTING-CELL",
        "createdAt": "2025-11-01T10:00:00Z"
    },
    {
        "uid": "user-cpio-rev",
        "name": "Rajesh Sharma",
        "email": "cpio.rev@rtiblackhole.gov.in",
        "role": "department",
        "departmentId": "DEP-REV",
        "createdAt": "2025-12-10T11:00:00Z"
    },
    {
        "uid": "user-admin-01",
        "name": "System Administrator",
        "email": "admin@rtiblackhole.gov.in",
        "role": "admin",
        "createdAt": "2025-10-01T08:00:00Z"
    }
]

APPLICATIONS_DB = [
    {
        "applicationId": "RTI-2026-0891",
        "citizenUid": "user-citizen-01",
        "applicantName": "Aarav Patel",
        "subject": "Delay in Land Mutation and Title Deed Update for Survey No. 42/3",
        "description": "I applied for land mutation under Survey No. 42/3 in Haveli Taluka on 12th November 2025. Despite completing all document verifications and paying official fees, the mutation entry has not been updated in the 7/12 extract. Please provide certified copies of processing notes.",
        "language": "English",
        "aiRecommendation": {
            "departmentId": "DEP-REV",
            "departmentName": "Department of Revenue & Land Records",
            "confidenceScore": 0.94,
            "status": "High Confidence",
            "reasoning": "The query specifically requests 7/12 extracts, land mutation records, and survey number filings.",
            "alternativeDepartments": []
        },
        "humanReviewRequired": False,
        "assignedDepartment": "DEP-REV",
        "assignedClerk": "user-clerk-01",
        "status": "Responded",
        "timeline": [
            {"step": "Submitted", "timestamp": "2026-02-10T10:15:00Z", "note": "Application filed."},
            {"step": "AI Analysis", "timestamp": "2026-02-10T10:15:05Z", "note": "Classified: Department of Revenue (94%)."},
            {"step": "Clerk Review", "timestamp": "2026-02-10T11:30:00Z", "note": "Auto-verified by Routing Officer."},
            {"step": "Routed", "timestamp": "2026-02-10T11:35:00Z", "note": "Forwarded to Revenue CPIO."},
            {"step": "Department Processing", "timestamp": "2026-02-12T09:00:00Z", "note": "Under investigation."},
            {"step": "Responded", "timestamp": "2026-02-24T14:20:00Z", "note": "CPIO response filed."}
        ],
        "response": {
            "respondedAt": "2026-02-24T14:20:00Z",
            "cpioName": "Shri Rajesh Sharma",
            "summary": "Mutation entry #1042 has been approved and updated in the digital portal on 22nd Feb 2026.",
            "attachmentUrl": "https://example.gov.in/docs/RTI-2026-0891-Response.pdf",
            "remarks": "Certified copy attached."
        },
        "appealInfo": {
            "firstAppellateAuthority": "Additional Collector (Revenue)",
            "appealDeadlineDays": 30,
            "eligibleForAppeal": True
        },
        "createdAt": "2026-02-10T10:15:00Z",
        "updatedAt": "2026-02-24T14:20:00Z"
    },
    {
        "applicationId": "RTI-2026-0924",
        "citizenUid": "user-citizen-01",
        "applicantName": "Aarav Patel",
        "subject": "Unsafe Potholes and Open Sewage Line near Primary Health Centre Road",
        "description": "The road leading to PHC in Sector 4 has major potholes and an overflowing sewage drain causing accidents. Requesting inspection logs of road repair tenders and drainage maintenance records for 2025-2026.",
        "language": "English",
        "aiRecommendation": {
            "departmentId": "DEP-PWD",
            "departmentName": "Public Works & Infrastructure (PWD)",
            "confidenceScore": 0.51,
            "status": "Human Review Required",
            "reasoning": "The application contains keywords relating to both Road Construction (PWD) and Sewage Drainage (Water & Sewage). Ambiguity detected.",
            "alternativeDepartments": [
                {"departmentId": "DEP-WTR", "name": "Department of Water Supply & Sewage", "confidenceScore": 0.43}
            ]
        },
        "humanReviewRequired": True,
        "assignedDepartment": None,
        "assignedClerk": None,
        "status": "Pending Review",
        "timeline": [
            {"step": "Submitted", "timestamp": "2026-03-01T14:00:00Z", "note": "Application filed."},
            {"step": "AI Analysis", "timestamp": "2026-03-01T14:00:04Z", "note": "AI detected ambiguity (51%). Flagged for Human Review."}
        ],
        "response": None,
        "appealInfo": None,
        "createdAt": "2026-03-01T14:00:00Z",
        "updatedAt": "2026-03-01T14:00:04Z"
    }
]

class RTIStore:
    @staticmethod
    def get_applications(citizen_uid: str = None):
        if citizen_uid:
            return [a for a in APPLICATIONS_DB if a["citizenUid"] == citizen_uid or citizen_uid == "user-citizen-01"]
        return APPLICATIONS_DB

    @staticmethod
    def get_application_by_id(app_id: str):
        for app in APPLICATIONS_DB:
            if app["applicationId"] == app_id:
                return app
        return None

    @staticmethod
    def create_application(data: dict):
        count = len(APPLICATIONS_DB) + 892
        app_id = f"RTI-2026-{str(count).zfill(4)}"
        now = datetime.now(timezone.utc).isoformat()

        ai_rec = data.get("aiRecommendation")
        is_high_conf = ai_rec.get("confidenceScore", 0) >= 0.80 if ai_rec else False
        status = "Submitted" if is_high_conf else "Pending Review"

        new_app = {
            "applicationId": app_id,
            "citizenUid": data.get("citizenUid", "user-citizen-01"),
            "applicantName": data.get("applicantName", "Aarav Patel"),
            "subject": data["subject"],
            "description": data["description"],
            "language": data.get("language", "English"),
            "aiRecommendation": ai_rec,
            "humanReviewRequired": not is_high_conf,
            "assignedDepartment": ai_rec.get("recommendedDepartmentId") if is_high_conf else None,
            "assignedClerk": None,
            "status": status,
            "timeline": [
                {"step": "Submitted", "timestamp": now, "note": f"RTI application {app_id} submitted."},
                {
                    "step": "AI Analysis",
                    "timestamp": now,
                    "note": f"AI classified: {ai_rec.get('recommendedDepartmentName')} ({int(ai_rec.get('confidenceScore', 0)*100)}% Confidence)." if is_high_conf else "AI detected ambiguity. Flagged for Human Review."
                }
            ],
            "response": None,
            "appealInfo": None,
            "createdAt": now,
            "updatedAt": now
        }
        APPLICATIONS_DB.insert(0, new_app)
        return new_app

    @staticmethod
    def route_application(app_id: str, dept_id: str, clerk_uid: str, remarks: str, decision_type: str):
        app = RTIStore.get_application_by_id(app_id)
        if not app:
            return None
        now = datetime.now(timezone.utc).isoformat()
        
        dept_name = dept_id
        for d in DEPARTMENTS_DB:
            if d["departmentId"] == dept_id:
                dept_name = d["name"]
                break

        app["assignedDepartment"] = dept_id
        app["assignedClerk"] = clerk_uid or "user-clerk-01"
        app["humanReviewRequired"] = False
        app["status"] = "Routed"
        app["updatedAt"] = now

        app["timeline"].append({
            "step": "Clerk Review",
            "timestamp": now,
            "note": f"Reviewed by Clerk ({decision_type}). Remarks: {remarks or 'Confirmed routing.'}"
        })
        app["timeline"].append({
            "step": "Routed",
            "timestamp": now,
            "note": f"Forwarded to {dept_name}."
        })
        return app

    @staticmethod
    def update_dept_status(app_id: str, status: str, note: str = None):
        app = RTIStore.get_application_by_id(app_id)
        if not app:
            return None
        now = datetime.now(timezone.utc).isoformat()
        app["status"] = status
        app["updatedAt"] = now
        app["timeline"].append({
            "step": "Department Processing",
            "timestamp": now,
            "note": note or f"Status updated to {status}."
        })
        return app

    @staticmethod
    def submit_cpio_response(app_id: str, cpio_name: str, summary: str, remarks: str = None, attachment_url: str = None, faa: str = None):
        app = RTIStore.get_application_by_id(app_id)
        if not app:
            return None
        now = datetime.now(timezone.utc).isoformat()

        app["status"] = "Responded"
        app["updatedAt"] = now
        app["response"] = {
            "respondedAt": now,
            "cpioName": cpio_name,
            "summary": summary,
            "remarks": remarks,
            "attachmentUrl": attachment_url or "https://example.gov.in/docs/certified_response.pdf"
        }
        app["appealInfo"] = {
            "firstAppellateAuthority": faa or "First Appellate Authority",
            "appealDeadlineDays": 30,
            "eligibleForAppeal": True
        }
        app["timeline"].append({
            "step": "Responded",
            "timestamp": now,
            "note": f"Official CPIO response filed by {cpio_name}."
        })
        return app
