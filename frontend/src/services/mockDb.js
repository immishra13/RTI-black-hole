// Pre-seeded Government Departments Directory
export const INITIAL_DEPARTMENTS = [
  {
    departmentId: 'DEP-REV',
    code: 'REV',
    name: 'Department of Revenue & Land Records',
    description: 'Land mutation, property registration, title deeds, land tax, and survey records.',
    active: true,
    cpioName: 'Shri Rajesh Sharma',
    cpioEmail: 'cpio.revenue@gov.in',
    avgProcessingDays: 14
  },
  {
    departmentId: 'DEP-PWD',
    code: 'PWD',
    name: 'Public Works & Infrastructure (PWD)',
    description: 'Road construction, maintenance, public buildings, tender allocations, and bridge repairs.',
    active: true,
    cpioName: 'Er. Sunita Verma',
    cpioEmail: 'cpio.pwd@gov.in',
    avgProcessingDays: 18
  },
  {
    departmentId: 'DEP-HLT',
    code: 'HLT',
    name: 'Department of Health & Family Welfare',
    description: 'Government hospitals, medical supplies, doctor availability, health schemes, and sanitation audits.',
    active: true,
    cpioName: 'Dr. Anand Kulkarni',
    cpioEmail: 'cpio.health@gov.in',
    avgProcessingDays: 10
  },
  {
    departmentId: 'DEP-TRN',
    code: 'TRN',
    name: 'Transport & Regional Transport Office (RTO)',
    description: 'Driving licences, vehicle registration, public bus routes, fare charts, and road safety permits.',
    active: true,
    cpioName: 'Shri Vikram Patil',
    cpioEmail: 'cpio.transport@gov.in',
    avgProcessingDays: 12
  },
  {
    departmentId: 'DEP-EDU',
    code: 'EDU',
    name: 'Department of School & Higher Education',
    description: 'Scholarship distribution, school infrastructure, teacher allocation, and degree verification.',
    active: true,
    cpioName: 'Mrs. Meenakshi Rao',
    cpioEmail: 'cpio.education@gov.in',
    avgProcessingDays: 15
  },
  {
    departmentId: 'DEP-HOM',
    code: 'HOM',
    name: 'Home Department & Public Order',
    description: 'Police station records, FIR status guidelines, security clearances, and law & order oversight.',
    active: true,
    cpioName: 'Shri Arvind Gupta',
    cpioEmail: 'cpio.home@gov.in',
    avgProcessingDays: 20
  },
  {
    departmentId: 'DEP-ENV',
    code: 'ENV',
    name: 'Department of Environment & Forests',
    description: 'Pollution control clearances, tree cutting NOCs, industrial emission data, and forest reserves.',
    active: true,
    cpioName: 'Dr. Priya Nair',
    cpioEmail: 'cpio.environment@gov.in',
    avgProcessingDays: 22
  },
  {
    departmentId: 'DEP-WTR',
    code: 'WTR',
    name: 'Department of Water Supply & Sewage',
    description: 'Municipal water pipeline connections, water quality testing logs, and sewage line complaints.',
    active: true,
    cpioName: 'Shri Suresh Deshmukh',
    cpioEmail: 'cpio.water@gov.in',
    avgProcessingDays: 11
  }
];

// Pre-seeded Demo Users
export const DEMO_USERS = [
  {
    uid: 'user-citizen-01',
    name: 'Aarav Patel',
    email: 'citizen@rtiblackhole.gov.in',
    role: 'citizen',
    phone: '+91 98765 43210',
    createdAt: '2026-01-15T09:30:00Z'
  },
  {
    uid: 'user-clerk-01',
    name: 'Ramesh Kumar (RTI Routing Officer)',
    email: 'clerk@rtiblackhole.gov.in',
    role: 'clerk',
    departmentId: 'CENTRAL-ROUTING-CELL',
    createdAt: '2025-11-01T10:00:00Z'
  },
  {
    uid: 'user-cpio-rev',
    name: 'Rajesh Sharma (CPIO Revenue)',
    email: 'cpio.rev@rtiblackhole.gov.in',
    role: 'department',
    departmentId: 'DEP-REV',
    createdAt: '2025-12-10T11:00:00Z'
  },
  {
    uid: 'user-admin-01',
    name: 'System Administrator',
    email: 'admin@rtiblackhole.gov.in',
    role: 'admin',
    createdAt: '2025-10-01T08:00:00Z'
  }
];

// Initial Realistic Pre-seeded RTI Applications
export const INITIAL_APPLICATIONS = [
  {
    applicationId: 'RTI-2026-0891',
    citizenUid: 'user-citizen-01',
    applicantName: 'Aarav Patel',
    subject: 'Delay in Land Mutation and Title Deed Update for Survey No. 42/3',
    description: 'I applied for land mutation under Survey No. 42/3 in Haveli Taluka on 12th November 2025. Despite completing all document verifications and paying official fees, the mutation entry has not been updated in the 7/12 extract. Please provide certified copies of processing notes and the name of the official responsible for the delay.',
    language: 'English',
    aiRecommendation: {
      departmentId: 'DEP-REV',
      departmentName: 'Department of Revenue & Land Records',
      confidenceScore: 0.94,
      status: 'High Confidence',
      reasoning: 'The query specifically requests 7/12 extracts, land mutation records, and survey number filings, which fall exclusively under Revenue Department purview.',
      alternativeDepartments: [
        { departmentId: 'DEP-PWD', name: 'Public Works & Infrastructure', confidenceScore: 0.04 }
      ]
    },
    humanReviewRequired: false,
    assignedDepartment: 'DEP-REV',
    assignedClerk: 'user-clerk-01',
    status: 'Responded',
    timeline: [
      { step: 'Submitted', timestamp: '2026-02-10T10:15:00Z', note: 'RTI application submitted by citizen.' },
      { step: 'AI Analysis', timestamp: '2026-02-10T10:15:05Z', note: 'AI classified with 94% confidence: Department of Revenue.' },
      { step: 'Clerk Review', timestamp: '2026-02-10T11:30:00Z', note: 'Auto-verified by Routing Officer Ramesh Kumar.' },
      { step: 'Routed', timestamp: '2026-02-10T11:35:00Z', note: 'Forwarded to CPIO, Revenue Department.' },
      { step: 'Department Processing', timestamp: '2026-02-12T09:00:00Z', note: 'Under investigation by Assistant Land Records Inspector.' },
      { step: 'Responded', timestamp: '2026-02-24T14:20:00Z', note: 'CPIO submitted formal response and certified inspection report.' }
    ],
    response: {
      respondedAt: '2026-02-24T14:20:00Z',
      cpioName: 'Shri Rajesh Sharma',
      summary: 'The mutation file was delayed due to missing verification from the Sub-Registrar office. Mutation entry #1042 has now been approved and updated in the digital portal on 22nd Feb 2026.',
      attachmentUrl: 'https://example.gov.in/docs/RTI-2026-0891-Response.pdf',
      remarks: 'Certified copy of 7/12 extract attached with official stamp.'
    },
    appealInfo: {
      firstAppellateAuthority: 'Additional Collector (Revenue), District Collectorate',
      appealDeadlineDays: 30,
      eligibleForAppeal: true,
      suggestedGrounds: 'If the provided documents are incomplete or if the 7/12 extract is not received in hard copy.'
    },
    createdAt: '2026-02-10T10:15:00Z',
    updatedAt: '2026-02-24T14:20:00Z'
  },
  {
    applicationId: 'RTI-2026-0924',
    citizenUid: 'user-citizen-01',
    applicantName: 'Aarav Patel',
    subject: 'Unsafe Potholes and Open Sewage Line near Primary Health Centre Road',
    description: 'The road leading to Municipal PHC in Sector 4 has major potholes and an overflowing sewage drain. This is causing accidents and health hazards. Requesting inspection logs of road repair tenders and drainage maintenance records for 2025-2026.',
    language: 'English',
    aiRecommendation: {
      departmentId: 'DEP-PWD',
      departmentName: 'Public Works & Infrastructure (PWD)',
      confidenceScore: 0.51,
      status: 'Human Review Required',
      reasoning: 'The application contains keywords relating to both Road Construction (PWD) and Sewage Drainage (Water & Sanitation Dept). Confidence is 51% (Ambiguous). Human Clerk intervention required.',
      alternativeDepartments: [
        { departmentId: 'DEP-WTR', name: 'Department of Water Supply & Sewage', confidenceScore: 0.43 },
        { departmentId: 'DEP-HLT', name: 'Department of Health & Family Welfare', confidenceScore: 0.06 }
      ]
    },
    humanReviewRequired: true,
    assignedDepartment: null,
    assignedClerk: null,
    status: 'Pending Review',
    timeline: [
      { step: 'Submitted', timestamp: '2026-03-01T14:00:00Z', note: 'RTI application submitted by citizen.' },
      { step: 'AI Analysis', timestamp: '2026-03-01T14:00:04Z', note: 'AI detected ambiguity (51% PWD / 43% Water & Sewage). Flagged for Human Review.' }
    ],
    response: null,
    appealInfo: null,
    createdAt: '2026-03-01T14:00:00Z',
    updatedAt: '2026-03-01T14:00:04Z'
  },
  {
    applicationId: 'RTI-2026-0940',
    citizenUid: 'user-citizen-01',
    applicantName: 'Aarav Patel',
    subject: 'Status of Electric Bus Frequency and Fare Slab Notification on Route 302',
    description: 'Please provide official copies of the notification regarding revised fare slabs for electric city buses on Route 302, and daily bus frequency logs for January 2026.',
    language: 'English',
    aiRecommendation: {
      departmentId: 'DEP-TRN',
      departmentName: 'Transport & Regional Transport Office (RTO)',
      confidenceScore: 0.91,
      status: 'High Confidence',
      reasoning: 'Queries regarding city bus frequency and fare tariffs fall under Transport Department jurisdiction.',
      alternativeDepartments: []
    },
    humanReviewRequired: false,
    assignedDepartment: 'DEP-TRN',
    assignedClerk: 'user-clerk-01',
    status: 'In Progress',
    timeline: [
      { step: 'Submitted', timestamp: '2026-03-05T11:00:00Z', note: 'Application filed.' },
      { step: 'AI Analysis', timestamp: '2026-03-05T11:00:03Z', note: 'Classified: Transport Department (91%).' },
      { step: 'Clerk Review', timestamp: '2026-03-05T12:00:00Z', note: 'Verified by Clerk.' },
      { step: 'Routed', timestamp: '2026-03-05T12:05:00Z', note: 'Routed to Transport CPIO.' },
      { step: 'Department Processing', timestamp: '2026-03-06T10:00:00Z', note: 'CPIO compiling bus log sheets.' }
    ],
    response: null,
    appealInfo: null,
    createdAt: '2026-03-05T11:00:00Z',
    updatedAt: '2026-03-06T10:00:00Z'
  }
];

// Helper functions for LocalStorage persistence fallback
const DB_KEYS = {
  APPLICATIONS: 'rti_black_hole_applications',
  USERS: 'rti_black_hole_users',
  DEPARTMENTS: 'rti_black_hole_departments',
  CURRENT_USER: 'rti_black_hole_current_user'
};

export const initializeLocalStore = () => {
  if (!localStorage.getItem(DB_KEYS.APPLICATIONS)) {
    localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(INITIAL_APPLICATIONS));
  }
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(DEMO_USERS));
  }
  if (!localStorage.getItem(DB_KEYS.DEPARTMENTS)) {
    localStorage.setItem(DB_KEYS.DEPARTMENTS, JSON.stringify(INITIAL_DEPARTMENTS));
  }
};

export const getStoredApplications = () => {
  initializeLocalStore();
  return JSON.parse(localStorage.getItem(DB_KEYS.APPLICATIONS) || '[]');
};

export const saveStoredApplications = (apps) => {
  localStorage.setItem(DB_KEYS.APPLICATIONS, JSON.stringify(apps));
};

export const getStoredUsers = () => {
  initializeLocalStore();
  return JSON.parse(localStorage.getItem(DB_KEYS.USERS) || '[]');
};

export const saveStoredUsers = (users) => {
  localStorage.setItem(DB_KEYS.USERS, JSON.stringify(users));
};

export const getStoredDepartments = () => {
  initializeLocalStore();
  return JSON.parse(localStorage.getItem(DB_KEYS.DEPARTMENTS) || '[]');
};

export const saveStoredDepartments = (depts) => {
  localStorage.setItem(DB_KEYS.DEPARTMENTS, JSON.stringify(depts));
};
