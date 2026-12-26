/* ==========================================================================
   UNIVERSITY PORTAL — Simulated Authentication & Role Authorization
   ========================================================================== */

const AUTH_SESSION_KEY = 'up_session_v1';
const AUTH_PROFILE_PREFIX = 'up_profile_v1_';

const DEMO_ACCOUNTS = {
  student: {
    id: 'STU2026001',
    password: 'Student123',
    role: 'student',
    name: 'Elena Vance',
    email: 'elena.vance@universityportal.edu',
    department: 'Computer Science & Engineering',
    program: 'B.S. in Computer Science',
    academicYear: '3rd Year (Junior)',
    semester: 'Spring 2026',
    phone: '+1 (555) 234-8910',
    address: '420 University Ave, Apt 4B, Cambridge, MA',
    advisor: 'Dr. Marcus Sterling',
    redirect: 'dashboard.html'
  },
  teacher: {
    id: 'TCH2026001',
    password: 'Teacher123',
    role: 'teacher',
    name: 'Dr. Marcus Sterling',
    email: 'm.sterling@universityportal.edu',
    department: 'Computer Science & Engineering',
    title: 'Associate Professor',
    semester: 'Spring 2026',
    office: 'Gates Hall, Room 312',
    phone: '+1 (555) 892-1140',
    redirect: 'teacher-dashboard.html'
  },
  staff: {
    id: 'STF2026001',
    password: 'Staff123',
    role: 'staff',
    name: 'Claire Montgomery',
    email: 'c.montgomery@universityportal.edu',
    department: 'Office of the Registrar',
    title: 'Senior Academic Administrator',
    semester: 'Spring 2026',
    office: 'Administration Building, Suite 104',
    phone: '+1 (555) 410-7788',
    redirect: 'staff-dashboard.html'
  }
};

const ROLE_HOME = {
  student: 'dashboard.html',
  teacher: 'teacher-dashboard.html',
  staff: 'staff-dashboard.html'
};

function getSavedProfile(role) {
  const base = DEMO_ACCOUNTS[role];
  if (!base) return null;
  try {
    const raw = localStorage.getItem(AUTH_PROFILE_PREFIX + role);
    if (!raw) return { ...base };
    return { ...base, ...JSON.parse(raw) };
  } catch {
    return { ...base };
  }
}

function saveUserProfile(role, updates) {
  const current = getSavedProfile(role);
  if (!current) return null;
  const merged = { ...current, ...updates };
  // Never overwrite immutable identifiers
  merged.id = current.id;
  merged.role = current.role;
  localStorage.setItem(AUTH_PROFILE_PREFIX + role, JSON.stringify(merged));

  const session = getSession();
  if (session && session.role === role) {
    const updatedSession = { ...session, ...merged };
    delete updatedSession.password;
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(updatedSession));
  }
  return merged;
}

function login(role, userId, password, remember = false) {
  const isPt = !window.PortalI18n || window.PortalI18n.getLang() === 'pt';
  const account = DEMO_ACCOUNTS[role];
  if (!account) {
    return { ok: false, error: isPt ? 'Selecione um tipo de conta válido.' : 'Please select a valid portal role.' };
  }
  const cleanId = (userId || '').trim().toUpperCase();
  if (!cleanId || !password) {
    return { ok: false, error: isPt ? 'Introduza o seu N.º de identificação e palavra-passe.' : 'Please enter both your ID and password.' };
  }
  if (cleanId !== account.id || password !== account.password) {
    return {
      ok: false,
      error: isPt
        ? 'Credenciais inválidas. Verifique o N.º e a palavra-passe da conta de demonstração.'
        : `Invalid ${role} ID or password. Please check the demo credentials.`
    };
  }

  const profile = getSavedProfile(role);
  const sessionData = { ...profile, remember, loginAt: new Date().toISOString() };
  delete sessionData.password;

  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionData));
  return { ok: true, user: sessionData, redirect: ROLE_HOME[role] };
}

function getSession() {
  try {
    const raw = localStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.role || !ROLE_HOME[parsed.role]) return null;
    return parsed;
  } catch {
    return null;
  }
}

function logout() {
  localStorage.removeItem(AUTH_SESSION_KEY);
  window.location.href = 'index.html';
}

function requireAuth(allowedRoles = null) {
  const session = getSession();
  if (!session) {
    window.location.replace('index.html');
    return null;
  }
  if (Array.isArray(allowedRoles) && allowedRoles.length > 0 && !allowedRoles.includes(session.role)) {
    window.location.replace(ROLE_HOME[session.role] || 'index.html');
    return null;
  }
  return session;
}

function redirectIfAuthenticated() {
  const session = getSession();
  if (session && ROLE_HOME[session.role]) {
    window.location.replace(ROLE_HOME[session.role]);
    return true;
  }
  return false;
}

window.PortalAuth = {
  DEMO_ACCOUNTS,
  ROLE_HOME,
  login,
  logout,
  getSession,
  requireAuth,
  redirectIfAuthenticated,
  getSavedProfile,
  saveUserProfile
};
