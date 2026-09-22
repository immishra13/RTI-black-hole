import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { authService } from '../../services/authService';
import { ClerkReviewModal } from './ClerkReviewModal';
import { 
  UserCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Building2, 
  Search, 
  Send,
  Eye,
  CheckSquare,
  ShieldCheck,
  ShieldAlert
} from 'lucide-react';
import './ClerkDashboard.css';

export const ClerkDashboard = () => {
  const { user } = useAuth();
  const { applications, refreshData } = useRti();

  const [activeTab, setActiveTab] = useState('Pending'); // 'Pending' | 'Routed' | 'All'
  const [selectedApp, setSelectedApp] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [provisioning, setProvisioning] = useState(false);

  // Applications needing review: status == 'Submitted' or status == 'Pending Review' or humanReviewRequired == true
  const pendingApps = applications.filter(a => a.status === 'Pending Review' || a.status === 'Submitted' || a.humanReviewRequired);
  const routedApps = applications.filter(a => a.status === 'Routed' || a.status === 'In Progress' || a.status === 'Responded');
  
  const totalCount = applications.length;
  const ambiguousCount = applications.filter(a => a.humanReviewRequired || (a.aiRecommendation?.confidenceScore < 0.80)).length;

  const displayList = (activeTab === 'Pending' ? pendingApps : activeTab === 'Routed' ? routedApps : applications)
    .filter(app => 
      app.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
      app.applicationId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      app.applicantName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const handleProvisionClerk = async () => {
    if (!user || !user.uid) return;
    setProvisioning(true);
    try {
      await authService.provisionRole(user.uid, 'clerk', 'CENTRAL-ROUTING-CELL');
      await refreshData();
      alert(`Success! User ${user.name} (${user.uid}) is now provisioned with role 'clerk' in Firestore.`);
    } catch (e) {
      alert('Failed to provision role: ' + e.message);
    } finally {
      setProvisioning(false);
    }
  };

  return (
    <div className="clerk-dashboard-page">
      <div className="container">
        {/* Header */}
        <div className="page-header flex-between">
          <div>
            <h1 className="heading-lg">Routing Officer & Clerk Dashboard</h1>
            <p className="subheading">Human-in-the-Loop review portal for verifying AI department classification and resolving application ambiguity.</p>
          </div>
          <div className="clerk-header-actions">
            <span className="officer-badge-pill">
              <UserCheck size={16} /> Officer: {user?.name || 'Clerk Officer'}
            </span>
            {user?.role !== 'clerk' && user?.role !== 'admin' && (
              <button 
                className="btn btn-outline btn-sm"
                onClick={handleProvisionClerk}
                disabled={provisioning}
                title="Provision your Firebase UID with role 'clerk' in Firestore for testing"
              >
                <ShieldCheck size={14} /> Provision Role: Clerk
              </button>
            )}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-amber"><AlertTriangle size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Needs Human Review</span>
              <span className="stat-number">{ambiguousCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-blue"><Clock size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Pending Verification</span>
              <span className="stat-number">{pendingApps.length}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-green"><CheckCircle2 size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Successfully Routed</span>
              <span className="stat-number">{routedApps.length}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-sky"><Building2 size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Total Systems Volume</span>
              <span className="stat-number">{totalCount}</span>
            </div>
          </div>
        </div>

        {/* Filters & Queue Table */}
        <div className="queue-container card">
          <div className="queue-toolbar">
            <div className="tab-buttons">
              <button 
                className={`tab-btn ${activeTab === 'Pending' ? 'active' : ''}`}
                onClick={() => setActiveTab('Pending')}
              >
                Pending Review Queue ({pendingApps.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'Routed' ? 'active' : ''}`}
                onClick={() => setActiveTab('Routed')}
              >
                Routed Applications ({routedApps.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'All' ? 'active' : ''}`}
                onClick={() => setActiveTab('All')}
              >
                All Applications ({totalCount})
              </button>
            </div>

            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input 
                type="text" 
                className="form-input"
                placeholder="Search queue by RTI ID, applicant, or subject..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="rti-data-table">
              <thead>
                <tr>
                  <th>RTI Application ID</th>
                  <th>Subject & Query Snippet</th>
                  <th>AI Recommendation</th>
                  <th>Confidence</th>
                  <th>Review Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {displayList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center padding-lg">
                      No applications found in this queue.
                    </td>
                  </tr>
                ) : (
                  displayList.map(app => {
                    const aiData = app.aiRecommendation;
                    const conf = aiData ? Math.round(aiData.confidenceScore * 100) : 0;
                    const isAmbiguous = app.humanReviewRequired || conf < 80;

                    return (
                      <tr key={app.applicationId} className={isAmbiguous ? 'row-highlight-amber' : ''}>
                        <td>
                          <span className="app-id-pill">{app.applicationId}</span>
                        </td>
                        <td>
                          <div className="clerk-subject-cell">
                            <strong>{app.subject}</strong>
                            <span className="cell-subtext">{app.applicantName} • {new Date(app.createdAt).toLocaleDateString()}</span>
                          </div>
                        </td>
                        <td>
                          <span className="dept-cell-text font-bold">
                            {aiData?.recommendedDepartmentName || app.assignedDepartment || 'Unassigned'}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${conf >= 80 ? 'badge-high' : 'badge-warning'}`}>
                            {conf}% {conf >= 80 ? 'High' : 'Low'}
                          </span>
                        </td>
                        <td>
                          {isAmbiguous ? (
                            <span className="badge badge-warning flex-align-inline">
                              <AlertTriangle size={12} /> HUMAN REVIEW REQUIRED
                            </span>
                          ) : (
                            <span className="badge badge-info">{app.status}</span>
                          )}
                        </td>
                        <td>
                          <button 
                            className="btn btn-primary btn-sm"
                            onClick={() => setSelectedApp(app)}
                          >
                            <CheckSquare size={14} /> Review & Route
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Review & Routing Modal */}
      {selectedApp && (
        <ClerkReviewModal 
          application={selectedApp} 
          onClose={() => setSelectedApp(null)} 
        />
      )}
    </div>
  );
};
