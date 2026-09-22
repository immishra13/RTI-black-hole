import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, 
  Menu, 
  X, 
  PlusCircle, 
  LayoutDashboard, 
  ListOrdered, 
  LogOut, 
  ShieldAlert, 
  Building2, 
  Users,
  CheckSquare
} from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className="site-header">
      <div className="container nav-container">
        <Link to="/" className="brand-logo">
          <div className="logo-icon-wrap">
            <FileText size={22} className="logo-icon" />
          </div>
          <div className="brand-text">
            <span className="brand-title">RTI BLACK HOLE</span>
            <span className="brand-tagline">AI ROUTING PLATFORM</span>
          </div>
        </Link>

        {/* Desktop Navigation Links based on user role */}
        <nav className="desktop-nav">
          {!user ? (
            <>
              <Link to="/how-it-works" className={`nav-link ${isActive('/how-it-works') ? 'active' : ''}`}>
                How It Works
              </Link>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                File an RTI
              </Link>
            </>
          ) : user.role === 'citizen' ? (
            <>
              <Link to="/citizen/dashboard" className={`nav-link ${isActive('/citizen/dashboard') ? 'active' : ''}`}>
                <LayoutDashboard size={16} /> Dashboard
              </Link>
              <Link to="/citizen/my-applications" className={`nav-link ${isActive('/citizen/my-applications') ? 'active' : ''}`}>
                <ListOrdered size={16} /> My Applications
              </Link>
              <Link to="/citizen/file-rti" className="btn btn-primary btn-sm">
                <PlusCircle size={16} /> File New RTI
              </Link>
            </>
          ) : user.role === 'clerk' ? (
            <>
              <Link to="/clerk/dashboard" className={`nav-link ${isActive('/clerk/dashboard') ? 'active' : ''}`}>
                <LayoutDashboard size={16} /> Review Queue
              </Link>
              <span className="nav-badge-pill">Clerk / Officer</span>
            </>
          ) : user.role === 'department' ? (
            <>
              <Link to="/department/dashboard" className={`nav-link ${isActive('/department/dashboard') ? 'active' : ''}`}>
                <Building2 size={16} /> CPIO Dashboard
              </Link>
              <span className="nav-badge-pill dept">Department</span>
            </>
          ) : user.role === 'admin' ? (
            <>
              <Link to="/admin/dashboard" className={`nav-link ${isActive('/admin/dashboard') ? 'active' : ''}`}>
                <LayoutDashboard size={16} /> Analytics
              </Link>
              <Link to="/admin/users" className={`nav-link ${isActive('/admin/users') ? 'active' : ''}`}>
                <Users size={16} /> Users
              </Link>
              <Link to="/admin/departments" className={`nav-link ${isActive('/admin/departments') ? 'active' : ''}`}>
                <Building2 size={16} /> Departments
              </Link>
            </>
          ) : null}

          {user && (
            <div className="user-profile-menu">
              <span className="user-name">{user.name}</span>
              <button onClick={handleLogout} className="btn-icon-logout" title="Log out">
                <LogOut size={16} />
              </button>
            </div>
          )}
        </nav>

        {/* Mobile Hamburger toggle button */}
        <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation menu">
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer">
          {!user ? (
            <>
              <Link to="/how-it-works" onClick={() => setMobileOpen(false)}>How It Works</Link>
              <Link to="/login" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setMobileOpen(false)} className="btn btn-primary">File an RTI</Link>
            </>
          ) : (
            <>
              <div className="mobile-user-info">
                <strong>{user.name}</strong>
                <span className="role-tag">{user.role.toUpperCase()}</span>
              </div>
              {user.role === 'citizen' && (
                <>
                  <Link to="/citizen/dashboard" onClick={() => setMobileOpen(false)}>Dashboard</Link>
                  <Link to="/citizen/my-applications" onClick={() => setMobileOpen(false)}>My Applications</Link>
                  <Link to="/citizen/file-rti" onClick={() => setMobileOpen(false)}>File New RTI</Link>
                </>
              )}
              {user.role === 'clerk' && (
                <Link to="/clerk/dashboard" onClick={() => setMobileOpen(false)}>Clerk Review Queue</Link>
              )}
              {user.role === 'department' && (
                <Link to="/department/dashboard" onClick={() => setMobileOpen(false)}>CPIO Dashboard</Link>
              )}
              {user.role === 'admin' && (
                <>
                  <Link to="/admin/dashboard" onClick={() => setMobileOpen(false)}>System Analytics</Link>
                  <Link to="/admin/users" onClick={() => setMobileOpen(false)}>User Management</Link>
                  <Link to="/admin/departments" onClick={() => setMobileOpen(false)}>Department Directory</Link>
                </>
              )}
              <button onClick={() => { setMobileOpen(false); handleLogout(); }} className="mobile-logout-btn">
                <LogOut size={16} /> Log Out
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
};
