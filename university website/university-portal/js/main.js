/* ==========================================================================
   UNIVERSITY PORTAL — Shared Mock Data, State & Utilities
   ========================================================================== */

const PORTAL_DATA_KEY = 'up_portal_data_v2';
const THEME_KEY = 'up_theme_v1';

const DEFAULT_PORTAL_DATA = {
  student: {
    gpa: 3.84,
    gpaHistory: [3.55, 3.64, 3.72, 3.79, 3.84],
    semesters: ['Outono 2024', 'Primavera 2025', 'Verão 2025', 'Outono 2025', 'Primavera 2026'],
    courses: [
      {
        code: 'CS-301',
        name: 'Estruturas de Dados e Algoritmos',
        professor: 'Dr. Marcus Sterling',
        credits: 4,
        progress: 78,
        grade: 'A',
        score: 93,
        attendanceAttended: 26,
        attendanceTotal: 28,
        room: 'Edifício Gates 204',
        schedule: 'Seg, Qua • 09:00 - 10:30',
        color: '#526BFF',
        description: 'Estruturas em árvore avançadas, algoritmos de grafos, programação dinâmica e análise de complexidade amortizada.'
      },
      {
        code: 'CS-320',
        name: 'Sistemas Operativos',
        professor: 'Prof. Linnea Thorne',
        credits: 4,
        progress: 72,
        grade: 'A-',
        score: 90,
        attendanceAttended: 24,
        attendanceTotal: 27,
        room: 'Lab. Turing 102',
        schedule: 'Ter, Qui • 10:45 - 12:15',
        color: '#7958E8',
        description: 'Escalonamento de processos, concorrência, gestão de memória virtual, sistemas de ficheiros e arquitetura do núcleo.'
      },
      {
        code: 'CS-345',
        name: 'Sistemas de Bases de Dados',
        professor: 'Dr. Aris Patel',
        credits: 3,
        progress: 85,
        grade: 'A',
        score: 95,
        attendanceAttended: 22,
        attendanceTotal: 23,
        room: 'Polo de Inovação 305',
        schedule: 'Seg, Sex • 13:30 - 15:00',
        color: '#12B76A',
        description: 'Álgebra relacional, otimização SQL, isolamento de transações, indexação e motores de armazenamento distribuídos.'
      },
      {
        code: 'MATH-240',
        name: 'Álgebra Linear e Otimização',
        professor: 'Dr. Helena Wu',
        credits: 3,
        progress: 68,
        grade: 'B+',
        score: 87,
        attendanceAttended: 20,
        attendanceTotal: 24,
        room: 'Edifício Euler 118',
        schedule: 'Qua, Sex • 11:00 - 12:30',
        color: '#F79009',
        description: 'Espaços vetoriais, valores próprios, SVD, otimização convexa e aplicações de álgebra linear numérica.'
      },
      {
        code: 'ENG-210',
        name: 'Comunicação Técnica',
        professor: 'Prof. Julian Brooks',
        credits: 2,
        progress: 90,
        grade: 'A',
        score: 96,
        attendanceAttended: 16,
        attendanceTotal: 16,
        room: 'Humanidades 201',
        schedule: 'Qui • 14:00 - 15:30',
        color: '#0BA5EC',
        description: 'Redação científica, documentação técnica, propostas de engenharia e apresentações executivas.'
      }
    ],
    assignments: [
      {
        id: 'ASG-101',
        title: 'Laboratório de Árvores Rubro-Negras e Grafos',
        courseCode: 'CS-301',
        courseName: 'Estruturas de Dados e Algoritmos',
        dueDate: '2026-12-30',
        priority: 'high',
        status: 'pending',
        description: 'Implementar uma árvore Rubro-Negra balanceada e um algoritmo de caminho mais curto de Dijkstra com testes de desempenho.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-102',
        title: 'Sincronização de Threads POSIX',
        courseCode: 'CS-320',
        courseName: 'Sistemas Operativos',
        dueDate: '2027-01-03',
        priority: 'high',
        status: 'pending',
        description: 'Construir um escalonador produtor-consumidor sem bloqueios mútuos usando mutexes e variáveis de condição.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-103',
        title: 'Plano de Execução e Indexação B+ Tree',
        courseCode: 'CS-345',
        courseName: 'Sistemas de Bases de Dados',
        dueDate: '2027-01-07',
        priority: 'medium',
        status: 'pending',
        description: 'Analisar planos de execução de consultas e medir pesquisas em índices B+ sobre 1M de registos sintéticos.',
        submittedAt: null,
        submissionNote: ''
      },
      {
        id: 'ASG-104',
        title: 'Relatório de Decomposição em Valores Singulares',
        courseCode: 'MATH-240',
        courseName: 'Álgebra Linear e Otimização',
        dueDate: '2026-12-18',
        priority: 'low',
        status: 'submitted',
        description: 'Aplicar SVD para compressão de imagem de baixo posto e apresentar o erro de reconstrução pela norma de Frobenius.',
        submittedAt: '2026-12-17',
        submissionNote: 'Relatório em PDF e notebook Python submetidos.'
      },
      {
        id: 'ASG-105',
        title: 'Documento Técnico de Arquitetura de Sistemas',
        courseCode: 'ENG-210',
        courseName: 'Comunicação Técnica',
        dueDate: '2026-12-12',
        priority: 'medium',
        status: 'submitted',
        description: 'Redigir uma especificação técnica de 6 páginas para uma plataforma universitária de identidade digital.',
        submittedAt: '2026-12-11',
        submissionNote: 'PDF final submetido.'
      }
    ],
    fees: {
      totalTuition: 18500,
      amountPaid: 14200,
      nextDueDate: '2027-01-15',
      transactions: [
        { id: 'INV-2026-089', date: '2026-08-20', desc: 'Propina Outono/Primavera — Prestação #1', amount: 9500, method: 'Transferência Bancária', status: 'paid' },
        { id: 'INV-2026-142', date: '2026-10-15', desc: 'Taxa de Laboratório e Computação', amount: 1200, method: 'Visa •••• 4821', status: 'paid' },
        { id: 'INV-2026-210', date: '2026-11-28', desc: 'Propina — Prestação #2', amount: 3500, method: 'Transferência Bancária', status: 'paid' },
        { id: 'INV-2026-304', date: '2027-01-15', desc: 'Saldo Final Primavera 2026', amount: 4300, method: 'Pendente', status: 'pending' }
      ]
    },
    documents: [
      { id: 'DOC-01', title: 'Certificado de Aproveitamento Escolar (2024–2026)', category: 'Certificado', date: '2026-12-15', size: '420 KB', status: 'Verificado' },
      { id: 'DOC-02', title: 'Declaração de Matrícula — Primavera 2026', category: 'Declaração', date: '2026-12-01', size: '215 KB', status: 'Verificado' },
      { id: 'DOC-03', title: 'Recibo de Pagamento de Propinas — T4 2026', category: 'Recibo', date: '2026-11-28', size: '180 KB', status: 'Verificado' },
      { id: 'DOC-04', title: 'Cartão de Admissão a Exames — Primavera 2026', category: 'Exames', date: '2026-12-20', size: '310 KB', status: 'Disponível' },
      { id: 'DOC-05', title: 'Formulário de Creditação de Estágio', category: 'Formulário', date: '2026-11-10', size: '145 KB', status: 'Modelo' }
    ]
  },

  teacher: {
    courses: [
      { code: 'CS-301', section: 'Turma A', name: 'Estruturas de Dados e Algoritmos', studentsCount: 42, room: 'Edifício Gates 204', schedule: 'Seg, Qua • 09:00 - 10:30', avgAttendance: 93, avgGrade: 88, description: 'Algoritmos fundamentais, árvores balanceadas e teoria dos grafos.' },
      { code: 'CS-410', section: 'Turma B', name: 'Sistemas Distribuídos', studentsCount: 34, room: 'Lab. Turing 201', schedule: 'Ter, Qui • 13:00 - 14:30', avgAttendance: 91, avgGrade: 85, description: 'Protocolos de consenso (Raft/Paxos), replicação e tolerância a falhas.' },
      { code: 'CS-205', section: 'Turma A', name: 'Matemática Discreta', studentsCount: 56, room: 'Edifício Euler 105', schedule: 'Seg, Sex • 11:00 - 12:30', avgAttendance: 89, avgGrade: 82, description: 'Lógica, demonstrações, combinatória e probabilidade discreta.' }
    ],
    students: [
      { id: 'STU2026001', name: 'Elena Vance', dept: 'Engenharia Informática', courses: ['CS-301', 'CS-410'], attendance: 94, gpa: 3.84, email: 'elena.vance@universityportal.edu', status: 'present' },
      { id: 'STU2026002', name: 'Liam O\'Connor', dept: 'Engenharia Informática', courses: ['CS-301', 'CS-205'], attendance: 88, gpa: 3.52, email: 'liam.oconnor@universityportal.edu', status: 'present' },
      { id: 'STU2026003', name: 'Sophia Chen', dept: 'Engenharia de Software', courses: ['CS-301', 'CS-410'], attendance: 97, gpa: 3.95, email: 'sophia.chen@universityportal.edu', status: 'present' },
      { id: 'STU2026004', name: 'Noah Al-Mansoor', dept: 'Ciência de Dados', courses: ['CS-301', 'CS-205'], attendance: 79, gpa: 3.18, email: 'noah.almansoor@universityportal.edu', status: 'absent' },
      { id: 'STU2026005', name: 'Maya Lin', dept: 'Engenharia Informática', courses: ['CS-410', 'CS-205'], attendance: 92, gpa: 3.74, email: 'maya.lin@universityportal.edu', status: 'present' },
      { id: 'STU2026006', name: 'Ethan Morales', dept: 'Engenharia de Computadores', courses: ['CS-301', 'CS-410'], attendance: 85, gpa: 3.41, email: 'ethan.morales@universityportal.edu', status: 'late' }
    ],
    assignments: [
      { id: 'TA-01', title: 'Laboratório de Árvores Rubro-Negras e Grafos', courseCode: 'CS-301', dueDate: '2026-12-30', submittedCount: 34, totalCount: 42, status: 'Ativo', description: 'Implementar árvore Rubro-Negra balanceada e algoritmo de Dijkstra.' },
      { id: 'TA-02', title: 'Simulação de Eleição de Líder Raft', courseCode: 'CS-410', dueDate: '2027-01-05', submittedCount: 21, totalCount: 34, status: 'Ativo', description: 'Simular partições de rede e eleição de líder em Go ou Python.' },
      { id: 'TA-03', title: 'Coloração de Grafos e Indução Matemática', courseCode: 'CS-205', dueDate: '2026-12-20', submittedCount: 54, totalCount: 56, status: 'Em Avaliação', description: 'Resolver a ficha prática #5 sobre indução estrutural e grafos planares.' }
    ],
    submissions: [
      { id: 'SUB-01', studentId: 'STU2026001', studentName: 'Elena Vance', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-26', status: 'Avaliado', marks: 94, feedback: 'Implementação limpa e análise de complexidade rigorosa.' },
      { id: 'SUB-02', studentId: 'STU2026003', studentName: 'Sophia Chen', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-25', status: 'Pendente', marks: null, feedback: '' },
      { id: 'SUB-03', studentId: 'STU2026002', studentName: 'Liam O\'Connor', courseCode: 'CS-301', assignmentId: 'TA-01', submittedAt: '2026-12-26', status: 'Pendente', marks: null, feedback: '' },
      { id: 'SUB-04', studentId: 'STU2026005', studentName: 'Maya Lin', courseCode: 'CS-410', assignmentId: 'TA-02', submittedAt: '2026-12-26', status: 'Pendente', marks: null, feedback: '' },
      { id: 'SUB-05', studentId: 'STU2026006', studentName: 'Ethan Morales', courseCode: 'CS-410', assignmentId: 'TA-02', submittedAt: '2026-12-24', status: 'Avaliado', marks: 86, feedback: 'Bom tratamento de empates na votação.' }
    ]
  },

  staff: {
    studentRecords: [
      { id: 'STU2026001', name: 'Elena Vance', dept: 'Engenharia Informática', year: '3.º Ano', gpa: 3.84, enrollment: 'Ativo', feesStatus: 'Parcial' },
      { id: 'STU2026002', name: 'Liam O\'Connor', dept: 'Engenharia Informática', year: '2.º Ano', gpa: 3.52, enrollment: 'Ativo', feesStatus: 'Pago' },
      { id: 'STU2026003', name: 'Sophia Chen', dept: 'Engenharia de Software', year: '3.º Ano', gpa: 3.95, enrollment: 'Ativo', feesStatus: 'Pago' },
      { id: 'STU2026004', name: 'Noah Al-Mansoor', dept: 'Ciência de Dados', year: '2.º Ano', gpa: 3.18, enrollment: 'Condicional', feesStatus: 'Em Atraso' },
      { id: 'STU2026005', name: 'Maya Lin', dept: 'Engenharia Informática', year: '4.º Ano', gpa: 3.74, enrollment: 'Ativo', feesStatus: 'Pago' },
      { id: 'STU2026006', name: 'Ethan Morales', dept: 'Engenharia de Computadores', year: '3.º Ano', gpa: 3.41, enrollment: 'Ativo', feesStatus: 'Pago' }
    ],
    serviceRequests: [
      { id: 'REQ-401', studentName: 'Elena Vance', studentId: 'STU2026001', type: 'Pedido de Certificado Oficial', priority: 'high', date: '2026-12-26', status: 'Pendente', notes: 'Necessário para candidatura a bolsa de investigação.' },
      { id: 'REQ-402', studentName: 'Liam O\'Connor', studentId: 'STU2026002', type: 'Declaração de Matrícula', priority: 'medium', date: '2026-12-25', status: 'Em Análise', notes: 'Necessário para renovação da residência universitária.' },
      { id: 'REQ-403', studentName: 'Noah Al-Mansoor', studentId: 'STU2026004', type: 'Prorrogação de Prazo de Propina', priority: 'high', date: '2026-12-24', status: 'Pendente', notes: 'Pedido de extensão de 14 dias para o saldo da primavera.' },
      { id: 'REQ-404', studentName: 'Sophia Chen', studentId: 'STU2026003', type: 'Alteração de Inscrição em Unidade Curricular', priority: 'low', date: '2026-12-22', status: 'Concluído', notes: 'Aprovado pela coordenação do departamento.' }
    ],
    directory: [
      { id: 'STF2026001', name: 'Claire Montgomery', dept: 'Serviços Académicos', title: 'Administradora Académica Sénior', email: 'c.montgomery@universityportal.edu', phone: '+1 (555) 410-7788', office: 'Edifício Admin. 104' },
      { id: 'STF2026002', name: 'David Harrison', dept: 'Serviços Financeiros', title: 'Responsável de Tesouraria', email: 'd.harrison@universityportal.edu', phone: '+1 (555) 410-7812', office: 'Edifício Admin. 202' },
      { id: 'STF2026003', name: 'Priya Nair', dept: 'Admissões e Registos', title: 'Coordenadora de Admissões', email: 'p.nair@universityportal.edu', phone: '+1 (555) 410-7904', office: 'Centro de Acolhimento 110' },
      { id: 'STF2026004', name: 'Robert Vance', dept: 'Informática e Segurança', title: 'Gestor de Operações de Sistemas', email: 'r.vance@universityportal.edu', phone: '+1 (555) 410-8022', office: 'Polo Tecnológico 108' },
      { id: 'STF2026005', name: 'Hannah Abbott', dept: 'Apoio ao Estudante', title: 'Especialista de Apoio Académico', email: 'h.abbott@universityportal.edu', phone: '+1 (555) 410-8115', office: 'Associação Académica 214' },
      { id: 'TCH2026001', name: 'Dr. Marcus Sterling', dept: 'Engenharia Informática', title: 'Professor Associado', email: 'm.sterling@universityportal.edu', phone: '+1 (555) 892-1140', office: 'Edifício Gates 312' }
    ],
    tasks: [
      { id: 'TSK-901', title: 'Aprovar Atualizações de Pautas Primavera 2026', category: 'Aprovação Documental', priority: 'high', due: '2026-12-28', status: 'Pendente', requester: 'Dr. Marcus Sterling' },
      { id: 'TSK-902', title: 'Validar Auditoria de Conclusão de Curso — 2026', category: 'Tarefa Administrativa', priority: 'high', due: '2026-12-30', status: 'Pendente', requester: 'Serviços Académicos' },
      { id: 'TSK-903', title: 'Assinar Lote #14 de Declarações de Matrícula', category: 'Aprovação de Pedido', priority: 'medium', due: '2026-12-29', status: 'Pendente', requester: 'Admissões' },
      { id: 'TSK-904', title: 'Arquivar Enunciados de Exames Outono 2025', category: 'Tarefa Administrativa', priority: 'low', due: '2026-12-20', status: 'Concluído', requester: 'Conselho Pedagógico' }
    ],
    documents: [
      { id: 'SDOC-01', title: 'Calendário Académico e Regulamento — Primavera 2026', category: 'Regulamento', date: '2026-12-01', size: '1.2 MB', status: 'Publicado' },
      { id: 'SDOC-02', title: 'Relatório Estatístico de Matrículas — T4 2026', category: 'Relatório', date: '2026-12-18', size: '840 KB', status: 'Aprovado' },
      { id: 'SDOC-03', title: 'Guia de Integração e Conformidade Docente', category: 'Recursos Humanos', date: '2026-11-22', size: '310 KB', status: 'Publicado' },
      { id: 'SDOC-04', title: 'Mapa de Atribuição de Bolsas e Apoios', category: 'Finanças', date: '2026-12-19', size: '640 KB', status: 'Assinatura Pendente' }
    ]
  },

  announcements: [
    {
      id: 'ANN-01',
      title: 'Calendário de Exames Finais — Primavera 2026 Publicado',
      category: 'Exames',
      audience: 'Todos',
      date: '2026-12-26',
      author: 'Serviços Académicos',
      body: 'O calendário definitivo de exames da Primavera 2026 já está disponível. Os estudantes devem descarregar o cartão de admissão na secção Documentos com pelo menos 48 horas de antecedência.',
      read: false
    },
    {
      id: 'ANN-02',
      title: 'Seminário CS-301: Motores de Grafos Escaláveis',
      category: 'Disciplina',
      audience: 'Engenharia Informática',
      date: '2026-12-24',
      author: 'Dr. Marcus Sterling',
      body: 'Participe no Edifício Gates 204 esta quarta-feira às 10:30 para um seminário especial sobre processamento distribuído de grafos.',
      read: false
    },
    {
      id: 'ANN-03',
      title: 'Horário Alargado da Biblioteca Universitária',
      category: 'Universidade',
      audience: 'Todos',
      date: '2026-12-21',
      author: 'Administração Universitária',
      body: 'A Biblioteca Central e as salas de estudo Turing estarão abertas 24 horas por dia até 20 de janeiro para preparação dos exames.',
      read: true
    },
    {
      id: 'ANN-04',
      title: 'Lembrete de Prazo de Pagamento de Propinas — 15 Jan',
      category: 'Prazos',
      audience: 'Estudantes e Pessoal',
      date: '2026-12-19',
      author: 'Serviços Financeiros',
      body: 'Certifique-se de que todos os saldos de propinas da Primavera 2026 ou planos de pagamento aprovados se encontram regularizados até 15 de janeiro de 2027.',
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
