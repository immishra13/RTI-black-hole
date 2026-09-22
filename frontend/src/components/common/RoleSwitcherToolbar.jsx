import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Shield, User, UserCheck, Building2, Lock } from 'lucide-react';
import './RoleSwitcherToolbar.css';

export const RoleSwitcherToolbar = () => {
  const { user, switchRoleDemo } = useAuth();

  return (
    <div className="role-switcher-bar">
      <div className="role-switcher-container">
        <div className="role-switcher-label">
          <Shield size={14} className="icon-shield" />
          <span>HACKATHON DEMO MODE — ACTIVE ROLE: <strong>{user ? user.role.toUpperCase() : 'GUEST'}</strong></span>
        </div>
        <div className="role-switcher-buttons">
          <button 
            className={`role-btn ${user?.role === 'citizen' ? 'active' : ''}`}
            onClick={() => switchRoleDemo('citizen')}
            title="Switch to Citizen view"
          >
            <User size={13} />
            Citizen
          </button>

          <button 
            className={`role-btn ${user?.role === 'clerk' ? 'active' : ''}`}
            onClick={() => switchRoleDemo('clerk')}
            title="Switch to Clerk / Routing Officer view"
          >
            <UserCheck size={13} />
            Clerk / Officer
          </button>

          <button 
            className={`role-btn ${user?.role === 'department' ? 'active' : ''}`}
            onClick={() => switchRoleDemo('department')}
            title="Switch to Department CPIO view"
          >
            <Building2 size={13} />
            Department CPIO
          </button>

          <button 
            className={`role-btn ${user?.role === 'admin' ? 'active' : ''}`}
            onClick={() => switchRoleDemo('admin')}
            title="Switch to Admin view"
          >
            <Lock size={13} />
            Admin
          </button>
        </div>
      </div>
    </div>
  );
};
