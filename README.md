# RTI BLACK HOLE: AI-Powered RTI Routing & Transparency Platform

> **Hackathon-Grade CivTech Solution for India's Right to Information (RTI) Routing & Transparency Problem**

RTI Black Hole eliminates application delays caused by citizens unknowingly filing RTIs with the wrong government authority. The platform leverages AI/NLP to analyze query semantics, recommend the appropriate government department with a confidence score, and explicitly flag low-confidence/ambiguous queries for **Human-in-the-Loop** clerk review.

---

## 🚀 Key Features & Story Flow

- **Multilingual Input UI**: Native support across 8 Indian regional languages (English, Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, Gujarati).
- **AI NLP Classification Engine**: Instant semantic department prediction, confidence scoring, alternative department suggestions, and legal reasoning breakdown.
- **Human-in-the-Loop Safeguard**: Ambiguity threshold (<80% confidence) automatically flags RTIs for Routing Officer inspection.
- **Clerk & Routing Officer Portal**: Verify AI recommendations, override department selections, add administrative remarks, and dispatch files.
- **Department CPIO Portal**: Receive routed RTIs, update investigation status, upload certified response PDFs, and log officer remarks.
- **Citizen Status Tracking & First Appeal Guidance**: Real-time lifecycle timeline tracking and auto-generated statutory First Appeal memo drafts under Section 19(1) of the RTI Act 2005.
- **Admin System Transparency Dashboard**: Real-time metrics on human intervention rates, AI accuracy, query distribution, and user role provisioning.

---

## 📁 Repository Structure

```
d:\RTI-MUSA\
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/       # Navbar, Footer, RoleSwitcherToolbar
│   │   │   ├── rti/          # AIAnalysisCard, StatusTimeline, ResponseViewer, AppealGuidanceModal
│   │   │   └── routing/      # ProtectedRoute, RoleRoute
│   │   ├── context/          # AuthContext.jsx, RtiContext.jsx
│   │   ├── firebase/         # firebase.js (SDK config + mock fallback)
│   │   ├── hooks/            # useAuth, useRti
│   │   ├── pages/
│   │   │   ├── admin/        # AdminDashboard, UserManagementPage, DepartmentManagementPage
│   │   │   ├── citizen/      # CitizenDashboard, FileRtiPage, MyApplicationsPage, ApplicationDetailsPage
│   │   │   ├── clerk/        # ClerkDashboard, ClerkReviewModal
│   │   │   ├── department/   # DepartmentDashboard, CpioResponseModal
│   │   │   └── public/       # LandingPage, HowItWorksPage, LoginPage, RegisterPage
│   │   ├── routes/           # AppRoutes.jsx
│   │   ├── services/         # api.js, authService.js, rtiService.js, clerkService.js, departmentService.js, aiService.js, mockDb.js
│   │   ├── styles/           # theme.css, global.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   ├── index.html
│   └── vite.config.js
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── endpoints/   # ai.py, rti.py, clerk.py, department.py, admin.py
│   │   ├── core/             # config.py
│   │   ├── schemas/          # rti_schemas.py
│   │   ├── services/         # ai_engine.py, rti_store.py
│   │   └── main.py
│   ├── .env.example
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## ⚡ Quick Start & Running the Application

### 1. Frontend Setup & Launch

Open a terminal in the `frontend/` directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend web application will start at: `http://localhost:3000`

### 2. Backend Setup & Launch (Python FastAPI)

Open a second terminal in the `backend/` directory:

```bash
cd backend
python -m venv .venv

# On Windows:
.venv\Scripts\activate
# On Linux/macOS:
source .venv/bin/activate

pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

The FastAPI backend will start at: `http://localhost:8000`  
Interactive API Docs (Swagger): `http://localhost:8000/docs`

---

## 🔑 Environment Variables (.env)

### Frontend (`frontend/.env`)

Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_API_BASE_URL=http://localhost:8000
```

> **Note**: The application operates in full mock/local-storage mode out of the box until live Firebase credentials are populated in `frontend/.env`.

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:

```env
PORT=8000
HOST=0.0.0.0
ENV=development
FIREBASE_CREDENTIALS_FILE=
AI_MODEL_API_KEY=
```

---

## 🎭 Hackathon Role Switcher Demo Toolbar

At the top of the application screen, a **HACKATHON DEMO MODE** toolbar allows evaluators to instantly switch personas for seamless testing across all roles:

1. **Citizen View**: File RTIs, test real-time AI classification, track live progress, view CPIO responses & appeal memos.
2. **Clerk / Officer View**: Inspect the Human-in-the-Loop review queue, verify AI recommendations, and route applications.
3. **Department CPIO View**: Manage assigned applications, update status to "In Progress", and upload certified responses.
4. **Admin View**: Inspect system transparency metrics, human intervention rates, user directory, and department directory.

---

## 🤖 AI Service Integration Extension Point

The backend NLP service is located in `backend/app/services/ai_engine.py`.  
To replace the mock rule classifier with a custom trained model (e.g. HuggingFace XLM-RoBERTa, IndicBERT, or Gemini API), simply update the `analyze_rti` function in `ai_engine.py` while maintaining the `AIAnalysisResponse` schema contract.
