import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileEdit, 
  Cpu, 
  AlertTriangle, 
  CheckCircle, 
  Send, 
  Building2, 
  Scale, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import './HowItWorksPage.css';

export const HowItWorksPage = () => {
  return (
    <div className="how-it-works-page">
      <div className="container">
        <div className="page-header text-center">
          <div className="header-pill">
            <ShieldCheck size={16} /> Technical & Workflow Transparency Architecture
          </div>
          <h1 className="heading-xl">How RTI Black Hole Works</h1>
          <p className="subheading">
            A comprehensive, human-in-the-loop workflow designed to eliminate RTI mis-routing and ensure statutory accountability under the RTI Act 2005.
          </p>
        </div>

        {/* Step-by-Step Flow Cards */}
        <div className="workflow-steps-wrapper">
          {/* Step 1 */}
          <div className="step-card">
            <div className="step-badge">STAGE 01</div>
            <div className="step-icon-wrap">
              <FileEdit size={28} />
            </div>
            <div className="step-details">
              <h3>Citizen Application & Multilingual Input</h3>
              <p>
                Citizens submit their information query in their native language (English, Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, Gujarati). The platform accepts subject descriptions, location references, and supporting documents.
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="step-card highlight">
            <div className="step-badge ai">STAGE 02 — AI ENGINE</div>
            <div className="step-icon-wrap ai">
              <Cpu size={28} />
            </div>
            <div className="step-details">
              <h3>NLP Classification & Confidence Scoring</h3>
              <p>
                Our AI NLP engine analyzes the application text to map keywords, legal statutes, and public service domains to the correct government department directory. It generates:
              </p>
              <ul className="step-feature-list">
                <li>Primary Recommended Department</li>
                <li>Confidence Score (e.g. 94% High Confidence vs 51% Ambiguous)</li>
                <li>Legal Reasoning Summary</li>
                <li>Alternative Department Matches</li>
              </ul>
            </div>
          </div>

          {/* Step 3 - Dual Branch */}
          <div className="branching-section">
            <div className="branch-card high-conf-branch">
              <div className="branch-title">
                <CheckCircle size={20} className="text-green" /> High Confidence Branch (≥ 80%)
              </div>
              <p>
                When AI confidence is high, the application is automatically tagged with the target public authority and routed directly into the Clerk verification queue.
              </p>
            </div>

            <div className="branch-card low-conf-branch">
              <div className="branch-title">
                <AlertTriangle size={20} className="text-amber" /> Ambiguity Branch (&lt; 80%)
              </div>
              <p>
                If the query spans multiple departments (e.g. PWD roads vs Municipal sewage), it is flagged as <strong>"Human Review Required"</strong>. A Routing Clerk must manually review the AI reasoning and confirm or override the target department.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="step-card">
            <div className="step-badge">STAGE 03</div>
            <div className="step-icon-wrap">
              <Send size={28} />
            </div>
            <div className="step-details">
              <h3>Clerk Verification & Department Routing</h3>
              <p>
                The Routing Officer inspects the application, approves or modifies the target department, adds administrative remarks, and dispatches the file to the designated Public Information Officer (CPIO).
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div className="step-card">
            <div className="step-badge">STAGE 04</div>
            <div className="step-icon-wrap">
              <Building2 size={28} />
            </div>
            <div className="step-details">
              <h3>Department Processing & Status Timeline</h3>
              <p>
                The department CPIO receives the RTI, investigates the request, and updates the live status timeline (In Progress → Response Compiled). The citizen tracks real-time progress.
              </p>
            </div>
          </div>

          {/* Step 6 */}
          <div className="step-card">
            <div className="step-badge">STAGE 05</div>
            <div className="step-icon-wrap">
              <Scale size={28} />
            </div>
            <div className="step-details">
              <h3>Official Response & First Appeal Guidance</h3>
              <p>
                The CPIO uploads certified documents and official notes. If the citizen is unsatisfied with the response, our platform automatically generates a statutory First Appeal draft memo under Section 19(1) of the RTI Act 2005.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center bottom-cta">
          <Link to="/citizen/file-rti" className="btn btn-primary btn-lg">
            File an RTI Application <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};
