from pydantic import BaseModel, Field
from typing import List, Optional, Any

class AlternativeDept(BaseModel):
    departmentId: str
    name: str
    confidenceScore: float

class AIRecommendation(BaseModel):
    departmentId: str
    departmentName: str
    confidenceScore: float
    status: str
    reasoning: str
    alternativeDepartments: List[AlternativeDept] = []

class AIAnalysisRequest(BaseModel):
    subject: str
    description: str
    language: Optional[str] = "English"

class AIAnalysisResponse(BaseModel):
    detectedSubject: str
    language: str
    recommendedDepartmentId: str
    recommendedDepartmentName: str
    confidenceScore: float
    status: str
    humanReviewRequired: bool
    reasoning: str
    alternativeDepartments: List[AlternativeDept] = []

class RTICreateRequest(BaseModel):
    citizenUid: Optional[str] = "user-citizen-01"
    applicantName: Optional[str] = "Aarav Patel"
    subject: str
    description: str
    language: Optional[str] = "English"
    aiRecommendation: Optional[AIRecommendation] = None

class ClerkRouteRequest(BaseModel):
    departmentId: str
    clerkUid: Optional[str] = "user-clerk-01"
    remarks: Optional[str] = None
    decisionType: Optional[str] = "Approve & Route"

class DeptStatusRequest(BaseModel):
    status: str
    note: Optional[str] = None

class CpioResponseRequest(BaseModel):
    cpioName: str
    summary: str
    remarks: Optional[str] = None
    attachmentUrl: Optional[str] = None
    firstAppellateAuthority: Optional[str] = None
