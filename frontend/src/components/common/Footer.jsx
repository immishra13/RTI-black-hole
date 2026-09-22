import React from 'react';
import { FileText, ShieldCheck, Heart } from 'lucide-react';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <FileText size={20} />
            <span>RTI BLACK HOLE</span>
          </div>
          <p className="footer-desc">
            AI-Assisted RTI Application Classifier and Human-in-the-Loop Routing Engine for Public Authorities in India.
          </p>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Platform</h4>
            <a href="#how-it-works">How It Works</a>
            <a href="#departments">Department Directory</a>
            <a href="#transparency">Transparency Metrics</a>
          </div>

          <div className="footer-column">
            <h4>Legal & Governance</h4>
            <a href="#rti-act">RTI Act 2005 Guidelines</a>
            <a href="#privacy">Data Privacy</a>
            <a href="#human-loop">Human-in-the-Loop Protocol</a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <span>&copy; 2026 RTI Black Hole. AI-Assisted RTI Management Platform.</span>
          <div className="footer-badge">
            <ShieldCheck size={14} /> Official Transparency Architecture
          </div>
        </div>
      </div>
    </footer>
  );
};
