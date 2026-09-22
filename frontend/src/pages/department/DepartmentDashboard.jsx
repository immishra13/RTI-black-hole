import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { authService } from '../../services/authService';
import { CpioResponseModal } from './CpioResponseModal';
import { 
  Building2, 
  Clock, 
  CheckCircle2, 
  Send, 
  FileCheck, 
  Search, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import './DepartmentDashboard.css';

export const DepartmentDashboard = () => {
  const { user } = useAuth();
  const { applications, updateDeptStatus, refreshData } = useRti();

  const [activeTab, setActiveTab] = useState('All');
  const [selectedAppForResponse, setSelectedAppForResponse] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [provisioning, setProvisioning] = useState(false);

  // Department ID strictly determined by user's authenticated Firestore profile
  const currentDeptId = user?.departmentId || 'DEP-REV';

  const deptApps = applications.filter(a => a.assignedDepartment === currentDeptId);

  const receivedCount = deptApps.filter(a => a.status === 'Routed').length;
  const inProgressCount = deptApps.filter(a => a.status === 'In Progress' || a.status === 'Department Processing').length;
  const pendingResponseCount = deptApps.filter(a => a.status === 'Routed' || a.status === 'In Progress' || a.status === 'Department Processing').length;
  const respondedCount = deptApps.filter(a => a.status === 'Responded').length;

  const displayList = deptApps.filter(app => {
    const matches = app.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                    app.applicationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    app.applicantName?.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'Received') return matches && app.status === 'Routed';
    if (activeTab === 'In Progress') return matches && (app.status === 'In Progress' || app.status === 'Department Processing');
    if (activeTab === 'Responded') return matches && app.status === 'Responded';
    return matches;
  });

  const handleStartProcessing = async (appId) => {
    await updateDeptStatus(appId, 'In Progress', 'Application taken up for processing by assigned department CPIO.');
  };

  const handleProvisionDepartmentRole = async () => {
    if (!user || !user.uid) return;
    setProvisioning(true);
    try {
      await authService.provisionRole(user.uid, 'department', 'DEP-REV');
      await refreshData();
      alert(`Success! User ${user.name} (${user.uid}) is now provisioned with role 'department' and departmentId 'DEP-REV' in Firestore.`);
    } catch (e) {
      alert('Failed to provision department role: ' + e.message);
    } finally {
      setProvisioning(false);
    }
  };

  return (
    <div className="dept-dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="page-header flex-between">
          <div>
            <h1 className="heading-lg">Department CPIO Processing Portal</h1>
            <p className="subheading">Manage routed RTI applications, investigate records, and publish official certified responses.</p>
          </div>
          <div className="cpio-header-actions">
            <span className="cpio-badge-pill">
              <Building2 size={16} /> Department: {currentDeptId}
            </span>
            {user?.role !== 'department' && user?.role !== 'admin' && (
              <button 
                className="btn btn-outline btn-sm"
                onClick={handleProvisionDepartmentRole}
                disabled={provisioning}
                title="Provision your Firebase UID with role 'department' in Firestore for testing"
              >
                <ShieldCheck size={14} /> Provision Role: Department
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Firestore Metrics Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-blue"><Clock size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Received Queue</span>
              <span className="stat-number">{receivedCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-sky"><Send size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">In Progress</span>
              <span className="stat-number">{inProgressCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-amber"><Clock size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Response Pending</span>
              <span className="stat-number">{pendingResponseCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-green"><CheckCircle2 size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Responded</span>
              <span className="stat-number">{respondedCount}</span>
            </div>
          </div>
        </div>

        {/* Applications Queue Table */}
        <div className="queue-container card">
          <div className="queue-toolbar">
            <div className="tab-buttons">
              {['All', 'Received', 'In Progress', 'Responded'].map(tab => (
                <button 
                  key={tab} 
                  className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab} Applications
                </button>
              ))}
            </div>

            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input 
                type="text" 
                className="form-input" 
                placeholder="Search department queue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="rti-data-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Subject & Citizen Query</th>
                  <th>Applicant</th>
                  <th>Filed Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {displayList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center padding-lg">
                      No applications assigned to department <strong>{currentDeptId}</strong> under this status.
                    </td>
                  </tr>
                ) : (
                  displayList.map(app => (
                    <tr key={app.applicationId}>
                      <td>
                        <span className="app-id-pill">{app.applicationId}</span>
                      </td>
                      <td>
                        <div className="dept-subject-cell">
                          <strong>{app.subject}</strong>
                          <span className="cell-subtext">Lang: {app.language} • AI Confidence: {Math.round((app.aiRecommendation?.confidenceScore || 0)*100)}%</span>
                        </div>
                      </td>
                      <td>
                        <span className="dept-cell-text">{app.applicantName}</span>
                      </td>
                      <td>
                        <span className="table-date">{new Date(app.createdAt).toLocaleDateString()}</span>
                      </td>
                      <td>
                        <span className={`badge ${
                          app.status === 'Responded' ? 'badge-high' :
                          app.status === 'In Progress' ? 'badge-info' :
                          'badge-neutral'
                        }`}>
                          {app.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons-cell">
                          {app.status === 'Routed' && (
                            <button 
                              className="btn btn-outline btn-sm"
                              onClick={() => handleStartProcessing(app.applicationId)}
                            >
                              Mark In Progress
                            </button>
                          )}

                          {app.status !== 'Responded' ? (
                            <button 
                              className="btn btn-primary btn-sm"
                              onClick={() => setSelectedAppForResponse(app)}
                            >
                              <FileCheck size={14} /> Process & Respond
                            </button>
                          ) : (
                            <span className="text-green font-bold flex-align-inline">
                              <CheckCircle2 size={14} /> Responded
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* CPIO Response Submission Modal */}
      {selectedAppForResponse && (
        <CpioResponseModal 
          application={selectedAppForResponse} 
          onClose={() => setSelectedAppForResponse(null)} 
        />
      )}
    </div>
  );
};
