import React, { useState } from 'react';
import { X, ShieldAlert, FileText, Copy, Check, Download } from 'lucide-react';
import './AppealGuidanceModal.css';

export const AppealGuidanceModal = ({ application, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!application) return null;

  const deptName = application.aiRecommendation?.recommendedDepartmentName || 'Respective Government Department';
  const faaName = application.appealInfo?.firstAppellateAuthority || `First Appellate Authority (${deptName})`;

  const draftAppealText = `BEFORE THE FIRST APPELLATE AUTHORITY
[Under Section 19(1) of the Right to Information Act, 2005]

Date: ${new Date().toLocaleDateString()}

To,
The First Appellate Authority,
${deptName}

Ref: RTI Application No. ${application.applicationId}
Subject: FIRST APPEAL under Section 19(1) of RTI Act, 2005 against response / non-fulfillment by CPIO.

Respected Sir/Madam,

1. PARTICULARS OF THE APPELLANT:
   Name: ${application.applicantName || 'Citizen Appellant'}
   Application ID: ${application.applicationId}
   Date of Filing: ${new Date(application.createdAt).toLocaleDateString()}

2. PARTICULARS OF THE CPIO:
   Department: ${deptName}

3. GROUNDS FOR APPEAL:
   The applicant filed an RTI query regarding "${application.subject}".
   Grounds: The information/documents provided by the CPIO were incomplete/misleading/not certified as per statutory requirements.

4. PRAYER / RELIEF SOUGHT:
   The Appellant humbly prays that the First Appellate Authority direct the CPIO to furnish complete, un-redacted, certified copies of all requested documents without further delay.

Yours faithfully,
${application.applicantName || 'Citizen Appellant'}
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(draftAppealText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container appeal-modal">
        <div className="modal-header">
          <div className="modal-title-group">
            <ShieldAlert size={20} className="icon-appeal" />
            <h3>First Appeal Guidance & Legal Draft</h3>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="appeal-info-grid">
            <div className="info-box">
              <span className="field-label">Designated Authority</span>
              <strong>{faaName}</strong>
            </div>
            <div className="info-box">
              <span className="field-label">Filing Statutory Deadline</span>
              <strong>Within 30 Days of Response</strong>
            </div>
            <div className="info-box">
              <span className="field-label">Governing Provision</span>
              <strong>Section 19(1), RTI Act 2005</strong>
            </div>
          </div>

          <div className="appeal-steps-section">
            <h4>How to File Your First Appeal:</h4>
            <ol className="steps-list">
              <li>Copy or download the AI-generated First Appeal memo draft below.</li>
              <li>Attach certified copy of your original RTI ({application.applicationId}) and CPIO response.</li>
              <li>Submit online via the state RTI portal or send via Registered AD Post to the Appellate Authority address.</li>
            </ol>
          </div>

          <div className="draft-memo-box">
            <div className="draft-header">
              <span><FileText size={15} /> Auto-Generated First Appeal Draft</span>
              <button className="btn btn-secondary btn-sm" onClick={handleCopy}>
                {copied ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy Memo Draft</>}
              </button>
            </div>
            <textarea 
              className="draft-textarea" 
              readOnly 
              value={draftAppealText} 
              rows={12}
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={handleCopy}>
            {copied ? 'Draft Copied to Clipboard!' : 'Copy Appeal Draft'}
          </button>
        </div>
      </div>
    </div>
  );
};
