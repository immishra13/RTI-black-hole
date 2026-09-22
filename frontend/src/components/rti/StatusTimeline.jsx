import React from 'react';
import { CheckCircle2, Clock, Circle, AlertCircle } from 'lucide-react';
import './StatusTimeline.css';

const STAGES = [
  { key: 'Submitted', label: 'Submitted' },
  { key: 'AI Analysis', label: 'AI Analysis' },
  { key: 'Clerk Review', label: 'Clerk Review' },
  { key: 'Routed', label: 'Routed' },
  { key: 'In Progress', label: 'In Progress', altKey: 'Department Processing' },
  { key: 'Responded', label: 'Responded' }
];

export const StatusTimeline = ({ currentStatus, timeline = [] }) => {
  // Determine current active step index
  let activeIndex = 0;
  if (currentStatus === 'Pending Review') activeIndex = 1;
  else if (currentStatus === 'Routed') activeIndex = 3;
  else if (currentStatus === 'In Progress' || currentStatus === 'Department Processing') activeIndex = 4;
  else if (currentStatus === 'Responded' || currentStatus === 'Closed') activeIndex = 5;
  else if (currentStatus === 'Submitted') activeIndex = 0;

  return (
    <div className="status-timeline-card">
      <h4 className="timeline-title">Application Progress Timeline</h4>
      <div className="timeline-stepper">
        {STAGES.map((stage, idx) => {
          const isCompleted = idx <= activeIndex && currentStatus !== 'Pending Review';
          const isCurrent = idx === activeIndex;
          const matchedLog = timeline.find(t => t.step === stage.key || (stage.altKey && t.step === stage.altKey));

          return (
            <div 
              key={stage.key} 
              className={`timeline-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
            >
              <div className="step-indicator">
                {isCompleted ? (
                  <CheckCircle2 size={18} className="icon-completed" />
                ) : isCurrent ? (
                  <Clock size={18} className="icon-current" />
                ) : (
                  <Circle size={18} className="icon-upcoming" />
                )}
                {idx < STAGES.length - 1 && <div className="step-connector" />}
              </div>
              <div className="step-content">
                <span className="step-label">{stage.label}</span>
                {matchedLog && (
                  <span className="step-time">
                    {new Date(matchedLog.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Logs breakdown */}
      {timeline.length > 0 && (
        <div className="timeline-audit-logs">
          <h5 className="audit-heading">Audit Trail & Routing Logs</h5>
          <div className="audit-list">
            {timeline.map((item, index) => (
              <div key={index} className="audit-item">
                <div className="audit-dot" />
                <div className="audit-info">
                  <div className="audit-header">
                    <strong>{item.step}</strong>
                    <span className="audit-date">{new Date(item.timestamp).toLocaleString()}</span>
                  </div>
                  <p className="audit-note">{item.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
