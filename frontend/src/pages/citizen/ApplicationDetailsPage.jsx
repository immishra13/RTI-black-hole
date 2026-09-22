import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { rtiService } from '../../services/rtiService';
import { StatusTimeline } from '../../components/rti/StatusTimeline';
import { AIAnalysisCard } from '../../components/rti/AIAnalysisCard';
import { ResponseViewer } from '../../components/rti/ResponseViewer';
import { 
  ArrowLeft, 
  FileText, 
  Calendar, 
  Globe2, 
  User, 
  Building2, 
  ShieldCheck, 
  ShieldAlert,
  Loader2 
} from 'lucide-react';
import './ApplicationDetailsPage.css';

export const ApplicationDetailsPage = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const { applications } = useRti();

  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplication = async () => {
      setLoading(true);
      // First check in-memory context applications list
      let found = applications.find(a => a.applicationId === id);
      if (!found) {
        try {
          // Query Firestore directly
          found = await rtiService.getApplicationById(id);
        } catch (e) {
          found = null;
        }
      }
      setApplication(found);
      setLoading(false);
    };

    fetchApplication();
  }, [id, applications]);

  if (loading) {
    return (
      <div className="container padding-y text-center">
        <Loader2 size={32} className="spin text-blue" />
        <p className="margin-top">Fetching RTI Application details from Firestore...</p>
      </div>
    );
  }

  if (!application) {
    return (
      <div className="container padding-y">
        <div className="card text-center padding-lg">
          <h2>Application Not Found</h2>
          <p>No RTI application found with ID <strong>{id}</strong>.</p>
          <Link to="/citizen/my-applications" className="btn btn-primary margin-top">
            Return to My Applications
          </Link>
        </div>
      </div>
    );
  }

  // Security Check: Citizen must NOT be able to view another citizen's RTI via URL tampering
  const isAuthorized = (
    user?.role === 'admin' || 
    user?.role === 'clerk' || 
    user?.role === 'department' ||
    application.citizenUid === user?.uid
  );

  if (!isAuthorized) {
    return (
      <div className="container padding-y">
        <div className="card text-center padding-lg error-unauthorized">
          <ShieldAlert size={48} className="icon-alert-danger" />
          <h2>403 — Not Authorized</h2>
          <p>You do not have permission to view RTI application <strong>{id}</strong>.</p>
          <span className="auth-reason">This application belongs to another citizen. Access is restricted under Firestore Security Policy.</span>
          <div className="margin-top">
            <Link to="/citizen/my-applications" className="btn btn-primary">
              Return to My Applications
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app-details-page">
      <div className="container">
        {/* Navigation back link */}
        <div className="back-bar">
          <Link to="/citizen/my-applications" className="back-link">
            <ArrowLeft size={16} /> Back to My Applications
          </Link>
        </div>

        {/* Top Header Card */}
        <div className="details-header-card card">
          <div className="header-top-row">
            <div>
              <span className="app-id-large">{application.applicationId}</span>
              <h1 className="details-subject">{application.subject}</h1>
            </div>
            <span className={`badge ${
              application.status === 'Responded' ? 'badge-high' :
              application.status === 'Pending Review' ? 'badge-warning' :
              'badge-info'
            }`}>
              {application.status}
            </span>
          </div>

          <div className="header-meta-grid">
            <div className="meta-box">
              <User size={15} className="icon-meta" />
              <span>Applicant: <strong>{application.applicantName}</strong></span>
            </div>

            <div className="meta-box">
              <Calendar size={15} className="icon-meta" />
              <span>Filed On: <strong>{new Date(application.createdAt).toLocaleDateString()}</strong></span>
            </div>

            <div className="meta-box">
              <Globe2 size={15} className="icon-meta" />
              <span>Language: <strong>{application.language}</strong></span>
            </div>

            <div className="meta-box">
              <Building2 size={15} className="icon-meta" />
              <span>Target Authority: <strong>{application.aiRecommendation?.recommendedDepartmentName || 'Under Review'}</strong></span>
            </div>
          </div>
        </div>

        {/* Live Status Timeline Progress Component */}
        <StatusTimeline 
          currentStatus={application.status} 
          timeline={application.timeline} 
        />

        {/* Official Response Section if Responded */}
        {application.status === 'Responded' && application.response && (
          <ResponseViewer application={application} />
        )}

        {/* Application Query Content & AI Audit Grid */}
        <div className="details-two-column">
          {/* Query Text */}
          <div className="card query-content-card">
            <h3 className="section-heading"><FileText size={18} /> Full Application Query</h3>
            <div className="query-text-box">
              <p>{application.description}</p>
            </div>
          </div>

          {/* AI NLP Audit Breakdown */}
          <div className="ai-audit-column">
            <AIAnalysisCard aiData={application.aiRecommendation} />
          </div>
        </div>
      </div>
    </div>
  );
};
