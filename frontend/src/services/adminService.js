import { getStoredApplications, getStoredUsers, getStoredDepartments, saveStoredDepartments, saveStoredUsers } from './mockDb';
import { request } from './api';

export const adminService = {
  /**
   * Get system transparency analytics & AI human-in-the-loop metrics.
   */
  getAnalytics: async () => {
    try {
      return await request('/api/admin/analytics');
    } catch (e) {
      const apps = getStoredApplications();
      const depts = getStoredDepartments();
      const users = getStoredUsers();

      const total = apps.length;
      const pendingReview = apps.filter(a => a.status === 'Pending Review' || a.humanReviewRequired).length;
      const highConfidenceCount = apps.filter(a => !a.humanReviewRequired).length;
      const routedCount = apps.filter(a => a.status === 'Routed' || a.status === 'In Progress' || a.status === 'Responded').length;
      const respondedCount = apps.filter(a => a.status === 'Responded').length;

      const humanInterventionRate = total > 0 ? Math.round((pendingReview / total) * 100) : 0;
      const aiAccuracyEstimate = total > 0 ? Math.round((highConfidenceCount / total) * 100) : 0;

      // Department distribution
      const deptCounts = {};
      apps.forEach(app => {
        const dId = app.assignedDepartment || app.aiRecommendation?.recommendedDepartmentId || 'UNASSIGNED';
        deptCounts[dId] = (deptCounts[dId] || 0) + 1;
      });

      return {
        totalApplications: total,
        pendingReview,
        highConfidenceCount,
        routedCount,
        respondedCount,
        humanInterventionRate,
        aiAccuracyEstimate,
        totalUsers: users.length,
        totalDepartments: depts.length,
        deptDistribution: deptCounts
      };
    }
  },

  /**
   * Fetch user accounts directory.
   */
  getUsers: async () => {
    try {
      return await request('/api/admin/users');
    } catch (e) {
      return getStoredUsers();
    }
  },

  /**
   * Provision user role.
   */
  updateUserRole: async (uid, newRole, departmentId = null) => {
    const users = getStoredUsers();
    const idx = users.findIndex(u => u.uid === uid);
    if (idx !== -1) {
      users[idx].role = newRole;
      if (departmentId) users[idx].departmentId = departmentId;
      saveStoredUsers(users);
    }
    return users[idx];
  },

  /**
   * Fetch departments directory.
   */
  getDepartments: async () => {
    try {
      return await request('/api/admin/departments');
    } catch (e) {
      return getStoredDepartments();
    }
  },

  /**
   * Create or update department entry.
   */
  saveDepartment: async (deptData) => {
    const depts = getStoredDepartments();
    const existingIdx = depts.findIndex(d => d.departmentId === deptData.departmentId);

    if (existingIdx !== -1) {
      depts[existingIdx] = { ...depts[existingIdx], ...deptData };
    } else {
      const newDept = {
        departmentId: deptData.departmentId || `DEP-${deptData.code}`,
        ...deptData,
        active: true
      };
      depts.push(newDept);
    }

    saveStoredDepartments(depts);
    return depts;
  }
};
