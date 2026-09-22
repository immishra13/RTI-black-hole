"""
AI NLP Department Classification & Ambiguity Detection Service.

=============================================================================
TODO INTEGRATION POINT FOR REAL MULTILINGUAL NLP MODEL:
-----------------------------------------------------------------------------
1. Replace this service's predict_department() method with a call to:
   - HuggingFace Transformers (e.g. XLM-RoBERTa / IndicBERT fine-tuned on RTI datasets)
   - Or Gemini / OpenAI API with structured JSON output schema.
2. Maintain the return type contract (AIAnalysisResponse) so the frontend UI
   remains 100% compatible.
=============================================================================
"""

from app.schemas.rti_schemas import AIAnalysisResponse, AlternativeDept

DEPARTMENTS_CATALOG = [
    {
        "id": "DEP-REV",
        "name": "Department of Revenue & Land Records",
        "code": "REV",
        "keywords": ["land", "mutation", "7/12", "survey", "title deed", "property registration", "patwari", "revenue", "khasra"]
    },
    {
        "id": "DEP-PWD",
        "name": "Public Works & Infrastructure (PWD)",
        "code": "PWD",
        "keywords": ["road", "pothole", "bridge", "highway", "building", "construction", "tender", "contractor", "asphalt", "pwd"]
    },
    {
        "id": "DEP-HLT",
        "name": "Department of Health & Family Welfare",
        "code": "HLT",
        "keywords": ["hospital", "doctor", "phc", "health", "medicine", "medical", "sanitation", "vaccine", "patient"]
    },
    {
        "id": "DEP-TRN",
        "name": "Transport & Regional Transport Office (RTO)",
        "code": "TRN",
        "keywords": ["bus", "licence", "license", "rto", "vehicle", "fare", "transport", "traffic", "route", "permit"]
    },
    {
        "id": "DEP-EDU",
        "name": "Department of School & Higher Education",
        "code": "EDU",
        "keywords": ["school", "college", "education", "scholarship", "teacher", "degree", "university", "student"]
    },
    {
        "id": "DEP-WTR",
        "name": "Department of Water Supply & Sewage",
        "code": "WTR",
        "keywords": ["water", "pipeline", "sewage", "sewer", "drain", "water quality", "tap connection"]
    }
]

class AINlpEngineService:
    @staticmethod
    def analyze_rti(subject: str, description: str, language: str = "English") -> AIAnalysisResponse:
        combined_text = f"{subject} {description}".lower()

        scores = []
        for dept in DEPARTMENTS_CATALOG:
            score = 0
            for kw in dept["keywords"]:
                if kw in combined_text:
                    score += 40
            scores.append((dept, score))

        # Sort descending by keyword score
        scores.sort(key=lambda x: x[1], reverse=True)

        top_dept, top_score = scores[0]
        second_dept, second_score = scores[1] if len(scores) > 1 else (None, 0)

        # Base confidence calculation
        if top_score >= 40:
            confidence = 0.94
        elif top_score >= 20:
            confidence = 0.76
        else:
            confidence = 0.55

        # Check ambiguity condition (if top match and second match are within close distance)
        if second_dept and second_score > 0 and (top_score - second_score) <= 15:
            confidence = 0.51  # Ambiguity threshold triggered

        human_review_required = confidence < 0.80
        status_text = "Human Review Required" if human_review_required else "High Confidence"

        if human_review_required:
            reasoning = (
                f"The RTI application query contains overlapping subjects between {top_dept['name']} "
                f"and {second_dept['name']}. Due to keyword ambiguity (Confidence: {int(confidence*100)}%), "
                f"a Routing Officer must inspect before routing."
            )
        else:
            reasoning = (
                f"The text strongly aligns with statutory jurisdiction under {top_dept['name']} "
                f"(Confidence: {int(confidence*100)}%)."
            )

        alt_depts = []
        if second_dept and second_score > 0:
            alt_depts.append(
                AlternativeDept(
                    departmentId=second_dept["id"],
                    name=second_dept["name"],
                    confidenceScore=round(1.0 - confidence, 2)
                )
            )

        return AIAnalysisResponse(
            detectedSubject=subject,
            language=language,
            recommendedDepartmentId=top_dept["id"],
            recommendedDepartmentName=top_dept["name"],
            confidenceScore=confidence,
            status=status_text,
            humanReviewRequired=human_review_required,
            reasoning=reasoning,
            alternativeDepartments=alt_depts
        )
