import { INITIAL_DEPARTMENTS } from './mockDb';

const BACKEND_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Modern AI Service for RTI Department Classification and Ambiguity Detection.
 * Connects to FastAPI `/api/ai/analyze-rti` backend, with client-side NLP engine fallback.
 */
export const analyzeRtiApplication = async ({ subject, description, language = 'English' }) => {
  const combinedText = `${subject} ${description}`.toLowerCase();

  // 1. Attempt call to FastAPI backend
  try {
    const response = await fetch(`${BACKEND_URL}/api/ai/analyze-rti`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subject, description, language }),
    });

    if (response.ok) {
      const data = await response.json();
      console.log('🤖 [AI Service] FastAPI backend analysis result:', data);
      return data;
    }
  } catch (err) {
    console.info('ℹ️ [AI Service] FastAPI offline or unreachable. Using Client-Side NLP Classifier engine fallback.', err);
  }

  // 2. Client-side NLP Rule & Keyword Scoring Engine Fallback
  return clientSideNlpClassifier(subject, description, combinedText, language);
};

// Client-side NLP Engine implementation for full offline resilience
const clientSideNlpClassifier = (subject, description, combinedText, language) => {
  const departmentScores = INITIAL_DEPARTMENTS.map(dept => {
    let score = 0;

    if (dept.code === 'REV') {
      if (/land|mutation|7\/12|survey|title deed|property registration|collector|patwari|revenue|khasra/i.test(combinedText)) score += 50;
      if (/deed|ownership|plot|encumbrance/i.test(combinedText)) score += 20;
    }
    if (dept.code === 'PWD') {
      if (/road|pothole|bridge|highway|building|construction|tender|contractor|asphalt|pwd/i.test(combinedText)) score += 50;
      if (/repair|flyover|drainage|infrastructure/i.test(combinedText)) score += 25;
    }
    if (dept.code === 'HLT') {
      if (/hospital|doctor|phc|health|medicine|medical|sanitation|vaccine|patient|bed/i.test(combinedText)) score += 50;
      if (/pharmacy|ambulance|clinic/i.test(combinedText)) score += 20;
    }
    if (dept.code === 'TRN') {
      if (/bus|licence|license|rto|vehicle|fare|transport|traffic|route|permit|driver/i.test(combinedText)) score += 50;
      if (/depot|ticket|auto|challan/i.test(combinedText)) score += 20;
    }
    if (dept.code === 'EDU') {
      if (/school|college|education|scholarship|teacher|degree|university|student|syllabus/i.test(combinedText)) score += 50;
    }
    if (dept.code === 'WTR') {
      if (/water|pipeline|sewage|sewer|drain|water quality|tap connection|purification/i.test(combinedText)) score += 50;
      if (/overflow|drinking water|borewell/i.test(combinedText)) score += 25;
    }
    if (dept.code === 'HOM') {
      if (/police|fir|crime|security|station|constable|passport clearance|law/i.test(combinedText)) score += 50;
    }
    if (dept.code === 'ENV') {
      if (/tree|forest|pollution|environment|clearance|emission|noise|air quality/i.test(combinedText)) score += 50;
    }

    return { department: dept, score };
  });

  // Sort by score
  departmentScores.sort((a, b) => b.score - a.score);

  const topMatch = departmentScores[0];
  const secondMatch = departmentScores[1];

  let rawConfidence = 0.55; // default base confidence
  if (topMatch.score >= 50) rawConfidence = 0.94;
  else if (topMatch.score >= 25) rawConfidence = 0.78;
  
  // Ambiguity trigger: if top match and second match are very close
  if (secondMatch && secondMatch.score > 0 && Math.abs(topMatch.score - secondMatch.score) <= 10) {
    rawConfidence = 0.51; // force low confidence / human review flag
  }

  const confidenceScore = parseFloat(rawConfidence.toFixed(2));
  const humanReviewRequired = confidenceScore < 0.80;

  // Generate Reasoning Summary
  let reasoning = '';
  if (humanReviewRequired) {
    reasoning = `The RTI text references topics across multiple departments (${topMatch.department.name} and ${secondMatch.department.name}). Due to keyword ambiguity (Confidence: ${Math.round(confidenceScore * 100)}%), a Human Clerk must review and confirm the routing.`;
  } else {
    reasoning = `The application specifically references terminology and legal jurisdiction under ${topMatch.department.name} (Confidence: ${Math.round(confidenceScore * 100)}%).`;
  }

  return {
    detectedSubject: subject,
    language,
    recommendedDepartmentId: topMatch.department.departmentId,
    recommendedDepartmentName: topMatch.department.name,
    confidenceScore,
    status: humanReviewRequired ? 'Human Review Required' : 'High Confidence',
    humanReviewRequired,
    reasoning,
    alternativeDepartments: secondMatch && secondMatch.score > 0 ? [
      {
        departmentId: secondMatch.department.departmentId,
        name: secondMatch.department.name,
        confidenceScore: parseFloat((1 - confidenceScore).toFixed(2))
      }
    ] : []
  };
};
