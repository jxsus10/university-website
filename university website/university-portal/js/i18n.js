/* ==========================================================================
   UNIVERSITY PORTAL — Internationalization (PT-PT default & EN-US)
   ========================================================================== */
(function () {
const LANG_KEY = 'up_lang_v1';

const I18N_DICT = {
  pt: {
    // Brand & Common
    brand_name: 'UNIVERSIDADE',
    brand_sub: 'Portal de Gestão',
    brand_full: 'PORTAL UNIVERSITÁRIO',
    portal_sub: 'Gestão Académica e do Campus',
    search_placeholder: 'Pesquisar páginas, disciplinas ou registos...',
    no_matches: 'Sem resultados correspondentes.',
    notifications: 'Notificações',
    view_all: 'Ver tudo',
    my_profile: 'O Meu Perfil',
    preferences: 'Preferências',
    sign_out: 'Terminar Sessão',
    logout: 'Sair',
    language_label: 'Idioma',
    footer_copy: '© 2026 Portal Universitário • Plataforma Académica',
    theme_updated: 'Tema Atualizado',
    switched_to: 'Alterado para modo',
    support_desk: 'Apoio Técnico',
    support_msg: 'O suporte técnico e académico está disponível de seg. a sex., 08:00–18:00, em support@universityportal.edu.',
    close: 'Fechar',
    cancel: 'Cancelar',
    save: 'Guardar',
    edit: 'Editar',
    today: 'Hoje',
    print_schedule: 'Imprimir Horário',

    // Roles
    role_student: 'Estudante',
    role_teacher: 'Docente',
    role_staff: 'Funcionário',
    portal_student: 'Portal do Estudante',
    portal_teacher: 'Portal do Docente',
    portal_staff: 'Portal de Serviços',

    // Login Page
    hero_pill: 'Plataforma Unificada Primavera 2026',
    hero_title: 'Um espaço inteligente para estudantes, docentes e funcionários.',
    hero_desc: 'Aceda a disciplinas, assiduidade em tempo real, avaliações, avisos do campus e fluxos administrativos num único portal.',
    feat_student_desc: 'Média, disciplinas, horário e propinas',
    feat_teacher_desc: 'Turmas, assiduidade e avaliações',
    feat_staff_desc: 'Registos, pedidos e aprovações',
    login_title: 'Iniciar Sessão no Portal',
    login_subtitle: 'Selecione o seu tipo de conta para continuar',
    card_student_title: 'ESTUDANTE',
    card_student_desc: 'Informação académica e serviços',
    card_teacher_title: 'DOCENTE',
    card_teacher_desc: 'Turmas, assiduidade e notas',
    card_staff_title: 'FUNCIONÁRIO',
    card_staff_desc: 'Administração e pedidos',
    id_student: 'N.º de Estudante',
    id_teacher: 'N.º de Docente',
    id_staff: 'N.º de Funcionário',
    password: 'Palavra-passe',
    password_ph: 'Introduza a sua palavra-passe',
    remember_me: 'Manter sessão iniciada',
    forgot_password: 'Esqueceu a palavra-passe?',
    btn_login_student: 'Entrar no Portal do Estudante',
    btn_login_teacher: 'Entrar no Portal do Docente',
    btn_login_staff: 'Entrar no Portal de Serviços',
    demo_account: 'Conta de Demonstração',
    autofill: 'Preencher',
    reset_title: 'Repor Palavra-passe',
    reset_desc: 'Introduza o seu N.º Universitário ou e-mail institucional para receber uma ligação simulada de reposição.',
    reset_label: 'N.º Universitário ou E-mail',
    send_reset: 'Enviar Ligação',

    // Navigation Sections & Links
    sec_academic: 'Académico',
    sec_campus: 'Campus e Conta',
    sec_teaching: 'Docência',
    sec_directory: 'Diretório e Conta',
    sec_admin: 'Administração',
    sec_records: 'Registos e Conta',
    nav_dashboard: 'Painel Principal',
    nav_courses: 'Minhas Disciplinas',
    nav_timetable: 'Horário',
    nav_attendance: 'Assiduidade',
    nav_grades: 'Notas',
    nav_assignments: 'Trabalhos',
    nav_announcements: 'Avisos',
    nav_fees: 'Propinas e Pagamentos',
    nav_documents: 'Documentos',
    nav_profile: 'Perfil',
    nav_settings: 'Definições',
    nav_classes: 'Minhas Turmas',
    nav_stu_attendance: 'Assiduidade de Alunos',
    nav_grading: 'Avaliações',
    nav_stu_directory: 'Diretório de Alunos',
    nav_administration: 'Administração',
    nav_services: 'Serviços Académicos',
    nav_staff_directory: 'Diretório de Pessoal',
    nav_tasks: 'Tarefas e Aprovações',

    // Student Dashboard & Pages
    welcome_back: 'Bem-vindo(a) de volta',
    current_gpa: 'Média Atual (GPA)',
    attendance_rate: 'Taxa de Assiduidade',
    enrolled_courses: 'Disciplinas Inscritas',
    pending_assignments: 'Trabalhos Pendentes',
    gpa_progression: 'Evolução da Média',
    gpa_sub: 'Tendência por semestre',
    course_perf: 'Desempenho por Disciplina',
    course_perf_sub: 'Classificações atuais',
    today_schedule: 'Horário de Hoje',
    today_schedule_sub: 'Aulas em curso e próximas',
    full_timetable: 'Horário Completo',
    recent_announcements: 'Avisos Recentes',
    recent_announcements_sub: 'Atualizações da universidade e cursos',
    quick_actions: 'Ações Rápidas',
    quick_actions_sub: 'Acesso direto às ferramentas',
    att_overview: 'Resumo de Assiduidade',
    att_overview_sub: 'Presenças vs faltas',
    upcoming_deadlines: 'Próximos Prazos',
    upcoming_deadlines_sub: 'Trabalhos por entregar',
    all_tasks: 'Ver Todos',
    qa_view_grades: 'Ver Notas',
    qa_check_att: 'Ver Assiduidade',
    qa_view_tt: 'Ver Horário',
    qa_access_courses: 'Aceder a Disciplinas',
    qa_view_docs: 'Ver Documentos',
    qa_fees: 'Propinas e Pagamentos',

    // Courses
    courses_title: 'As Minhas Disciplinas',
    courses_sub: 'Disciplinas inscritas na Primavera 2026, progresso do programa e docentes.',
    courses_filter_ph: 'Filtrar por código, nome ou docente...',
    course_details: 'Detalhes',
    credits: 'Créditos',
    syllabus_progress: 'Progresso do Programa',
    view_course_asg: 'Ver Trabalhos da Disciplina',

    // Timetable
    tt_title: 'Horário Académico Semanal',
    tt_sub_student: 'Horário semanal de aulas teóricas e práticas (segunda a sábado).',
    tt_sub_teacher: 'O seu horário de lecionação da Primavera 2026.',

    // Attendance
    att_title: 'Registo de Assiduidade',
    att_sub: 'Acompanhe a assiduidade por disciplina, faltas e tendência mensal.',
    att_good: 'Situação Regular (Mínimo 75%)',
    att_overall: 'Assiduidade Global',
    att_attended: 'Aulas Assistidas',
    att_missed: 'Aulas Faltadas',
    att_total: 'Total Lecionadas',
    att_by_subject: 'Assiduidade por Disciplina',
    att_monthly: 'Tendência Mensal de Assiduidade',
    att_history: 'Histórico Recente de Assiduidade',

    // Grades
    grades_title: 'Notas e Histórico Escolar',
    grades_sub: 'Média acumulada, avaliações contínuas e comparação por semestre.',
    download_transcript: 'Descarregar Certificado',
    cgpa: 'Média Acumulada',
    sem_gpa: 'Média do Semestre',
    credits_completed: 'Créditos Concluídos',
    avg_score: 'Nota Média',
    grades_breakdown: 'Detalhe de Avaliação por Disciplina',

    // Assignments
    asg_title: 'Trabalhos Académicos',
    asg_sub: 'Gerir trabalhos pendentes, consultar prazos e submeter entregas.',
    filter_all: 'Todos',
    filter_pending: 'Pendentes',
    filter_submitted: 'Submetidos',
    submit_work: 'Submeter Trabalho',
    completed: 'Concluído',
    confirm_submission: 'Confirmar Submissão',

    // Announcements
    ann_title: 'Avisos Universitários',
    ann_sub: 'Comunicados oficiais, avisos de exames e prazos académicos.',
    mark_all_read: 'Marcar Tudo como Lido',
    post_notice: 'Publicar Aviso',
    mark_read: 'Marcar como Lido',
    read_badge: 'Lido',
    unread_badge: 'Por ler',

    // Fees
    fees_title: 'Propinas e Pagamentos',
    fees_sub: 'Resumo financeiro, histórico de prestações e próximos prazos.',
    total_tuition: 'Total de Propinas',
    amount_paid: 'Valor Pago',
    outstanding_bal: 'Saldo em Dívida',
    next_deadline: 'Próximo Prazo',
    payment_history: 'Histórico de Pagamentos e Faturas',

    // Documents
    docs_title: 'Documentos e Certificados',
    docs_sub: 'Pré-visualize e descarregue registos académicos e administrativos.',
    preview: 'Pré-visualizar',
    download: 'Descarregar',

    // Profile & Settings
    profile_title: 'Perfil da Conta',
    profile_sub: 'Consulte e atualize os seus dados pessoais e institucionais.',
    save_profile: 'Guardar Alterações',
    settings_title: 'Definições do Portal',
    settings_sub: 'Personalize a aparência, idioma e dados de demonstração.',
    appearance_layout: 'Aparência e Disposição',
    color_theme: 'Tema de Cores',
    light: 'Claro',
    dark: 'Escuro',
    compact_sidebar: 'Barra Lateral Compacta',
    toggle: 'Alternar',
    reset_demo: 'Repor Dados Demo',
    reset_btn: 'Repor Dados',

    // Teacher Portal
    t_assigned_courses: 'Disciplinas Atribuídas',
    t_total_students: 'Total de Estudantes',
    t_classes_sched: 'Aulas Agendadas',
    t_pending_grade: 'Por Avaliar',
    t_take_att: 'Registar Assiduidade',
    t_grade_subs: 'Avaliar Submissões',
    t_manage_asg: 'Gerir Trabalhos',
    t_view_students: 'Ver Estudantes',
    t_classes_title: 'As Minhas Turmas',
    t_classes_sub: 'Disciplinas atribuídas, turmas, n.º de alunos e salas.',
    t_att_title: 'Assiduidade dos Estudantes',
    t_att_sub: 'Registe presenças diárias por disciplina.',
    t_save_att: 'Guardar Assiduidade',
    t_asg_title: 'Gestão de Trabalhos',
    t_asg_sub: 'Crie, edite e acompanhe trabalhos das suas turmas.',
    t_create_asg: 'Criar Trabalho',
    t_grading_title: 'Avaliação de Submissões',
    t_grading_sub: 'Reveja entregas, atribua notas e publique comentários.',
    t_dir_title: 'Diretório de Estudantes',
    t_dir_sub: 'Pesquise estudantes inscritos, assiduidade e média.',

    // Staff Portal
    s_total_records: 'Total de Registos',
    s_pending_reqs: 'Pedidos Pendentes',
    s_pending_tasks: 'Tarefas Pendentes',
    s_docs_approval: 'Docs por Aprovar',
    s_admin_title: 'Administração Universitária',
    s_admin_sub: 'Registo pesquisável de estudantes, estados de matrícula e propinas.',
    s_services_title: 'Serviços Académicos e Pedidos',
    s_services_sub: 'Gerir pedidos de certificados, declarações e atualizações de estado.',
    s_dir_title: 'Diretório de Pessoal e Docentes',
    s_dir_sub: 'Consulte colaboradores administrativos, departamentos e contactos.',
    s_tasks_title: 'Tarefas e Aprovações',
    s_tasks_sub: 'Aprove, rejeite ou conclua processos administrativos pendentes.',
    approve: 'Aprovar',
    reject: 'Rejeitar',
    reopen: 'Reabrir'
  },

  en: {
    brand_name: 'UNIVERSITY',
    brand_sub: 'Management Portal',
    brand_full: 'UNIVERSITY PORTAL',
    portal_sub: 'Academic & Campus Management',
    search_placeholder: 'Search pages, courses, or records...',
    no_matches: 'No matching pages found.',
    notifications: 'Notifications',
    view_all: 'View all',
    my_profile: 'My Profile',
    preferences: 'Preferences',
    sign_out: 'Sign Out',
    logout: 'Logout',
    language_label: 'Language',
    footer_copy: '© 2026 University Portal • Academic Management Platform',
    theme_updated: 'Theme Updated',
    switched_to: 'Switched to',
    support_desk: 'Support Desk',
    support_msg: 'IT & Academic Helpdesk is available Mon–Fri, 8:00 AM – 6:00 PM at support@universityportal.edu.',
    close: 'Close',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    today: 'Today',
    print_schedule: 'Print Schedule',

    role_student: 'Student',
    role_teacher: 'Teacher',
    role_staff: 'Staff',
    portal_student: 'Student Portal',
    portal_teacher: 'Teacher Portal',
    portal_staff: 'Staff Portal',

    hero_pill: 'Spring 2026 Unified Platform',
    hero_title: 'One intelligent workspace for students, faculty & staff.',
    hero_desc: 'Access courses, real-time attendance, academic grading, campus announcements, and administrative workflows in a single streamlined portal.',
    feat_student_desc: 'GPA, courses, timetable & fees',
    feat_teacher_desc: 'Classes, attendance & grading',
    feat_staff_desc: 'Records, services & approvals',
    login_title: 'Sign in to Portal',
    login_subtitle: 'Select your account type to continue',
    card_student_title: 'STUDENT',
    card_student_desc: 'Academic info & student services',
    card_teacher_title: 'TEACHER',
    card_teacher_desc: 'Classes, attendance & grading',
    card_staff_title: 'STAFF',
    card_staff_desc: 'Administration & requests',
    id_student: 'Student ID',
    id_teacher: 'Teacher ID',
    id_staff: 'Staff ID',
    password: 'Password',
    password_ph: 'Enter your password',
    remember_me: 'Remember me',
    forgot_password: 'Forgot password?',
    btn_login_student: 'Sign in to Student Portal',
    btn_login_teacher: 'Sign in to Teacher Portal',
    btn_login_staff: 'Sign in to Staff Portal',
    demo_account: 'Demo Account',
    autofill: 'Auto-fill',
    reset_title: 'Reset Portal Password',
    reset_desc: 'Enter your University ID or institutional email to receive a simulated password reset link.',
    reset_label: 'University ID or Email',
    send_reset: 'Send Reset Link',

    sec_academic: 'Academic',
    sec_campus: 'Campus & Account',
    sec_teaching: 'Teaching',
    sec_directory: 'Directory & Account',
    sec_admin: 'Administration',
    sec_records: 'Records & Account',
    nav_dashboard: 'Dashboard',
    nav_courses: 'My Courses',
    nav_timetable: 'Timetable',
    nav_attendance: 'Attendance',
    nav_grades: 'Grades',
    nav_assignments: 'Assignments',
    nav_announcements: 'Announcements',
    nav_fees: 'Fees & Payments',
    nav_documents: 'Documents',
    nav_profile: 'Profile',
    nav_settings: 'Settings',
    nav_classes: 'My Classes',
    nav_stu_attendance: 'Student Attendance',
    nav_grading: 'Grading',
    nav_stu_directory: 'Student Directory',
    nav_administration: 'Administration',
    nav_services: 'Student Services',
    nav_staff_directory: 'Staff Directory',
    nav_tasks: 'Tasks & Approvals',

    welcome_back: 'Welcome back',
    current_gpa: 'Current GPA',
    attendance_rate: 'Attendance Rate',
    enrolled_courses: 'Enrolled Courses',
    pending_assignments: 'Pending Assignments',
    gpa_progression: 'GPA Progression',
    gpa_sub: 'Semester-over-semester trend',
    course_perf: 'Course Performance',
    course_perf_sub: 'Current assessment scores',
    today_schedule: "Today's Schedule",
    today_schedule_sub: 'Live and upcoming lectures',
    full_timetable: 'Full Timetable',
    recent_announcements: 'Recent Announcements',
    recent_announcements_sub: 'University & course updates',
    quick_actions: 'Quick Actions',
    quick_actions_sub: 'Jump to key student tools',
    att_overview: 'Attendance Overview',
    att_overview_sub: 'Present vs missed sessions',
    upcoming_deadlines: 'Upcoming Deadlines',
    upcoming_deadlines_sub: 'Pending coursework',
    all_tasks: 'All Tasks',
    qa_view_grades: 'View Grades',
    qa_check_att: 'Check Attendance',
    qa_view_tt: 'View Timetable',
    qa_access_courses: 'Access Courses',
    qa_view_docs: 'View Documents',
    qa_fees: 'Fees & Payments',

    courses_title: 'My Courses',
    courses_sub: 'Spring 2026 enrolled courses, syllabus progress, and faculty details.',
    courses_filter_ph: 'Filter by code, name, or professor...',
    course_details: 'Course Details',
    credits: 'Credits',
    syllabus_progress: 'Syllabus Progress',
    view_course_asg: 'View Course Assignments',

    tt_title: 'Weekly Academic Timetable',
    tt_sub_student: 'Your Spring 2026 enrolled lecture & laboratory timetable.',
    tt_sub_teacher: 'Your Spring 2026 teaching schedule across assigned sections.',

    att_title: 'Attendance Record',
    att_sub: 'Track subject-wise attendance, missed sessions, and monthly trends.',
    att_good: 'Good Standing (75%+ Required)',
    att_overall: 'Overall Attendance',
    att_attended: 'Classes Attended',
    att_missed: 'Classes Missed',
    att_total: 'Total Conducted',
    att_by_subject: 'Attendance by Subject',
    att_monthly: 'Monthly Attendance Trend',
    att_history: 'Recent Attendance History',

    grades_title: 'Academic Grades & Transcript',
    grades_sub: 'Cumulative GPA, internal assessments, and semester-by-semester comparison.',
    download_transcript: 'Download Transcript',
    cgpa: 'Cumulative GPA',
    sem_gpa: 'Current Semester GPA',
    credits_completed: 'Credits Completed',
    avg_score: 'Average Score',
    grades_breakdown: 'Subject-wise Assessment Breakdown',

    asg_title: 'Assignments',
    asg_sub: 'Manage pending coursework, review deadlines, and submit deliverables.',
    filter_all: 'All',
    filter_pending: 'Pending',
    filter_submitted: 'Submitted',
    submit_work: 'Submit Work',
    completed: 'Completed',
    confirm_submission: 'Confirm Submission',

    ann_title: 'University Announcements',
    ann_sub: 'Official notices, department bulletins, examination updates, and academic deadlines.',
    mark_all_read: 'Mark All Read',
    post_notice: 'Post Notice',
    mark_read: 'Mark as Read',
    read_badge: 'Read',
    unread_badge: 'Unread',

    fees_title: 'Fees & Payments',
    fees_sub: 'Tuition summary, installment history, and upcoming payment deadlines.',
    total_tuition: 'Total Tuition Fees',
    amount_paid: 'Amount Paid',
    outstanding_bal: 'Outstanding Balance',
    next_deadline: 'Next Deadline',
    payment_history: 'Payment History & Invoices',

    docs_title: 'Documents & Certificates',
    docs_sub: 'Preview and download official academic and administrative records.',
    preview: 'Preview',
    download: 'Download',

    profile_title: 'Account Profile',
    profile_sub: 'View and update your personal and institutional contact details.',
    save_profile: 'Save Profile Changes',
    settings_title: 'Portal Settings',
    settings_sub: 'Customize appearance, language, and local demo state.',
    appearance_layout: 'Appearance & Layout',
    color_theme: 'Color Theme',
    light: 'Light',
    dark: 'Dark',
    compact_sidebar: 'Compact Sidebar',
    toggle: 'Toggle',
    reset_demo: 'Reset Demo Data',
    reset_btn: 'Reset Data',

    t_assigned_courses: 'Assigned Courses',
    t_total_students: 'Total Students',
    t_classes_sched: 'Classes Scheduled',
    t_pending_grade: 'Pending to Grade',
    t_take_att: 'Take Attendance',
    t_grade_subs: 'Grade Submissions',
    t_manage_asg: 'Manage Assignments',
    t_view_students: 'View Students',
    t_classes_title: 'My Classes',
    t_classes_sub: 'Assigned courses, class sections, student counts, and classroom schedules.',
    t_att_title: 'Student Attendance',
    t_att_sub: 'Mark daily attendance by course and save session records locally.',
    t_save_att: 'Save Attendance',
    t_asg_title: 'Assignment Management',
    t_asg_sub: 'Create, edit, and monitor student coursework across your sections.',
    t_create_asg: 'Create Assignment',
    t_grading_title: 'Submission Grading',
    t_grading_sub: 'Review student deliverables, enter marks, and publish feedback.',
    t_dir_title: 'Student Directory',
    t_dir_sub: 'Search enrolled students, attendance rates, and academic standing.',

    s_total_records: 'Total Student Records',
    s_pending_reqs: 'Pending Service Requests',
    s_pending_tasks: 'Pending Admin Tasks',
    s_docs_approval: 'Docs Awaiting Approval',
    s_admin_title: 'University Administration',
    s_admin_sub: 'Searchable student registry, enrollment statuses, and department statistics.',
    s_services_title: 'Student Services & Requests',
    s_services_sub: 'Review certificate requests, enrollment inquiries, and update fulfillment statuses.',
    s_dir_title: 'Staff & Faculty Directory',
    s_dir_sub: 'Browse administrative personnel, departments, and campus contact details.',
    s_tasks_title: 'Tasks & Approvals',
    s_tasks_sub: 'Approve, reject, or complete pending administrative workflows and document sign-offs.',
    approve: 'Approve',
    reject: 'Reject',
    reopen: 'Reopen'
  }
};

function getLang() {
  const saved = localStorage.getItem(LANG_KEY);
  return saved === 'en' ? 'en' : 'pt';
}

function setLang(lang) {
  const next = lang === 'en' ? 'en' : 'pt';
  localStorage.setItem(LANG_KEY, next);
  window.location.reload();
}

function t(key) {
  const lang = getLang();
  return (I18N_DICT[lang] && I18N_DICT[lang][key]) || (I18N_DICT.pt[key]) || key;
}

function applyI18n() {
  const lang = getLang();
  document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en-US';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) el.setAttribute('placeholder', t(key));
  });
}

function buildFooterHtml() {
  const lang = getLang();
  return `
    <div>${t('footer_copy')}</div>
    <div style="display:flex;align-items:center;gap:10px;">
      <span class="text-xs text-muted">${t('language_label')}:</span>
      <div class="lang-switcher" role="group" aria-label="${t('language_label')}">
        <button type="button" class="lang-btn ${lang === 'pt' ? 'active' : ''}" data-lang="pt">PT-PT</button>
        <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-lang="en">EN-US</button>
      </div>
    </div>
  `;
}

function bindLanguageButtons(root = document) {
  root.querySelectorAll('.lang-btn[data-lang]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang');
      if (target !== getLang()) setLang(target);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  applyI18n();
  bindLanguageButtons(document);
});

window.PortalI18n = {
  getLang,
  setLang,
  t,
  applyI18n,
  buildFooterHtml,
  bindLanguageButtons
};
})();
