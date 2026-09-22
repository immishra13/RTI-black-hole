import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Public Pages
import { LandingPage } from '../pages/public/LandingPage';
import { HowItWorksPage } from '../pages/public/HowItWorksPage';
import { LoginPage } from '../pages/public/LoginPage';
import { RegisterPage } from '../pages/public/RegisterPage';

// Citizen Pages
import { CitizenDashboard } from '../pages/citizen/CitizenDashboard';
import { FileRtiPage } from '../pages/citizen/FileRtiPage';
import { MyApplicationsPage } from '../pages/citizen/MyApplicationsPage';
import { ApplicationDetailsPage } from '../pages/citizen/ApplicationDetailsPage';

// Clerk Pages
import { ClerkDashboard } from '../pages/clerk/ClerkDashboard';

// Department CPIO Pages
import { DepartmentDashboard } from '../pages/department/DepartmentDashboard';

// Admin Pages
import { AdminDashboard } from '../pages/admin/AdminDashboard';
import { UserManagementPage } from '../pages/admin/UserManagementPage';
import { DepartmentManagementPage } from '../pages/admin/DepartmentManagementPage';

// Route Guards
import { ProtectedRoute, RoleRoute } from '../components/routing/ProtectedRoute';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Citizen Protected Routes */}
      <Route element={<RoleRoute allowedRoles={['citizen', 'admin']} />}>
        <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
        <Route path="/citizen/file-rti" element={<FileRtiPage />} />
        <Route path="/citizen/my-applications" element={<MyApplicationsPage />} />
        <Route path="/citizen/application/:id" element={<ApplicationDetailsPage />} />
      </Route>

      {/* Clerk / Routing Officer Protected Routes */}
      <Route element={<RoleRoute allowedRoles={['clerk', 'admin']} />}>
        <Route path="/clerk/dashboard" element={<ClerkDashboard />} />
      </Route>

      {/* Department CPIO Protected Routes */}
      <Route element={<RoleRoute allowedRoles={['department', 'admin']} />}>
        <Route path="/department/dashboard" element={<DepartmentDashboard />} />
      </Route>

      {/* Admin Protected Routes */}
      <Route element={<RoleRoute allowedRoles={['admin']} />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagementPage />} />
        <Route path="/admin/departments" element={<DepartmentManagementPage />} />
      </Route>

      {/* Fallback Catch-all Route */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};
