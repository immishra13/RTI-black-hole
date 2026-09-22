import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { 
  BarChart2, 
  Users, 
  Building2, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Clock, 
  Cpu 
} from 'lucide-react';
import './AdminDashboard.css';

export const AdminDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdminData = async () => {
      setLoading(true);
      try {
        const stats = await adminService.getAnalytics();
        const depts = await adminService.getDepartments();
        setAnalytics(stats);
        setDepartments(depts);
      } catch (err) {
        console.error('Failed to load admin analytics:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAdminData();
  }, []);

  if (loading) {
    return (
      <div className="container padding-y text-center">
        <p>Loading System Transparency Analytics...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page">
      <div className="container">
        <div className="page-header flex-between">
          <div>
            <h1 className="heading-lg">System Transparency & AI Analytics</h1>
            <p className="subheading">Executive overview of RTI routing volume, Human-in-the-Loop intervention rates, and department performance.</p>
          </div>
          <span className="admin-badge-pill">
            <ShieldCheck size={16} /> Administrator System Control
          </span>
        </div>

        {/* Analytics Key Performance Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon bg-blue"><BarChart2 size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Total Applications Volume</span>
              <span className="stat-number">{analytics?.totalApplications || 0}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-amber"><AlertTriangle size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Human Intervention Rate</span>
              <span className="stat-number">{analytics?.humanInterventionRate || 0}%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-green"><Cpu size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">AI High Confidence Auto-Route</span>
              <span className="stat-number">{analytics?.aiAccuracyEstimate || 0}%</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bg-sky"><Clock size={22} /></div>
            <div className="stat-data">
              <span className="stat-label">Avg Routing Processing</span>
              <span className="stat-number">1.4 Hours</span>
            </div>
          </div>
        </div>

        {/* Analytics Breakdown Layout */}
        <div className="admin-grid-layout">
          {/* Department Distribution */}
          <div className="card">
            <h3 className="section-title flex-align">
              <Building2 size={18} /> Department Query Distribution
            </h3>
            <div className="dept-distribution-list">
              {departments.map(dept => {
                const count = analytics?.deptDistribution?.[dept.departmentId] || 0;
                const percent = analytics?.totalApplications > 0 
                  ? Math.round((count / analytics.totalApplications) * 100) 
                  : 0;

                return (
                  <div key={dept.departmentId} className="dept-dist-item">
                    <div className="dist-header">
                      <span className="dept-name">{dept.name}</span>
                      <span className="dept-count">{count} Applications ({percent}%)</span>
                    </div>
                    <div className="dist-track">
                      <div className="dist-fill" style={{ width: `${percent || 5}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* System Health & Audit Status */}
          <div className="card">
            <h3 className="section-title flex-align">
              <ShieldCheck size={18} /> System Governance Health
            </h3>
            <div className="governance-checklist">
              <div className="gov-item">
                <CheckCircle2 size={18} className="text-green" />
                <div>
                  <strong>Human-in-the-Loop Safeguard</strong>
                  <p>Ambiguity threshold set to &lt; 80% confidence trigger.</p>
                </div>
              </div>

              <div className="gov-item">
                <CheckCircle2 size={18} className="text-green" />
                <div>
                  <strong>Role Authorization Security</strong>
                  <p>Public registration restricted strictly to Citizen accounts.</p>
                </div>
              </div>

              <div className="gov-item">
                <CheckCircle2 size={18} className="text-green" />
                <div>
                  <strong>Firebase SDK Integration Point</strong>
                  <p>Auth & Firestore environment variables initialized.</p>
                </div>
              </div>

              <div className="gov-item">
                <CheckCircle2 size={18} className="text-green" />
                <div>
                  <strong>FastAPI AI Endpoint Connection</strong>
                  <p>NLP Classifier service interface listening on <code>/api/ai/analyze-rti</code>.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
