/* ==========================================================================
   UNIVERSITY PORTAL — Shared Mock Data, State & Utilities
   ========================================================================== */

const PORTAL_DATA_KEY = 'up_portal_data_v1';
const THEME_KEY = 'up_theme_v1';

const DEFAULT_PORTAL_DATA = {
  student: {
    gpa: 3.84,
    gpaHistory: [3.55, 3.64, 3.72, 3.79, 3.84],
    semesters: ['Fall 2024', 'Spring 2025', 'Summer 2025', 'Fall 2025', 'Spring 2026'],
    courses: [
      {
        code: 'CS-301',
        name: 'Data Structures & Algorithms',
        professor: 'Dr. Marcus Sterling',
        credits: 4,
        progress: 78,
        grade: 'A',
        score: 93,
        attendanceAttended: 26,
        attendanceTotal: 28,
        room: 'Gates Hall 204',
        schedule: 'Mon, Wed • 09:00 - 10:30',
        color: '#526BFF',
        description: 'Advanced tree structures, graph algorithms, dynamic programming, and amortized complexity analysis.'
      },
      {
        code: 'CS-320',
        name: 'Operating Systems',
        professor: 'Prof. Linnea Thorne',
        credits: 4,
        progress: 72,
        grade: 'A-',
        score: 90,
        attendanceAttended: 24,
        attendanceTotal: 27,
        room: 'Turing Lab 102',
        schedule: 'Tue, Thu • 10:45 - 12:15',
        color: '#7958E8',
        description: 'Process scheduling, concurrency, virtual memory management, file systems, and kernel architecture.'
      },
      {
        code: 'CS-345',
        name: 'Database Management Systems',
        professor: 'Dr. Aris Patel',
        credits: 3,
        progress: 85,
        grade: 'A',
        score: 95,
        attendanceAttended: 22,
        attendanceTotal: 23,
        room: 'Innovation Hub 305',
        schedule: 'Mon, Fri • 13:30 - 15:00',
        color: '#12B76A',
        description: 'Relational algebra, SQL optimization, transaction isolation, indexing, and distributed storage engines.'
      },
      {
        code: 'MATH-240',
        name: 'Linear Algebra & Optimization',
        professor: 'Dr. Helena Wu',
        credits: 3,
        progress: 68,
        grade: 'B+',
        score: 87,
        attendanceAttended: 20,
        attendanceTotal: 24,
        room: 'Euler Hall 118',
        schedule: 'Wed, Fri • 11:00 - 12:30',
        color: '#F79009',
        description: 'Vector spaces, eigenvalues, SVD, convex optimization, and numerical linear algebra applications.'
      },
      {
        code: 'ENG-210',
        name: 'Technical Communication',
        professor: 'Prof. Julian Brooks',
        credits: 2,
        progress: 90,
        grade: 'A',
        score: 96,
        attendanceAttended: 16,
        attendanceTotal: 16,
        room: 'Humanities 201',
        schedule: 'Thu • 14:00 - 15:30',
        color: '#0BA5EC',
        description: 'Research writing, technical documentation, engineering proposals, and executive presentations.'
      }
    ],
    assignments: [
      {
        id: 'ASG-101',
        title: 'Red-Black Tree & Graph Traversal Lab',
        courseCode: 'CS-301',
        courseName: 'Data Structures & Algorithms',
        dueDate: '2026-12-30',
        priority: 'high',
        status: 'pending',
        description: 'Implement a balanced Red-Black tree and Dijkstra shortest-path solver with unit benchmarks.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-102',
        title: 'POSIX Thread Synchronization',
        courseCode: 'CS-320',
        courseName: 'Operating Systems',
        dueDate: '2027-01-03',
        priority: 'high',
        status: 'pending',
        description: 'Build a deadlock-free producer-consumer scheduler using mutexes and condition variables.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-103',
        title: 'Query Planner & B+ Tree Indexing',
        courseCode: 'CS-345',
        courseName: 'Database Management Systems',
        dueDate: '2027-01-07',
        priority: 'medium',
        status: 'pending',
        description: 'Analyze query execution plans and benchmark B+ tree index lookups on 1M synthetic records.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-104',
        title: 'Singular Value Decomposition Essay',
        courseCode: 'MATH-240',
        courseName: 'Linear Algebra & Optimization',
        dueDate: '2026-12-18',
        priority: 'low',
        status: 'submitted',
        description: 'Apply SVD for low-rank image compression and report Frobenius norm reconstruction error.',
        submittedAt: '2026-12-17',
        submissionNote: 'Uploaded PDF report and Python notebook.'
      },
      {
        id: 'ASG-105',
        title: 'System Architecture Whitepaper',
        courseCode: 'ENG-210',
        courseName: 'Technical Communication',
        dueDate: '2026-12-12',
        priority: 'medium',
        status: 'submitted',
        description: 'Draft a 6-page technical architecture specification for a campus-wide identity platform.',
        submittedAt: '2026-12-11',
        submissionNote: 'Final PDF submitted.'
      }
    ],
    fees: {
      totalTuition: 18500,
      amountPaid: 14200,
      nextDueDate: '2027-01-15',
      transactions: [
        { id: 'INV-2026-089', date: '2026-08-20', desc: 'Fall/Spring Tuition Installment #1', amount: 9500, method: 'ACH Bank Transfer', status: 'paid' },
        { id: 'INV-2026-142', date: '2026-10-15', desc: 'Laboratory & Computing Fee', amount: 1200, method: 'Visa •••• 4821', status: 'paid' },
        { id: 'INV-2026-210', date: '2026-11-28', desc: 'Tuition Installment #2', amount: 3500, method: 'ACH Bank Transfer', status: 'paid' },
        { id: 'INV-2026-304', date: '2027-01-15', desc: 'Spring 2026 Final Balance', amount: 4300, method: 'Pending', status: 'pending' }
      ]
    },
    documents: [
      { id: 'DOC-01', title: 'Official Academic Transcript (2024-2026)', category: 'Transcript', date: '2026-12-15', size: '420 KB', status: 'Verified' },
      { id: 'DOC-02', title: 'Spring 2026 Enrollment Verification Certificate', category: 'Certificate', date: '2026-12-01', size: '215 KB', status: 'Verified' },
      { id: 'DOC-03', title: 'Tuition Payment Receipt — Q4 2026', category: 'Fee Receipt', date: '2026-11-28', size: '180 KB', status: 'Verified' },
      { id: 'DOC-04', title: 'Final Examination Admit Card — Spring 2026', category: 'Examination', date: '2026-12-20', size: '310 KB', status: 'Ready' },
      { id: 'DOC-05', title: 'Internship Credit Approval Form', category: 'University Form', date: '2026-11-10', size: '145 KB', status: 'Template' }
    ]
  },

  teacher: {
    courses: [
      { code: 'CS-301', section: 'Sec A', name: 'Data Structures & Algorithms', studentsCount: 42, room: 'Gates Hall 204', schedule: 'Mon, Wed • 09:00 - 10:30', avgAttendance: 93, avgGrade: 88, description: 'Core algorithms, balanced trees, and graph theory.' },
      { code: 'CS-410', section: 'Sec B', name: 'Distributed Systems', studentsCount: 34, room: 'Turing Lab 201', schedule: 'Tue, Thu • 13:00 - 14:30', avgAttendance: 91, avgGrade: 85, description: 'Consensus protocols (Raft/Paxos), replication, and fault tolerance.' },
      { code: 'CS-205', section: 'Sec A', name: 'Discrete Mathematics', studentsCount: 56, room: 'Euler Hall 105', schedule: 'Mon, Fri • 11:00 - 12:30', avgAttendance: 89, avgGrade: 82, description: 'Logic, proofs, combinatorics, and discrete probability.' }
    ],
    students: [
      { id: 'STU2026001', name: 'Elena Vance', dept: 'Computer Science', courses: ['CS-301', 'CS-410'], attendance: 94, gpa: 3.84, email: 'elena.vance@universityportal.edu', status: 'present' },
      { id: 'STU2026002', name: 'Liam O\'Connor', dept: 'Computer Science', courses: ['CS-301', 'CS-205'], attendance: 88, gpa: 3.52, email: 'liam.oconnor@universityportal.edu', status: 'present' },
      { id: 'STU2026003', name: 'Sophia Chen', dept: 'Software Engineering', courses: ['CS-301', 'CS-410'], attendance: 97, gpa: 3.95, email: 'sophia.chen@universityportal.edu', status: 'present' },
      { id: 'STU2026004', name: 'Noah Al-Mansoor', dept: 'Data Science', courses: ['CS-301', 'CS-205'], attendance: 79, gpa: 3.18, email: 'noah.almansoor@universityportal.edu', status: 'absent' },
      { id: 'STU2026005', name: 'Maya Lin', dept: 'Computer Science', courses: ['CS-410', 'CS-205'], attendance: 92, gpa: 3.74, email: 'maya.lin@universityportal.edu', status: 'present' },
      { id: 'STU2026006', name: 'Ethan Morales', dept: 'Computer Engineering', courses: ['CS-301', 'CS-410'], attendance: 85, gpa: 3.41, email: 'ethan.morales@universityportal.edu', status: 'late' }
    ],
    assignments: [
      { id: 'TA-01', title: 'Red-Black Tree & Graph Traversal Lab', courseCode: 'CS-301', dueDate: '2026-12-30', submittedCount: 34, totalCount: 42, status: 'Active', description: 'Implement balanced Red-Black tree and Dijkstra solver.' },
      { id: 'TA-02', title: 'Raft Leader Election Simulation', courseCode: 'CS-410', dueDate: '2027-01-05', submittedCount: 21, totalCount: 34, status: 'Active', description: 'Simulate network partitions and leader election in Go or Python.' },
      { id: 'TA-03', title: 'Graph Coloring & Induction Proof Set', courseCode: 'CS-205', dueDate: '2026-12-20', submittedCount: 54, totalCount: 56, status: 'Grading', description: 'Complete problem set #5 on structural induction and planar graphs.' }
    ],
    submissions: [
      { id: 'SUB-01', studentId: 'STU2026001', studentName: 'Elena Vance', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-26', status: 'Graded', marks: 94, feedback: 'Clean implementation and thorough complexity benchmarks.' },
      { id: 'SUB-02', studentId: 'STU2026003', studentName: 'Sophia Chen', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-25', status: 'Pending', marks: null, feedback: '' },
      { id: 'SUB-03', studentId: 'STU2026002', studentName: 'Liam O\'Connor', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-26', status: 'Pending', marks: null, feedback: '' },
      { id: 'SUB-04', studentId: 'STU2026005', studentName: 'Maya Lin', courseCode: 'CS-410', assignmentId: 'TA-02', submittedAt: '2026-12-26', status: 'Pending', marks: null, feedback: '' },
      { id: 'SUB-05', studentId: 'STU2026006', studentName: 'Ethan Morales', courseCode: 'CS-410', assignmentId: 'TA-02', submittedAt: '2026-12-24', status: 'Graded', marks: 86, feedback: 'Good handling of split-vote edge cases.' }
    ]
  },

  staff: {
    studentRecords: [
      { id: 'STU2026001', name: 'Elena Vance', dept: 'Computer Science', year: '3rd Year', gpa: 3.84, enrollment: 'Active', feesStatus: 'Partial' },
      { id: 'STU2026002', name: 'Liam O\'Connor', dept: 'Computer Science', year: '2nd Year', gpa: 3.52, enrollment: 'Active', feesStatus: 'Paid' },
      { id: 'STU2026003', name: 'Sophia Chen', dept: 'Software Engineering', year: '3rd Year', gpa: 3.95, enrollment: 'Active', feesStatus: 'Paid' },
      { id: 'STU2026004', name: 'Noah Al-Mansoor', dept: 'Data Science', year: '2nd Year', gpa: 3.18, enrollment: 'Probation', feesStatus: 'Overdue' },
      { id: 'STU2026005', name: 'Maya Lin', dept: 'Computer Science', year: '4th Year', gpa: 3.74, enrollment: 'Active', feesStatus: 'Paid' },
      { id: 'STU2026006', name: 'Ethan Morales', dept: 'Computer Engineering', year: '3rd Year', gpa: 3.41, enrollment: 'Active', feesStatus: 'Paid' }
    ],
    serviceRequests: [
      { id: 'REQ-401', studentName: 'Elena Vance', studentId: 'STU2026001', type: 'Official Transcript Request', priority: 'high', date: '2026-12-26', status: 'Pending', notes: 'Needed for summer research fellowship application.' },
      { id: 'REQ-402', studentName: 'Liam O\'Connor', studentId: 'STU2026002', type: 'Enrollment Verification Letter', priority: 'medium', date: '2026-12-25', status: 'In Review', notes: 'Required for student housing renewal.' },
      { id: 'REQ-403', studentName: 'Noah Al-Mansoor', studentId: 'STU2026004', type: 'Tuition Installment Extension', priority: 'high', date: '2026-12-24', status: 'Pending', notes: 'Requesting 14-day extension on Spring balance.' },
      { id: 'REQ-404', studentName: 'Sophia Chen', studentId: 'STU2026003', type: 'Course Add/Drop Override', priority: 'low', date: '2026-12-22', status: 'Completed', notes: 'Approved by CS department chair.' }
    ],
    directory: [
      { id: 'STF2026001', name: 'Claire Montgomery', dept: 'Office of the Registrar', title: 'Senior Academic Administrator', email: 'c.montgomery@universityportal.edu', phone: '+1 (555) 410-7788', office: 'Admin Bldg 104' },
      { id: 'STF2026002', name: 'David Harrison', dept: 'Student Financial Services', title: 'Bursar & Billing Lead', email: 'd.harrison@universityportal.edu', phone: '+1 (555) 410-7812', office: 'Admin Bldg 202' },
      { id: 'STF2026003', name: 'Priya Nair', dept: 'Admissions & Records', title: 'Admissions Coordinator', email: 'p.nair@universityportal.edu', phone: '+1 (555) 410-7904', office: 'Welcome Center 110' },
      { id: 'STF2026004', name: 'Robert Vance', dept: 'Campus IT & Security', title: 'Systems Operations Manager', email: 'r.vance@universityportal.edu', phone: '+1 (555) 410-8022', office: 'Tech Hub 108' },
      { id: 'STF2026005', name: 'Hannah Abbott', dept: 'Student Affairs', title: 'Student Support Specialist', email: 'h.abbott@universityportal.edu', phone: '+1 (555) 410-8115', office: 'Student Union 214' },
      { id: 'TCH2026001', name: 'Dr. Marcus Sterling', dept: 'Computer Science', title: 'Associate Professor', email: 'm.sterling@universityportal.edu', phone: '+1 (555) 892-1140', office: 'Gates Hall 312' }
    ],
    tasks: [
      { id: 'TSK-901', title: 'Approve Spring 2026 Course Roster Updates', category: 'Document Approval', priority: 'high', due: '2026-12-28', status: 'Pending', requester: 'Dr. Marcus Sterling' },
      { id: 'TSK-902', title: 'Verify Graduation Audit — Class of 2026', category: 'Administrative Task', priority: 'high', due: '2026-12-30', status: 'Pending', requester: 'Registrar Office' },
      { id: 'TSK-903', title: 'Sign Enrollment Certificate Batch #14', category: 'Request Approval', priority: 'medium', due: '2026-12-29', status: 'Pending', requester: 'Admissions' },
      { id: 'TSK-904', title: 'Archive Fall 2025 Examination Scripts', category: 'Administrative Task', priority: 'low', due: '2026-12-20', status: 'Completed', requester: 'Exam Board' }
    ],
    documents: [
      { id: 'SDOC-01', title: 'Spring 2026 Academic Calendar & Policy Manual', category: 'Policy', date: '2026-12-01', size: '1.2 MB', status: 'Published' },
      { id: 'SDOC-02', title: 'Student Enrollment Statistics Report — Q4 2026', category: 'Report', date: '2026-12-18', size: '840 KB', status: 'Approved' },
      { id: 'SDOC-03', title: 'Faculty Onboarding & Compliance Checklist', category: 'HR Form', date: '2026-11-22', size: '310 KB', status: 'Published' },
      { id: 'SDOC-04', title: 'Financial Aid Disbursement Ledger', category: 'Finance', date: '2026-12-19', size: '640 KB', status: 'Pending Sign-off' }
    ]
  },

  announcements: [
    {
      id: 'ANN-01',
      title: 'Spring 2026 Final Examination Schedule Published',
      category: 'Examination',
      audience: 'All Roles',
      date: '2026-12-26',
      author: 'Office of the Registrar',
      body: 'The finalized Spring 2026 examination timetable is now available. Students should download their admit cards from the Documents section at least 48 hours before their first exam.',
      read: false
    },
    {
      id: 'ANN-02',
      title: 'CS-301 Guest Lecture: Scalable Graph Engines',
      category: 'Course',
      audience: 'Computer Science',
      date: '2026-12-24',
      author: 'Dr. Marcus Sterling',
      body: 'Join us in Gates Hall 204 this Wednesday at 10:30 AM for a special industry seminar on distributed graph processing.',
      read: false
    },
    {
      id: 'ANN-03',
      title: 'Campus Library Extended Winter Hours',
      category: 'University',
      audience: 'All Roles',
      date: '2026-12-21',
      author: 'University Administration',
      body: 'Main Library and Turing Study Commons will remain open 24/7 through January 20 to support finals preparation.',
      read: true
    },
    {
      id: 'ANN-04',
      title: 'Tuition Balance Deadline Reminder — Jan 15',
      category: 'Deadline',
      audience: 'Students & Staff',
      date: '2026-12-19',
      author: 'Student Financial Services',
      body: 'Please ensure all remaining Spring 2026 tuition balances or approved installment plans are settled by January 15, 2027.',
      read: true
    }
  ]
};

function getPortalData() {
  try {
    const raw = localStorage.getItem(PORTAL_DATA_KEY);
    if (!raw) {
      localStorage.setItem(PORTAL_DATA_KEY, JSON.stringify(DEFAULT_PORTAL_DATA));
      return JSON.parse(JSON.stringify(DEFAULT_PORTAL_DATA));
    }
    return JSON.parse(raw);
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_PORTAL_DATA));
  }
}

function savePortalData(data) {
  localStorage.setItem(PORTAL_DATA_KEY, JSON.stringify(data));
}

function getInitials(name) {
  if (!name) return 'UP';
  const parts = name.replace(/^(Dr\.|Prof\.)\s+/i, '').trim().split(/\s+/);
  return ((parts[0]?.[0] || '') + (parts[1]?.[0] || '')).toUpperCase() || 'UP';
}

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  const loc = (window.PortalI18n && window.PortalI18n.getLang() === 'pt') ? 'pt-PT' : 'en-US';
  return d.toLocaleDateString(loc, { month: 'short', day: 'numeric', year: 'numeric' });
}

function getTodayFormatted() {
  const loc = (window.PortalI18n && window.PortalI18n.getLang() === 'pt') ? 'pt-PT' : 'en-US';
  return new Date().toLocaleDateString(loc, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

function applyTheme(theme) {
  const chosen = theme || localStorage.getItem(THEME_KEY) || 'light';
  document.documentElement.setAttribute('data-theme', chosen);
  localStorage.setItem(THEME_KEY, chosen);
  return chosen;
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  return next;
}

// Apply theme immediately on load
applyTheme();

window.PortalData = {
  getPortalData,
  savePortalData,
  getInitials,
  formatDate,
  getTodayFormatted,
  applyTheme,
  toggleTheme
};
