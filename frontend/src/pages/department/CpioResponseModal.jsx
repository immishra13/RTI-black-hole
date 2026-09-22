import React, { useState, useEffect } from 'react';
import { X, Building2, FileCheck, Upload, ArrowRight, Lock, Plus, MessageSquare } from 'lucide-react';
import { useRti } from '../../context/RtiContext';
import './CpioResponseModal.css';

export const CpioResponseModal = ({ application, onClose }) => {
  const { submitCpioResponse, addInternalNote, getDepartmentNotes } = useRti();

  const [activeTab, setActiveTab] = useState('response'); // 'response' | 'notes'
  const [cpioName, setCpioName] = useState('Shri Rajesh Sharma (CPIO)');
  const [summary, setSummary] = useState('');
  const [remarks, setRemarks] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState('https://example.gov.in/docs/certified_response.pdf');
  const [firstAppellateAuthority, setFirstAppellateAuthority] = useState('Additional Collector & First Appellate Authority');
  
  // Internal Note State
  const [newInternalNote, setNewInternalNote] = useState('');
  const [notesList, setNotesList] = useState([]);
  const [addingNote, setAddingNote] = useState(false);
  const [loadingNotes, setLoadingNotes] = useState(true);

  // Load notes from private subcollection on modal open
  useEffect(() => {
    let cancelled = false;
    const loadNotes = async () => {
      setLoadingNotes(true);
      try {
        const notes = await getDepartmentNotes(application.applicationId);
        if (!cancelled) setNotesList(notes);
      } catch (e) {
        if (!cancelled) setNotesList([]);
      } finally {
        if (!cancelled) setLoadingNotes(false);
      }
    };
    loadNotes();
    return () => { cancelled = true; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [application.applicationId]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!application) return null;

  const handleAddInternalNote = async (e) => {
    e.preventDefault();
    if (!newInternalNote.trim()) return;
    setAddingNote(true);
    try {
      const updatedNotes = await addInternalNote(application.applicationId, newInternalNote);
      setNotesList(updatedNotes);
      setNewInternalNote('');
    } catch (err) {
      setError('Failed to add internal note.');
    } finally {
      setAddingNote(false);
    }
  };

  const handleSubmitResponse = async (e) => {
    e.preventDefault();
    if (!summary.trim()) {
      setError('Please provide the official response summary.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await submitCpioResponse(application.applicationId, {
        cpioName,
        summary,
        remarks,
        attachmentUrl,
        firstAppellateAuthority
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to submit response. Please check Firestore permissions.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-container cpio-modal">
        <div className="modal-header">
          <div className="modal-title-group">
            <Building2 size={20} className="icon-cpio" />
            <h3>CPIO Department Portal: {application.applicationId}</h3>
          </div>
          <button className="btn-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Tab Selection Bar */}
        <div className="cpio-modal-tabs">
          <button 
            type="button" 
            className={`cpio-tab-btn ${activeTab === 'response' ? 'active' : ''}`}
            onClick={() => setActiveTab('response')}
          >
            <FileCheck size={15} /> Official Citizen Response
          </button>
          <button 
            type="button" 
            className={`cpio-tab-btn ${activeTab === 'notes' ? 'active' : ''}`}
            onClick={() => setActiveTab('notes')}
          >
            <Lock size={15} /> Internal Notes ({notesList.length})
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="auth-alert error">{error}</div>}

          {/* Audit Banner */}
          <div className="app-summary-banner">
            <div className="flex-between">
              <strong>Applicant: {application.applicantName}</strong>
              <span className="badge badge-info">Status: {application.status}</span>
            </div>
            <h4 className="banner-subject">Subject: {application.subject}</h4>
            <p className="subtext">{application.description}</p>
          </div>

          {activeTab === 'response' ? (
            <form onSubmit={handleSubmitResponse} className="response-editor-form">
              <div className="form-group">
                <label className="form-label">CPIO / Officer Designation Name *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={cpioName}
                  onChange={(e) => setCpioName(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Official Response Summary *</label>
                <textarea 
                  className="form-textarea" 
                  rows={4}
                  placeholder="State the detailed official findings, order number, or document verification details provided to the applicant..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Designated First Appellate Authority (FAA) Details *</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={firstAppellateAuthority}
                  onChange={(e) => setFirstAppellateAuthority(e.target.value)}
                  required 
                />
                <span className="form-help">Appellate authority details provided to the citizen for Section 19(1) appeal guidance.</span>
              </div>

              <div className="form-group">
                <label className="form-label">Certified Response Document URL (Optional PDF)</label>
                <div className="input-icon-wrap">
                  <Upload size={16} className="input-icon" />
                  <input 
                    type="url" 
                    className="form-input"
                    placeholder="https://example.gov.in/docs/certified_response.pdf"
                    value={attachmentUrl}
                    onChange={(e) => setAttachmentUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Officer Remarks</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Certified inspection copies dispatched."
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Publishing Response...' : 'Publish Official Response'} <ArrowRight size={16} />
                </button>
              </div>
            </form>
          ) : (
            <div className="internal-notes-panel">
              <div className="notes-lock-callout">
                <Lock size={16} className="icon-lock" />
                <span>Internal Department Notes are <strong>strictly restricted</strong> to department officers and admins. They are hidden from citizen views.</span>
              </div>

              <form onSubmit={handleAddInternalNote} className="add-note-box">
                <textarea 
                  className="form-textarea" 
                  rows={2}
                  placeholder="Enter confidential internal processing note or file dispatch record..."
                  value={newInternalNote}
                  onChange={(e) => setNewInternalNote(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-secondary btn-sm margin-top-sm" disabled={addingNote}>
                  <Plus size={14} /> {addingNote ? 'Saving Note...' : 'Add Internal Note'}
                </button>
              </form>

              <div className="notes-history-list">
                <span className="field-label">Internal Processing History ({notesList.length})</span>
                {loadingNotes ? (
                  <p className="no-notes-text">Loading internal notes...</p>
                ) : notesList.length === 0 ? (
                  <p className="no-notes-text">No internal notes added yet.</p>
                ) : (
                  notesList.map((n, idx) => (
                    <div key={n.id || idx} className="note-item-card">
                      <div className="note-header">
                        <MessageSquare size={14} />
                        <span>Officer Note</span>
                        <span className="note-date">{new Date(n.createdAt).toLocaleString()}</span>
                      </div>
                      <p className="note-text">{n.note}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
