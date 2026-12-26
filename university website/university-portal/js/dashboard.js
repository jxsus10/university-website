/* ==========================================================================
   UNIVERSITY PORTAL — Student Dashboard Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const user = window.PortalAuth.requireAuth(['student']);
  if (!user) return;
  window.PortalNav.initNavigation(user);

  const data = window.PortalData.getPortalData();
  const sData = data.student;

  // Welcome section
  const t = window.PortalI18n ? window.PortalI18n.t : (k) => k;
  document.getElementById('welcome-greeting').textContent = `${t('welcome_back')}, ${user.name}`;
  document.getElementById('welcome-meta').innerHTML = `
    <span><i data-lucide="badge-check" style="width:15px;height:15px;"></i> ${user.id}</span>
    <span><i data-lucide="graduation-cap" style="width:15px;height:15px;"></i> ${user.semester}</span>
    <span><i data-lucide="calendar" style="width:15px;height:15px;"></i> ${window.PortalData.getTodayFormatted()}</span>
  `;

  // Compute overall attendance & pending assignments
  const totalAttended = sData.courses.reduce((sum, c) => sum + c.attendanceAttended, 0);
  const totalClasses = sData.courses.reduce((sum, c) => sum + c.attendanceTotal, 0);
  const overallAtt = totalClasses ? Math.round((totalAttended / totalClasses) * 100) : 0;
  const pendingAssignments = sData.assignments.filter(a => a.status === 'pending');

  document.getElementById('stat-gpa').setAttribute('data-count', sData.gpa.toFixed(2));
  document.getElementById('stat-attendance').setAttribute('data-count', overallAtt);
  document.getElementById('stat-courses').setAttribute('data-count', sData.courses.length);
  document.getElementById('stat-pending').setAttribute('data-count', pendingAssignments.length);
  window.PortalUI.animateCounters();

  // Charts
  window.PortalCharts.renderLineChart('gpaChart', sData.semesters, sData.gpaHistory, 'GPA');
  window.PortalCharts.renderBarChart(
    'coursePerfChart',
    sData.courses.map(c => c.code),
    sData.courses.map(c => c.score),
    'Score (%)',
    sData.courses.map(c => c.color)
  );
  window.PortalCharts.renderDoughnutChart(
    'attendanceChart',
    ['Present', 'Missed'],
    [totalAttended, Math.max(0, totalClasses - totalAttended)],
    ['#12B76A', '#F04438']
  );

  // Today's Schedule
  const isPt = !window.PortalI18n || window.PortalI18n.getLang() === 'pt';
  const todaySchedule = [
    { time: '09:00 - 10:30', course: 'CS-301 • Data Structures & Algorithms', prof: 'Dr. Marcus Sterling', room: 'Gates Hall 204', status: 'Current' },
    { time: '11:00 - 12:30', course: 'MATH-240 • Linear Algebra & Optimization', prof: 'Dr. Helena Wu', room: 'Euler Hall 118', status: 'Upcoming' },
    { time: '13:30 - 15:00', course: 'CS-345 • Database Management Systems', prof: 'Dr. Aris Patel', room: 'Innovation Hub 305', status: 'Upcoming' }
  ];

  document.getElementById('today-schedule-list').innerHTML = todaySchedule.map(item => {
    const statusText = item.status === 'Current' ? (isPt ? 'Em curso' : 'Current') : (isPt ? 'Próxima' : 'Upcoming');
    return `
      <div class="schedule-item ${item.status === 'Current' ? 'current' : ''}">
        <div class="schedule-time">${item.time}</div>
        <div class="schedule-info">
          <div class="schedule-course">${item.course}</div>
          <div class="schedule-meta">${item.prof} • ${item.room}</div>
        </div>
        <span class="badge ${item.status === 'Current' ? 'badge-primary badge-dot' : 'badge-neutral'}">${statusText}</span>
      </div>
    `;
  }).join('');

  // Upcoming Deadlines
  const priorityMap = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-info' };
  const priLabel = { high: isPt ? 'alta' : 'high', medium: isPt ? 'média' : 'medium', low: isPt ? 'baixa' : 'low' };
  const duePrefix = isPt ? 'Prazo' : 'Due';
  document.getElementById('upcoming-deadlines-list').innerHTML = pendingAssignments.length
    ? pendingAssignments.map(a => `
        <div class="schedule-item">
          <div class="schedule-info">
            <div class="schedule-course">${a.title}</div>
            <div class="schedule-meta">${a.courseCode} • ${duePrefix} ${window.PortalData.formatDate(a.dueDate)}</div>
          </div>
          <span class="badge ${priorityMap[a.priority] || 'badge-neutral'}" style="text-transform:capitalize;">${priLabel[a.priority] || a.priority}</span>
        </div>
      `).join('')
    : `<div class="empty-state" style="padding:24px;">${isPt ? 'Todos os trabalhos submetidos!' : 'All assignments submitted!'}</div>`;

  // Recent Announcements
  document.getElementById('dashboard-announcements').innerHTML = (data.announcements || []).slice(0, 3).map(ann => `
    <a href="announcements.html" class="schedule-item" style="align-items:flex-start;">
      <div class="schedule-info">
        <div class="schedule-course">${ann.title}</div>
        <div class="schedule-meta">${ann.author} • ${window.PortalData.formatDate(ann.date)}</div>
      </div>
      <span class="badge ${ann.read ? 'badge-neutral' : 'badge-primary'}">${ann.category}</span>
    </a>
  `).join('');

  window.PortalUI.refreshIcons();
});
