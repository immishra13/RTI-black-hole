import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { 
  PlusCircle, 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight,
  Send,
  Building
} from 'lucide-react';
import './CitizenDashboard.css';

export const CitizenDashboard = () => {
  const { user } = useAuth();
  const { applications } = useRti();

  // Filter applications for current logged-in citizen
  const myApps = applications.filter(a => a.citizenUid === user?.uid || user?.uid === 'user-citizen-01');

  const pendingReviewCount = myApps.filter(a => a.status === 'Pending Review' || a.humanReviewRequired).length;
  const inProgressCount = myApps.filter(a => a.status === 'Routed' || a.status === 'In Progress').length;
  const respondedCount = myApps.filter(a => a.status === 'Responded').length;
  const totalCount = myApps.length;

  return (
    <div className="citizen-dashboard">
      <div className="container">
        {/* Welcome Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="heading-lg">Welcome back, {user?.name || 'Citizen'}</h1>
            <p className="subheading">Track your active Right to Information applications and official responses.</p>
          </div>
          <Link to="/citizen/file-rti" className="btn btn-primary btn-lg">
            <PlusCircle size={18} /> File New RTI
          </Link>
        </div>

        {/* Metric Cards Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-blue"><FileText size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Total Applications</span>
              <span className="stat-number">{totalCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-amber"><Clock size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Pending Review</span>
              <span className="stat-number">{pendingReviewCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-sky"><Send size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">In Department Progress</span>
              <span className="stat-number">{inProgressCount}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-green"><CheckCircle2 size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Responses Received</span>
              <span className="stat-number">{respondedCount}</span>
            </div>
          </div>
        </div>

        {/* Recent Applications List */}
        <div className="recent-apps-section">
          <div className="section-title-wrap">
            <h2 className="heading-md">Recent RTI Applications</h2>
            <Link to="/citizen/my-applications" className="view-all-link">
              View All Applications <ArrowRight size={14} />
            </Link>
          </div>

          {myApps.length === 0 ? (
            <div className="empty-state card text-center">
              <FileText size={40} className="empty-icon" />
              <h3>No RTI Applications Filed Yet</h3>
              <p>Start by submitting your first RTI application using our AI-assisted routing platform.</p>
              <Link to="/citizen/file-rti" className="btn btn-primary">File New RTI</Link>
            </div>
          ) : (
            <div className="apps-list-grid">
              {myApps.slice(0, 4).map((app) => (
                <div key={app.applicationId} className="app-summary-card card card-hover">
                  <div className="app-card-top">
                    <span className="app-id">{app.applicationId}</span>
                    <span className={`badge ${
                      app.status === 'Responded' ? 'badge-high' :
                      app.status === 'Pending Review' ? 'badge-warning' :
                      'badge-info'
                    }`}>
                      {app.status}
                    </span>
                  </div>

                  <h3 className="app-card-subject">{app.subject}</h3>

                  <div className="app-card-meta">
                    <div className="meta-item">
                      <Building size={14} />
                      <span>{app.aiRecommendation?.recommendedDepartmentName || 'Department Pending'}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={14} />
                      <span>{new Date(app.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="app-card-action">
                    <Link to={`/citizen/application/${app.applicationId}`} className="btn btn-outline btn-sm w-100">
                      View Application Details & Timeline <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
