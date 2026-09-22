import { db, isFirebaseConfigured } from '../firebase/firebase';
import { doc, getDoc, setDoc, collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { getStoredApplications, saveStoredApplications } from './mockDb';
import { request } from './api';

// Generate collision-safe RTI application ID
const generateCollisionSafeId = () => {
  const timeHex = Date.now().toString(36).toUpperCase().slice(-4);
  const randomStr = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `RTI-2026-${timeHex}${randomStr}`;
};

export const rtiService = {
  /**
   * Submit a new RTI application to Firestore rti_applications collection.
   */
  submitRti: async (rtiData) => {
    const applicationId = generateCollisionSafeId();
    const now = new Date().toISOString();

    const isHighConfidence = rtiData.aiRecommendation?.confidenceScore >= 0.80;
    const status = isHighConfidence ? 'Submitted' : 'Pending Review';

    const newApp = {
      applicationId,
      citizenUid: rtiData.citizenUid,
      applicantName: rtiData.applicantName || 'Citizen Applicant',
      subject: rtiData.subject,
      description: rtiData.description,
      language: rtiData.language || 'English',
      
      aiRecommendation: rtiData.aiRecommendation || null,
      aiConfidence: rtiData.aiRecommendation?.confidenceScore || 0,
      alternativeDepartments: rtiData.aiRecommendation?.alternativeDepartments || [],
      aiReasoning: rtiData.aiRecommendation?.reasoning || '',
      humanReviewRequired: !isHighConfidence,

      assignedDepartment: isHighConfidence ? rtiData.aiRecommendation?.recommendedDepartmentId : null,
      assignedClerk: null,

      status: status,

      timeline: [
        { step: 'Submitted', timestamp: now, note: `RTI application ${applicationId} submitted.` },
        { 
          step: 'AI Analysis', 
          timestamp: now, 
          note: isHighConfidence 
            ? `AI classified: ${rtiData.aiRecommendation?.recommendedDepartmentName} (${Math.round(rtiData.aiRecommendation?.confidenceScore * 100)}% Confidence).` 
            : `AI detected ambiguity (${Math.round((rtiData.aiRecommendation?.confidenceScore || 0) * 100)}% Confidence). Flagged for Human Review.` 
        },
        {
          step: 'Clerk Review',
          timestamp: now,
          note: isHighConfidence ? 'Queued for Clerk Routing verification.' : 'Requires manual Clerk department selection.'
        }
      ],

      response: null,
      appealInfo: null,
      createdAt: now,
      updatedAt: now
    };

    // 1. Write to Firestore if configured
    if (isFirebaseConfigured && db) {
      try {
        const appRef = doc(db, 'rti_applications', applicationId);
        await setDoc(appRef, newApp);
        console.log(`⚡ [Firestore] RTI document ${applicationId} created successfully.`);
      } catch (err) {
        console.warn('Firestore write failed, saving to local store:', err.message);
      }
    }

    // 2. Also attempt FastAPI backend API sync if available
    try {
      await request('/api/rti', {
        method: 'POST',
        body: JSON.stringify(newApp)
      });
    } catch (e) {
      // Ignore backend API offline warning
    }

    // 3. Update local store cache
    const apps = getStoredApplications();
    apps.unshift(newApp);
    saveStoredApplications(apps);

    return newApp;
  },

  /**
   * Get applications for a specific citizen from Firestore.
   */
  getCitizenApplications: async (citizenUid) => {
    if (isFirebaseConfigured && db && citizenUid) {
      try {
        const appsRef = collection(db, 'rti_applications');
        const q = query(
          appsRef, 
          where('citizenUid', '==', citizenUid)
        );
        const querySnapshot = await getDocs(q);
        const results = [];
        querySnapshot.forEach((docSnap) => {
          results.push(docSnap.data());
        });
        // Sort in memory by createdAt descending
        results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        console.log(`⚡ [Firestore] Fetched ${results.length} RTI applications for citizen ${citizenUid}.`);
        return results;
      } catch (err) {
        console.warn('Firestore query failed, using local store fallback:', err.message);
      }
    }

    const apps = getStoredApplications();
    return apps.filter(app => app.citizenUid === citizenUid);
  },

  /**
   * Get single application details by ID from Firestore rti_applications/{applicationId}.
   */
  getApplicationById: async (applicationId) => {
    if (isFirebaseConfigured && db && applicationId) {
      try {
        const docRef = doc(db, 'rti_applications', applicationId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return docSnap.data();
        }
      } catch (err) {
        console.warn('Firestore document fetch failed:', err.message);
      }
    }

    const apps = getStoredApplications();
    const match = apps.find(app => app.applicationId === applicationId);
    if (!match) throw new Error(`RTI Application ${applicationId} not found.`);
    return match;
  }
};
