import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Users, ShieldCheck, UserCheck, User, Building2, Search } from 'lucide-react';

export const UserManagementPage = () => {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await adminService.getUsers();
      setUsers(data);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (uid, newRole) => {
    await adminService.updateUserRole(uid, newRole);
    await loadUsers();
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="container padding-y">
      <div className="page-header flex-between margin-bottom">
        <div>
          <h1 className="heading-lg">User Directory & Provisioning</h1>
          <p className="subheading">Manage system user roles (Citizens, Clerks, CPIO Officers, Administrators).</p>
        </div>
        <span className="badge badge-info"><Users size={14} /> Total Users: {users.length}</span>
      </div>

      <div className="card padding-0">
        <div className="padding-md border-bottom flex-between">
          <div className="search-input-wrap flex-1">
            <Search size={16} className="search-icon" />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search user by name or email..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="table-responsive">
          <table className="rti-data-table">
            <thead>
              <tr>
                <th>User Name</th>
                <th>Email Address</th>
                <th>Current Role</th>
                <th>Assigned Dept ID</th>
                <th>Created Date</th>
                <th>Action Role Switch</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.uid}>
                  <td><strong>{user.name}</strong></td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge ${
                      user.role === 'admin' ? 'badge-danger' :
                      user.role === 'clerk' ? 'badge-warning' :
                      user.role === 'department' ? 'badge-info' : 'badge-neutral'
                    }`}>
                      {user.role.toUpperCase()}
                    </span>
                  </td>
                  <td>{user.departmentId || 'N/A'}</td>
                  <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  <td>
                    <select 
                      className="form-select" 
                      style={{ fontSize: '0.8rem', padding: '0.2rem 0.5rem', width: 'auto' }}
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.uid, e.target.value)}
                    >
                      <option value="citizen">Citizen</option>
                      <option value="clerk">Clerk / Officer</option>
                      <option value="department">Department CPIO</option>
                      <option value="admin">Administrator</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
