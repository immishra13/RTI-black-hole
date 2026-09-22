import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRti } from '../../context/RtiContext';
import { Search, Filter, PlusCircle, ArrowRight, Building, Clock } from 'lucide-react';
import './MyApplicationsPage.css';

export const MyApplicationsPage = () => {
  const { user } = useAuth();
  const { applications } = useRti();

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const myApps = applications.filter(a => a.citizenUid === user?.uid || user?.uid === 'user-citizen-01');

  const filteredApps = myApps.filter(app => {
    const matchesSearch = app.subject.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          app.applicationId.toLowerCase().includes(searchQuery.toLowerCase());

    if (activeFilter === 'All') return matchesSearch;
    if (activeFilter === 'Submitted') return matchesSearch && app.status === 'Submitted';
    if (activeFilter === 'Under Review') return matchesSearch && (app.status === 'Pending Review' || app.humanReviewRequired);
    if (activeFilter === 'In Progress') return matchesSearch && (app.status === 'Routed' || app.status === 'In Progress');
    if (activeFilter === 'Responded') return matchesSearch && app.status === 'Responded';
    return matchesSearch;
  });

  return (
    <div className="my-applications-page">
      <div className="container">
        <div className="page-header flex-between">
          <div>
            <h1 className="heading-lg">My RTI Applications</h1>
            <p className="subheading">Track the live progress of all your submitted RTI queries.</p>
          </div>
          <Link to="/citizen/file-rti" className="btn btn-primary">
            <PlusCircle size={16} /> File New RTI
          </Link>
        </div>

        {/* Filter and Search Bar */}
        <div className="filter-search-bar card">
          <div className="search-input-wrap">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by RTI ID or Subject keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            {['All', 'Submitted', 'Under Review', 'In Progress', 'Responded'].map(filter => (
              <button 
                key={filter} 
                className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Applications List */}
        <div className="applications-table-wrapper card">
          {filteredApps.length === 0 ? (
            <div className="empty-state text-center">
              <p>No RTI applications match the selected filter or search query.</p>
            </div>
          ) : (
            <table className="rti-data-table">
              <thead>
                <tr>
                  <th>Application ID</th>
                  <th>Subject</th>
                  <th>Assigned Department</th>
                  <th>Submitted Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map(app => (
                  <tr key={app.applicationId}>
                    <td>
                      <span className="app-id-pill">{app.applicationId}</span>
                    </td>
                    <td>
                      <div className="table-subject-wrap">
                        <strong className="table-subject-title">{app.subject}</strong>
                        <span className="table-lang-tag">Lang: {app.language}</span>
                      </div>
                    </td>
                    <td>
                      <span className="dept-cell-text">
                        {app.aiRecommendation?.recommendedDepartmentName || 'Department Pending'}
                      </span>
                    </td>
                    <td>
                      <span className="table-date">{new Date(app.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td>
                      <span className={`badge ${
                        app.status === 'Responded' ? 'badge-high' :
                        app.status === 'Pending Review' ? 'badge-warning' :
                        'badge-info'
                      }`}>
                        {app.status}
                      </span>
                    </td>
                    <td>
                      <Link to={`/citizen/application/${app.applicationId}`} className="btn btn-outline btn-sm">
                        View Details <ArrowRight size={14} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};
