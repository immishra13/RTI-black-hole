import React, { useState, useEffect } from 'react';
import { adminService } from '../../services/adminService';
import { Building2, Plus, CheckCircle, Search, Edit2 } from 'lucide-react';

export const DepartmentManagementPage = () => {
  const [departments, setDepartments] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [cpioName, setCpioName] = useState('');
  const [cpioEmail, setCpioEmail] = useState('');

  useEffect(() => {
    loadDepts();
  }, []);

  const loadDepts = async () => {
    const data = await adminService.getDepartments();
    setDepartments(data);
  };

  const handleCreateDept = async (e) => {
    e.preventDefault();
    await adminService.saveDepartment({
      code: code.toUpperCase(),
      name,
      description,
      cpioName,
      cpioEmail,
      active: true
    });
    setShowAddModal(false);
    setCode('');
    setName('');
    setDescription('');
    setCpioName('');
    setCpioEmail('');
    await loadDepts();
  };

  return (
    <div className="container padding-y">
      <div className="page-header flex-between margin-bottom">
        <div>
          <h1 className="heading-lg">Government Department Directory</h1>
          <p className="subheading">Directory of public authorities and designated CPIO officers for RTI routing.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={16} /> Add New Department
        </button>
      </div>

      <div className="apps-list-grid">
        {departments.map(dept => (
          <div key={dept.departmentId} className="card card-hover">
            <div className="flex-between margin-bottom">
              <span className="app-id-pill">{dept.code}</span>
              <span className="badge badge-high">Active Authority</span>
            </div>
            <h3 className="heading-md">{dept.name}</h3>
            <p className="subheading margin-bottom" style={{ fontSize: '0.85rem' }}>{dept.description}</p>

            <div className="border-top padding-top" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <div>Designated CPIO: <strong>{dept.cpioName}</strong></div>
              <div>Official Email: <strong>{dept.cpioEmail}</strong></div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-container" style={{ maxWidth: '500px' }}>
            <div className="modal-header">
              <h3>Add Government Department</h3>
              <button className="btn-close" onClick={() => setShowAddModal(false)}>✕</button>
            </div>
            <form onSubmit={handleCreateDept} className="modal-body">
              <div className="form-group">
                <label className="form-label">Department Code (3-4 chars) *</label>
                <input type="text" className="form-input" placeholder="e.g. AGR" value={code} onChange={e => setCode(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Department Name *</label>
                <input type="text" className="form-input" placeholder="Department of Agriculture & Farmers Welfare" value={name} onChange={e => setName(e.target.value)} required />
              </div>
              <div className="form-group">
                <label className="form-label">Description & Scope</label>
                <textarea className="form-textarea" rows={3} value={description} onChange={e => setDescription(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">CPIO Officer Name</label>
                <input type="text" className="form-input" placeholder="Shri R. K. Singh" value={cpioName} onChange={e => setCpioName(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">CPIO Email</label>
                <input type="email" className="form-input" placeholder="cpio.agri@gov.in" value={cpioEmail} onChange={e => setCpioEmail(e.target.value)} />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Department</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
