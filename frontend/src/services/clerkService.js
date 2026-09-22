import { db, isFirebaseConfigured } from '../firebase/firebase';
import { doc, getDoc, updateDoc, collection, getDocs, query, orderBy } from 'firebase/firestore';
import { getStoredApplications, saveStoredApplications, getStoredDepartments } from './mockDb';
import { request } from './api';

export const clerkService = {
  /**
   * Get applications for Clerk routing queue from Firestore rti_applications.
   */
  getClerkApplications: async () => {
    if (isFirebaseConfigured && db) {
      try {
        const appsRef = collection(db, 'rti_applications');
        const querySnapshot = await getDocs(appsRef);
        const results = [];
        querySnapshot.forEach((docSnap) => {
          results.push(docSnap.data());
        });
        results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        console.log(`⚡ [Firestore Clerk] Fetched ${results.length} applications for clerk review queue.`);
        return results;
      } catch (err) {
        console.warn('Firestore clerk query failed, falling back to local store:', err.message);
      }
    }

    try {
      return await request('/api/clerk/applications');
    } catch (e) {
      return getStoredApplications();
    }
  },

  /**
   * Route an RTI application in Firestore rti_applications/{applicationId}.
   * Preserves original aiRecommendation while updating assignedDepartment, assignedClerk, status, and timeline.
   */
  routeApplication: async ({ applicationId, departmentId, clerkUid, remarks, decisionType = 'Approve & Route' }) => {
    const depts = getStoredDepartments();
    const targetDept = depts.find(d => d.departmentId === departmentId) || { name: departmentId };
    const now = new Date().toISOString();

    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'rti_applications', applicationId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const appData = docSnap.data();
          const updatedTimeline = [...(appData.timeline || [])];
          
          updatedTimeline.push({
            step: 'Routed',
            timestamp: now,
            note: `Application reviewed by Routing Officer (${decisionType}). Forwarded to ${targetDept.name}. ${remarks ? 'Remarks: ' + remarks : ''}`
          });

          const updates = {
            assignedDepartment: departmentId,
            assignedClerk: clerkUid || 'user-clerk-01',
            humanReviewRequired: false,
            status: 'Routed',
            timeline: updatedTimeline,
            updatedAt: now
          };

          // Firestore updateDoc preserving original aiRecommendation
          await updateDoc(docRef, updates);
          console.log(`⚡ [Firestore Clerk] Application ${applicationId} routed to ${targetDept.name}.`);

          // Update local store cache
          const apps = getStoredApplications();
          const idx = apps.findIndex(a => a.applicationId === applicationId);
          if (idx !== -1) {
            apps[idx] = { ...apps[idx], ...updates };
            saveStoredApplications(apps);
          }

          return { ...appData, ...updates };
        }
      } catch (err) {
        console.warn('Firestore update failed for routing:', err.message);
      }
    }

    // Local Store & API Fallback
    try {
      await request(`/api/clerk/applications/${applicationId}/route`, {
        method: 'PATCH',
        body: JSON.stringify({ departmentId, clerkUid, remarks, decisionType })
      });
    } catch (e) {
      // Local store fallback
    }

    const apps = getStoredApplications();
    const appIndex = apps.findIndex(a => a.applicationId === applicationId);

    if (appIndex !== -1) {
      const currentApp = apps[appIndex];
      currentApp.assignedDepartment = departmentId;
      currentApp.assignedClerk = clerkUid || 'user-clerk-01';
      currentApp.humanReviewRequired = false;
      currentApp.status = 'Routed';
      currentApp.updatedAt = now;

      currentApp.timeline.push({
        step: 'Routed',
        timestamp: now,
        note: `Reviewed by Clerk (${decisionType}). Forwarded to ${targetDept.name}. ${remarks ? 'Remarks: ' + remarks : ''}`
      });

      apps[appIndex] = currentApp;
      saveStoredApplications(apps);
      return currentApp;
    }

    throw new Error(`RTI Application ${applicationId} not found.`);
  }
};
