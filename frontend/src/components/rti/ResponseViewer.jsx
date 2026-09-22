import React, { useState } from 'react';
import { FileCheck, Download, AlertCircle, ShieldAlert, ArrowUpRight } from 'lucide-react';
import { AppealGuidanceModal } from './AppealGuidanceModal';
import './ResponseViewer.css';

export const ResponseViewer = ({ application }) => {
  const [showAppealModal, setShowAppealModal] = useState(false);

  if (!application || !application.response) return null;

  const { response, appealInfo } = application;

  return (
    <div className="response-card">
      <div className="response-header">
        <div className="response-title-group">
          <FileCheck size={22} className="response-icon" />
          <div>
            <h3 className="response-heading">Official CPIO Response</h3>
            <span className="response-meta">
              Responded by <strong>{response.cpioName}</strong> on {response.responseDate ? new Date(response.responseDate).toLocaleDateString() : ''}
            </span>
          </div>
        </div>
        <span className="badge badge-high">Completed & Responded</span>
      </div>

      <div className="response-body">
        <div className="response-section">
          <span className="field-label">Official Summary & Response</span>
          <p className="response-summary-text">{response.summary}</p>
        </div>

        {(response.officerRemarks || response.remarks) && (
          <div className="response-section">
            <span className="field-label">Officer Remarks</span>
            <p className="response-remarks-text">{response.officerRemarks || response.remarks}</p>
          </div>
        )}

        {response.attachmentUrl && (
          <div className="response-attachment-box">
            <div className="attachment-info">
              <Download size={18} className="dl-icon" />
              <div>
                <strong>Certified Response Document</strong>
                <span className="file-size">PDF Document (Stamped & Digitally Signed)</span>
              </div>
            </div>
            <a 
              href={response.attachmentUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-secondary btn-sm"
            >
              Download PDF <ArrowUpRight size={14} />
            </a>
          </div>
        )}

        {/* Appeal Guidance Trigger */}
        {appealInfo && (
          <div className="appeal-callout">
            <div className="appeal-callout-text">
              <ShieldAlert size={18} className="appeal-icon" />
              <div>
                <strong>Unsatisfied with this response or received incomplete documents?</strong>
                <p>Under Section 19(1) of the RTI Act 2005, you may file a First Appeal within 30 days.</p>
              </div>
            </div>
            <button 
              className="btn btn-outline btn-sm" 
              onClick={() => setShowAppealModal(true)}
            >
              View First Appeal Guidance
            </button>
          </div>
        )}
      </div>

      {showAppealModal && (
        <AppealGuidanceModal 
          application={application} 
          onClose={() => setShowAppealModal(false)} 
        />
      )}
    </div>
  );
};
