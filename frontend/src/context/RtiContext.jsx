import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import { rtiService } from '../services/rtiService';
import { clerkService } from '../services/clerkService';
import { departmentService } from '../services/departmentService';
import { getStoredApplications, getStoredDepartments } from '../services/mockDb';

const RtiContext = createContext(null);

export const RtiProvider = ({ children }) => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  const refreshData = useCallback(async () => {
    setLoading(true);
    try {
      const depts = getStoredDepartments();
      setDepartments(depts);

      if (user && user.uid) {
        if (user.role === 'citizen') {
          // Fetch real Firestore applications for this authenticated citizen
          const userApps = await rtiService.getCitizenApplications(user.uid);
          setApplications(userApps);
        } else if (user.role === 'clerk') {
          // Fetch real Firestore applications for Clerk routing queue
          const clerkApps = await clerkService.getClerkApplications();
          setApplications(clerkApps);
        } else if (user.role === 'department') {
          // Fetch real Firestore applications assigned to user's departmentId
          const deptApps = await departmentService.getDepartmentApplications(user.departmentId || 'DEP-REV');
          setApplications(deptApps);
        } else {
          // Admin views all applications
          const allApps = await clerkService.getClerkApplications();
          setApplications(allApps);
        }
      } else {
        setApplications([]);
      }
    } catch (err) {
      console.error('Failed to load RTI data:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    refreshData();
  }, [refreshData]);

  const submitRti = async (rtiData) => {
    const payload = {
      ...rtiData,
      citizenUid: user?.uid || rtiData.citizenUid,
      applicantName: user?.name || rtiData.applicantName
    };
    const created = await rtiService.submitRti(payload);
    await refreshData();
    return created;
  };

  const routeRti = async (routingData) => {
    const payload = {
      ...routingData,
      clerkUid: user?.uid || routingData.clerkUid || 'user-clerk-01'
    };
    const updated = await clerkService.routeApplication(payload);
    await refreshData();
    return updated;
  };

  const updateDeptStatus = async (appId, newStatus, note) => {
    const updated = await departmentService.updateStatus(appId, newStatus, note);
    await refreshData();
    return updated;
  };

  const addInternalNote = async (appId, noteText) => {
    const updated = await departmentService.addInternalNote(appId, user?.uid, noteText);
    return updated;
  };

  const getDepartmentNotes = async (appId) => {
    return await departmentService.getDepartmentNotes(appId);
  };

  const submitCpioResponse = async (appId, responseData) => {
    const updated = await departmentService.submitResponse(appId, responseData);
    await refreshData();
    return updated;
  };

  return (
    <RtiContext.Provider value={{
      applications,
      departments,
      loading,
      refreshData,
      submitRti,
      routeRti,
      updateDeptStatus,
      addInternalNote,
      getDepartmentNotes,
      submitCpioResponse
    }}>
      {children}
    </RtiContext.Provider>
  );
};

export const useRti = () => {
  const context = useContext(RtiContext);
  if (!context) throw new Error('useRti must be used within an RtiProvider');
  return context;
};
