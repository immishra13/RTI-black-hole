import { db, isFirebaseConfigured } from '../firebase/firebase';
import { doc, getDoc, updateDoc, collection, query, where, getDocs, addDoc } from 'firebase/firestore';
import { getStoredApplications, saveStoredApplications, getStoredDepartments } from './mockDb';
import { request } from './api';

export const departmentService = {
  /**
   * Get applications assigned to a specific department from Firestore rti_applications.
   */
  getDepartmentApplications: async (departmentId) => {
    if (isFirebaseConfigured && db && departmentId) {
      try {
        const appsRef = collection(db, 'rti_applications');
        const q = query(
          appsRef,
          where('assignedDepartment', '==', departmentId)
        );
        const querySnapshot = await getDocs(q);
        const results = [];
        querySnapshot.forEach((docSnap) => {
          results.push(docSnap.data());
        });
        results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        console.log(`⚡ [Firestore Department] Fetched ${results.length} applications assigned to ${departmentId}.`);
        return results;
      } catch (err) {
        console.warn('Firestore department query failed, using fallback:', err.message);
      }
    }

    try {
      return await request(`/api/department/applications?department_id=${departmentId}`);
    } catch (e) {
      const apps = getStoredApplications();
      if (!departmentId) return apps;
      return apps.filter(a => a.assignedDepartment === departmentId);
    }
  },

  /**
   * Update department status (e.g. Routed -> In Progress).
   */
  updateStatus: async (applicationId, newStatus, note) => {
    const now = new Date().toISOString();

    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'rti_applications', applicationId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const appData = docSnap.data();
          const updatedTimeline = [...(appData.timeline || [])];
          
          updatedTimeline.push({
            step: 'In Progress',
            timestamp: now,
            note: note || 'Application taken up for processing by the assigned department.'
          });

          const updates = {
            status: newStatus,
            timeline: updatedTimeline,
            updatedAt: now
          };

          await updateDoc(docRef, updates);
          console.log(`⚡ [Firestore Dept] Application ${applicationId} status updated to ${newStatus}.`);

          // Update local cache
          const apps = getStoredApplications();
          const idx = apps.findIndex(a => a.applicationId === applicationId);
          if (idx !== -1) {
            apps[idx] = { ...apps[idx], ...updates };
            saveStoredApplications(apps);
          }

          return { ...appData, ...updates };
        }
      } catch (err) {
        console.warn('Firestore status update failed:', err.message);
      }
    }

    // Local Store & API Fallback
    try {
      await request(`/api/department/applications/${applicationId}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status: newStatus, note })
      });
    } catch (e) {
      // Local fallback
    }

    const apps = getStoredApplications();
    const appIndex = apps.findIndex(a => a.applicationId === applicationId);
    if (appIndex !== -1) {
      const currentApp = apps[appIndex];
      currentApp.status = newStatus;
      currentApp.updatedAt = now;
      currentApp.timeline.push({
        step: 'In Progress',
        timestamp: now,
        note: note || 'Application taken up for processing by the assigned department.'
      });
      apps[appIndex] = currentApp;
      saveStoredApplications(apps);
      return currentApp;
    }

    throw new Error(`Application ${applicationId} not found.`);
  },

  /**
   * Get internal notes from the private departmentNotes subcollection.
   * Citizens NEVER have access to this subcollection (enforced by Firestore rules).
   */
  getDepartmentNotes: async (applicationId) => {
    if (isFirebaseConfigured && db && applicationId) {
      try {
        const notesRef = collection(db, 'rti_applications', applicationId, 'departmentNotes');
        const querySnapshot = await getDocs(notesRef);
        const notes = [];
        querySnapshot.forEach((docSnap) => {
          notes.push({ id: docSnap.id, ...docSnap.data() });
        });
        notes.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        return notes;
      } catch (err) {
        console.warn('Failed to fetch departmentNotes subcollection:', err.message);
      }
    }
    return [];
  },

  /**
   * Add internal processing note to the private departmentNotes subcollection.
   * Stored at: rti_applications/{applicationId}/departmentNotes/{noteId}
   * Citizens are denied read access via Firestore rules — React-level hiding is NOT relied upon.
   */
  addInternalNote: async (applicationId, officerUid, noteText) => {
    const now = new Date().toISOString();
    const newNote = {
      note: noteText,
      officerUid: officerUid || 'user-cpio-01',
      createdAt: now
    };

    if (isFirebaseConfigured && db) {
      try {
        const notesRef = collection(db, 'rti_applications', applicationId, 'departmentNotes');
        const docRef = await addDoc(notesRef, newNote);
        console.log(`⚡ [Firestore Dept] Internal note ${docRef.id} added to subcollection for ${applicationId}.`);
        // Return the current notes list from the subcollection
        return await departmentService.getDepartmentNotes(applicationId);
      } catch (err) {
        console.warn('Failed to add internal note to subcollection:', err.message);
      }
    }

    // Fallback: return the single new note in an array (no Firestore persistence)
    return [newNote];
  },

  /**
   * Submit CPIO official response in Firestore rti_applications/{applicationId}.
   */
  submitResponse: async (applicationId, { cpioName, summary, remarks, attachmentUrl, firstAppellateAuthority }) => {
    const now = new Date().toISOString();

    const responseObj = {
      summary,
      officerRemarks: remarks || '',
      responseDate: now,
      cpioName: cpioName || 'Central Public Information Officer',
      appellateAuthority: firstAppellateAuthority || 'First Appellate Authority',
      attachmentUrl: attachmentUrl || ''
    };

    const appealInfoObj = {
      firstAppellateAuthority: firstAppellateAuthority || 'First Appellate Authority',
      appealDeadlineDays: 30,
      eligibleForAppeal: true
    };

    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'rti_applications', applicationId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const appData = docSnap.data();
          const updatedTimeline = [...(appData.timeline || [])];

          updatedTimeline.push({
            step: 'Responded',
            timestamp: now,
            note: 'Official response submitted by the assigned department CPIO.'
          });

          const updates = {
            status: 'Responded',
            response: responseObj,
            appealInfo: appealInfoObj,
            timeline: updatedTimeline,
            updatedAt: now
          };

          await updateDoc(docRef, updates);
          console.log(`⚡ [Firestore Dept] Response published for ${applicationId}.`);

          // Local store sync
          const apps = getStoredApplications();
          const idx = apps.findIndex(a => a.applicationId === applicationId);
          if (idx !== -1) {
            apps[idx] = { ...apps[idx], ...updates };
            saveStoredApplications(apps);
          }

          return { ...appData, ...updates };
        }
      } catch (err) {
        console.warn('Firestore response submission failed:', err.message);
      }
    }

    // Local Store & API Fallback
    try {
      await request(`/api/department/applications/${applicationId}/response`, {
        method: 'POST',
        body: JSON.stringify({ cpioName, summary, remarks, attachmentUrl, firstAppellateAuthority })
      });
    } catch (e) {
      // Local fallback
    }

    const apps = getStoredApplications();
    const depts = getStoredDepartments();
    const appIndex = apps.findIndex(a => a.applicationId === applicationId);
    if (appIndex !== -1) {
      const currentApp = apps[appIndex];
      const deptInfo = depts.find(d => d.departmentId === currentApp.assignedDepartment) || { name: 'Department' };

      currentApp.status = 'Responded';
      currentApp.updatedAt = now;
      currentApp.response = responseObj;
      currentApp.appealInfo = appealInfoObj;

      currentApp.timeline.push({
        step: 'Responded',
        timestamp: now,
        note: `Official CPIO response filed by ${cpioName}.`
      });

      apps[appIndex] = currentApp;
      saveStoredApplications(apps);
      return currentApp;
    }

    throw new Error(`Application ${applicationId} not found.`);
  }
};
