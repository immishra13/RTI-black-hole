import React, { useState } from 'react';
import { X, UserCheck, Cpu, AlertTriangle, CheckCircle, ArrowRight, Building2 } from 'lucide-react';
import { useRti } from '../../context/RtiContext';
import './ClerkReviewModal.css';

export const ClerkReviewModal = ({ application, onClose }) => {
  const { departments, routeRti } = useRti();

  const [selectedDeptId, setSelectedDeptId] = useState(
    application?.assignedDepartment || application?.aiRecommendation?.recommendedDepartmentId || ''
  );
  const [remarks, setRemarks] = useState('');
  const [decisionType, setDecisionType] = useState('Approve & Route');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!application) return null;

  const aiData = application.aiRecommendation;
  const isAmbiguous = application.humanReviewRequired || (aiData?.confidenceScore < 0.80);
  const isHighConfidence = !isAmbiguous && (aiData?.confidenceScore >= 0.80);

  const handleSubmitRouting = async (e) => {
    e.preventDefault();
    if (!selectedDeptId) {
      setError('Please select a target government department to route the application.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await routeRti({
        applicationId: application.applicationId,
        departmentId: selectedDeptId,
        remarks: remarks || `Routed to ${departments.find(d => d.departmentId === selectedDeptId)?.name || selectedDeptId}`,
        decisionType
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Routing failed. Please verify Firestore permissions.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container clerk-modal">
        <div className="modal-header">
          <div className="modal-title-group">
            <UserCheck size={20} className="icon-clerk" />
            <h3>Routing Review: {application.applicationId}</h3>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmitRouting} className="modal-body">
          {error && <div className="auth-alert error">{error}</div>}

          {/* Prominent Ambiguity Alert if Human Review Required */}
          {isAmbiguous && (
            <div className="ambiguity-banner-box">
              <AlertTriangle size={22} className="icon-amber" />
              <div>
                <strong className="ambiguity-title">HUMAN REVIEW REQUIRED</strong>
                <p>The AI model flagged keyword ambiguity or low confidence ({Math.round((aiData?.confidenceScore || 0) * 100)}%). Manual clerk inspection and routing confirmation are mandatory.</p>
              </div>
            </div>
          )}

          {/* Application details */}
          <div className="review-app-box">
            <div className="flex-between">
              <span className="field-label">Applicant: {application.applicantName}</span>
              <span className="field-label">Language: {application.language}</span>
            </div>
            <h4 className="app-subject-text">{application.subject}</h4>
            <p className="app-desc-snippet">{application.description}</p>
          </div>

          {/* AI Recommendation Summary */}
          {aiData && (
            <div className={`ai-review-summary-card ${isHighConfidence ? 'high' : 'ambiguous'}`}>
              <div className="ai-summary-header">
                <div className="flex-align">
                  <Cpu size={16} />
                  <strong>AI Audit Recommendation (Preserved)</strong>
                </div>
                <span className={`badge ${isHighConfidence ? 'badge-high' : 'badge-warning'}`}>
                  {Math.round(aiData.confidenceScore * 100)}% {isHighConfidence ? 'High Confidence' : 'Ambiguous'}
                </span>
              </div>
              <div className="recommended-dept-title">{aiData.recommendedDepartmentName}</div>
              <p className="ai-reasoning-snippet">{aiData.reasoning}</p>

              {aiData.alternativeDepartments && aiData.alternativeDepartments.length > 0 && (
                <div className="alt-depts-preview">
                  <span>Alternative Department Matches: </span>
                  <div className="alt-buttons-wrap">
                    {aiData.alternativeDepartments.map((alt, i) => (
                      <button 
                        key={i} 
                        type="button"
                        className={`alt-dept-chip ${selectedDeptId === alt.departmentId ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedDeptId(alt.departmentId);
                          setDecisionType('Override Department');
                        }}
                      >
                        {alt.name} ({Math.round(alt.confidenceScore * 100)}%)
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Human Routing Form */}
          <div className="routing-decision-form">
            <div className="form-group">
              <label className="form-label">Routing Decision Action</label>
              <select 
                className="form-select" 
                value={decisionType}
                onChange={(e) => setDecisionType(e.target.value)}
              >
                <option value="Approve & Route">Approve AI Recommendation & Route</option>
                <option value="Override Department">Override Department Selection</option>
                <option value="Request Secondary Review">Request Secondary Inspection</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Target Government Department (Final Routing) *</label>
              <select 
                className="form-select"
                value={selectedDeptId}
                onChange={(e) => setSelectedDeptId(e.target.value)}
                required
              >
                <option value="">-- Select Target Authority --</option>
                {departments.map(dept => (
                  <option key={dept.departmentId} value={dept.departmentId}>
                    {dept.name} ({dept.code})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Officer Routing Remarks / Justification</label>
              <textarea 
                className="form-textarea" 
                rows={3}
                placeholder="Enter administrative remarks for CPIO regarding file allocation..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Routing Application...' : 'Confirm & Route Application'} <ArrowRight size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
