import React from 'react';
import { Cpu, AlertTriangle, CheckCircle, ArrowRight, Info } from 'lucide-react';
import './AIAnalysisCard.css';

export const AIAnalysisCard = ({ aiData, onConfirm, onOverride }) => {
  if (!aiData) return null;

  const isHighConfidence = aiData.confidenceScore >= 0.80;
  const confidencePercent = Math.round(aiData.confidenceScore * 100);

  return (
    <div className={`ai-card ${isHighConfidence ? 'high-conf' : 'low-conf'}`}>
      <div className="ai-card-header">
        <div className="ai-title-wrap">
          <Cpu className="ai-chip-icon" size={20} />
          <span className="ai-card-title">AI Routing Analysis</span>
        </div>
        <div className={`badge ${isHighConfidence ? 'badge-high' : 'badge-warning'}`}>
          {isHighConfidence ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
          {aiData.status || (isHighConfidence ? 'High Confidence' : 'Human Review Required')}
        </div>
      </div>

      <div className="ai-card-body">
        <div className="ai-main-result">
          <div className="dept-recommendation">
            <span className="field-label">Recommended Department</span>
            <h3 className="dept-name-heading">{aiData.recommendedDepartmentName}</h3>
          </div>
          <div className="confidence-meter-box">
            <span className="field-label">AI Confidence Score</span>
            <div className="score-number">{confidencePercent}%</div>
            <div className="confidence-track">
              <div 
                className={`confidence-fill ${isHighConfidence ? 'bg-high' : 'bg-low'}`} 
                style={{ width: `${confidencePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Reasoning summary */}
        <div className="ai-reasoning">
          <Info size={16} className="info-icon" />
          <p>{aiData.reasoning}</p>
        </div>

        {/* Alternative departments if any */}
        {aiData.alternativeDepartments && aiData.alternativeDepartments.length > 0 && (
          <div className="ai-alternatives">
            <span className="field-label">Possible Alternative Department(s)</span>
            <div className="alt-list">
              {aiData.alternativeDepartments.map((alt, idx) => (
                <div key={idx} className="alt-item">
                  <span className="alt-name">{alt.name}</span>
                  <span className="alt-score">{Math.round(alt.confidenceScore * 100)}% Match</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action buttons if in clerk review mode */}
        {(onConfirm || onOverride) && (
          <div className="ai-card-actions">
            {onConfirm && (
              <button className="btn btn-primary btn-sm" onClick={onConfirm}>
                <CheckCircle size={15} /> Approve & Route to {aiData.recommendedDepartmentName}
              </button>
            )}
            {onOverride && (
              <button className="btn btn-outline btn-sm" onClick={onOverride}>
                Change Department
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
