import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { analyzeRtiApplication } from '../../services/aiService';
import { AIAnalysisCard } from '../../components/rti/AIAnalysisCard';
import { 
  FileEdit, 
  Globe2, 
  Cpu, 
  Upload, 
  CheckCircle, 
  ArrowRight, 
  AlertTriangle,
  Loader2,
  Info
} from 'lucide-react';
import './FileRtiPage.css';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'Hindi (हिन्दी)' },
  { code: 'mr', name: 'Marathi (मराठी)' },
  { code: 'bn', name: 'Bengali (বাংলা)' },
  { code: 'ta', name: 'Tamil (தமிழ்)' },
  { code: 'te', name: 'Telugu (తెలుగు)' },
  { code: 'kn', name: 'Kannada (ಕನ್ನಡ)' },
  { code: 'gu', name: 'Gujarati (ગુજરાતી)' }
];

export const FileRtiPage = () => {
  const { user } = useAuth();
  const { submitRti } = useRti();
  const navigate = useNavigate();

  const [language, setLanguage] = useState('English');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [applicantName, setApplicantName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Pre-fill realistic RTI sample templates for quick testing
  const handleLoadSample = (sampleType) => {
    if (sampleType === 'land') {
      setSubject('Delay in Land Mutation and Title Deed Update for Survey No. 42/3');
      setDescription('I filed an application for land mutation under Survey No. 42/3 in Haveli Taluka on 12th Nov 2025. Payment of Rs. 500 fee was completed. The 7/12 extract has not been updated yet. Please provide copies of official processing notes and name of responsible officer.');
    } else if (sampleType === 'road') {
      setSubject('Unsafe Potholes and Open Sewage Line near Primary Health Centre');
      setDescription('The road leading to PHC in Sector 4 has severe potholes and overflowing sewage drain causing accidents. Requesting inspection logs of road repair tenders and drainage maintenance records for 2025-2026.');
    } else if (sampleType === 'bus') {
      setSubject('Status of Electric Bus Frequency and Fare Slab Notification');
      setDescription('Please provide official copies of the notification regarding revised fare slabs for electric city buses on Route 302, and daily bus frequency logs for January 2026.');
    }
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      setError('Please provide both RTI Subject and Application Description.');
      return;
    }
    setError('');
    setAnalyzing(true);

    try {
      const result = await analyzeRtiApplication({ subject, description, language });
      setAiResult(result);
    } catch (err) {
      setError('AI Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleConfirmSubmission = async () => {
    if (!aiResult) return;
    setSubmitting(true);
    try {
      const createdApp = await submitRti({
        citizenUid: user?.uid || 'user-citizen-01',
        applicantName: applicantName || user?.name || 'Citizen',
        subject,
        description,
        language,
        aiRecommendation: aiResult
      });

      navigate(`/citizen/application/${createdApp.applicationId}`);
    } catch (err) {
      setError('Failed to submit RTI application.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="file-rti-page">
      <div className="container">
        <div className="page-header">
          <h1 className="heading-lg">File a New RTI Application</h1>
          <p className="subheading">Submit your RTI query. Our AI engine will analyze your text, recommend the target government department, and detect ambiguity.</p>
        </div>

        {error && <div className="auth-alert error">{error}</div>}

        {/* Quick Demo Pre-fill Templates */}
        <div className="sample-template-bar">
          <span className="sample-label"><Info size={14} /> Quick Demo Queries:</span>
          <button className="sample-btn" onClick={() => handleLoadSample('land')}>Land Revenue (High Confidence)</button>
          <button className="sample-btn" onClick={() => handleLoadSample('road')}>Roads & Sewage (Ambiguous / Human Review)</button>
          <button className="sample-btn" onClick={() => handleLoadSample('bus')}>Transport Bus Tariff</button>
        </div>

        <div className="form-analysis-layout">
          {/* Main Form */}
          <form onSubmit={handleAnalyze} className="rti-form card">
            <div className="form-group">
              <label className="form-label">Select Application Language</label>
              <div className="input-icon-wrap">
                <Globe2 size={16} className="input-icon" />
                <select 
                  className="form-select" 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {LANGUAGES.map(lang => (
                    <option key={lang.code} value={lang.name}>{lang.name}</option>
                  ))}
                </select>
              </div>
              <span className="form-help">Multilingual input support. AI processes text semantics across all Indian regional languages.</span>
            </div>

            <div className="form-group">
              <label className="form-label">RTI Application Subject / Title *</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="e.g. Status of Land Mutation entry for Survey No. 42/3"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Application Description & Query *</label>
              <textarea 
                className="form-textarea" 
                rows={6}
                placeholder="State the exact information, documents, certified copies, or inspection records you are seeking under Section 6(1) of the RTI Act 2005..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            {/* Supporting Document Upload Placeholder */}
            <div className="form-group">
              <label className="form-label">Supporting Documents (Optional)</label>
              <div className="file-upload-dropzone">
                <Upload size={24} className="upload-icon" />
                <span>Drag & drop fee receipt, previous correspondence, or ID copy</span>
                <span className="file-hint">PDF, JPG, PNG up to 5MB</span>
              </div>
            </div>

            <div className="applicant-fields-grid">
              <div className="form-group">
                <label className="form-label">Applicant Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Contact Mobile / Email</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-lg" disabled={analyzing}>
              {analyzing ? (
                <><Loader2 size={18} className="spin" /> Analyzing with AI NLP Engine...</>
              ) : (
                <><Cpu size={18} /> Analyze & Recommend Department</>
              )}
            </button>
          </form>

          {/* AI Result & Confirmation Panel */}
          <div className="analysis-result-panel">
            {analyzing && (
              <div className="analyzing-state-card card text-center">
                <Loader2 size={36} className="spin text-blue" />
                <h3>Analyzing Application Text...</h3>
                <p>Evaluating semantics, legal domain, and public authority jurisdiction.</p>
              </div>
            )}

            {!analyzing && aiResult && (
              <div className="confirmed-analysis-wrap">
                <AIAnalysisCard aiData={aiResult} />

                {aiResult.humanReviewRequired && (
                  <div className="ambiguity-alert-box">
                    <AlertTriangle size={20} className="icon-ambiguity" />
                    <div>
                      <strong>Ambiguity Flagged — Human Review Required</strong>
                      <p>Your query overlaps multiple department domains ({aiResult.recommendedDepartmentName}). A Routing Officer will review the AI recommendation before final department dispatch.</p>
                    </div>
                  </div>
                )}

                <div className="submit-confirmation-box card">
                  <h4>Ready to Submit RTI Application?</h4>
                  <p>Once submitted, your application will receive a unique tracking ID (e.g. <code>RTI-2026-0892</code>) and enter the status pipeline.</p>
                  
                  <button 
                    onClick={handleConfirmSubmission} 
                    className="btn btn-primary btn-lg w-100" 
                    disabled={submitting}
                  >
                    {submitting ? 'Submitting Application...' : 'Confirm & Submit Application'} <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {!analyzing && !aiResult && (
              <div className="empty-analysis-card card">
                <Cpu size={36} className="text-muted" />
                <h3>AI Department Classification</h3>
                <p>Fill in your RTI query details and click "Analyze & Recommend Department" to view AI confidence metrics and department recommendations.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
