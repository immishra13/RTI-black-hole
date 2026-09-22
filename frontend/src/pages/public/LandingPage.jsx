import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Cpu, 
  UserCheck, 
  Search, 
  ShieldCheck, 
  ArrowRight, 
  Globe2, 
  CheckCircle2, 
  AlertTriangle,
  Building,
  Scale
} from 'lucide-react';
import './LandingPage.css';

export const LandingPage = () => {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <ShieldCheck size={16} /> AI-Powered CivTech Transparency
            </div>
            <h1 className="hero-title">
              Right Information.<br />
              Right Department.<br />
              <span className="text-highlight">Right Time.</span>
            </h1>
            <p className="hero-subtitle">
              Thousands of RTI applications are delayed or rejected because citizens unknowingly file them with the wrong government authority. 
              <strong> RTI Black Hole</strong> uses AI/NLP to analyze your query, recommend the precise department with high confidence, and trigger Human-in-the-Loop review when ambiguity arises.
            </p>
            <div className="hero-ctas">
              <Link to="/citizen/file-rti" className="btn btn-primary btn-lg">
                File an RTI Now <ArrowRight size={18} />
              </Link>
              <Link to="/how-it-works" className="btn btn-outline btn-lg">
                How It Works
              </Link>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-preview">
              <div className="preview-header">
                <Cpu className="icon-blue" size={20} />
                <span>AI NLP Department Classifier</span>
                <span className="badge badge-high">94% Confidence</span>
              </div>
              <div className="preview-body">
                <span className="field-label">Filed Subject</span>
                <p className="preview-subject">"Delay in land mutation & 7/12 extract for Survey No. 42/3"</p>
                
                <div className="preview-routing">
                  <div className="route-box">
                    <span className="field-label">Target Authority</span>
                    <strong>Department of Revenue & Land Records</strong>
                  </div>
                  <div className="route-status">
                    <CheckCircle2 size={16} className="text-green" /> Auto-Routed
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-lg">Built to Solve the RTI Routing Problem</h2>
            <p className="subheading">Connecting citizens, routing officers, and CPIOs through automated transparency.</p>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon bg-blue">
                <Cpu size={24} />
              </div>
              <h3>AI-Powered Classification</h3>
              <p>NLP models analyze application text and automatically map legal subjects to relevant public authority jurisdictions.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon bg-amber">
                <UserCheck size={24} />
              </div>
              <h3>Human-in-the-Loop Review</h3>
              <p>When confidence is low or query covers multiple departments, it is explicitly flagged for Routing Clerk intervention.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon bg-green">
                <Search size={24} />
              </div>
              <h3>Live Status Tracking</h3>
              <p>Real-time lifecycle visibility from filing, AI routing, CPIO investigation, official response, to first appeal guidance.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon bg-purple">
                <Globe2 size={24} />
              </div>
              <h3>Multilingual Input UI</h3>
              <p>Supporting citizens across 8 official languages including English, Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, & Gujarati.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Workflow Steps */}
      <section className="workflow-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="heading-lg">End-to-End RTI Story Flow</h2>
            <p className="subheading">Every step connects seamlessly across citizens, clerks, and CPIOs.</p>
          </div>

          <div className="workflow-timeline-graphic">
            <div className="wf-step">
              <div className="wf-number">1</div>
              <h4>Submit RTI</h4>
              <p>Citizen enters query & language details.</p>
            </div>
            <div className="wf-arrow"><ArrowRight size={20} /></div>

            <div className="wf-step">
              <div className="wf-number">2</div>
              <h4>AI Analysis</h4>
              <p>NLP engine predicts department & confidence score.</p>
            </div>
            <div className="wf-arrow"><ArrowRight size={20} /></div>

            <div className="wf-step">
              <div className="wf-number">3</div>
              <h4>Clerk Review</h4>
              <p>Ambiguous RTIs are verified by Routing Officer.</p>
            </div>
            <div className="wf-arrow"><ArrowRight size={20} /></div>

            <div className="wf-step">
              <div className="wf-number">4</div>
              <h4>Dept Processing</h4>
              <p>CPIO receives & compiles official response.</p>
            </div>
            <div className="wf-arrow"><ArrowRight size={20} /></div>

            <div className="wf-step">
              <div className="wf-number">5</div>
              <h4>Response & Appeal</h4>
              <p>Citizen views response & AI First Appeal draft.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer banner */}
      <section className="cta-banner">
        <div className="container cta-container text-center">
          <h2 className="heading-lg text-white">Ready to File Your RTI with Zero Routing Delay?</h2>
          <p className="text-muted-light">Experience AI-assisted department recommendation with human-in-the-loop oversight.</p>
          <div className="cta-buttons">
            <Link to="/citizen/file-rti" className="btn btn-primary btn-lg">
              File an RTI Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
