/* ==========================================================================
   UNIVERSITY PORTAL — Teacher Dashboard Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const user = window.PortalAuth.requireAuth(['teacher']);
  if (!user) return;
  window.PortalNav.initNavigation(user);

  const data = window.PortalData.getPortalData();
  const tData = data.teacher;

  const greetingEl = document.getElementById('teacher-greeting');
  if (!greetingEl) return; // Only run dashboard logic on teacher-dashboard.html

  const t = window.PortalI18n ? window.PortalI18n.t : (k) => k;
  greetingEl.textContent = `${t('welcome_back')}, ${user.name}`;
  document.getElementById('teacher-meta').innerHTML = `
    <span><i data-lucide="badge-check" style="width:15px;height:15px;"></i> ${user.id}</span>
    <span><i data-lucide="building-2" style="width:15px;height:15px;"></i> ${user.department}</span>
    <span><i data-lucide="calendar" style="width:15px;height:15px;"></i> ${user.semester}</span>
  `;

  const totalStudents = tData.courses.reduce((s, c) => s + c.studentsCount, 0);
  const pendingGrading = tData.submissions.filter(s => s.status === 'Pendente' || s.status === 'Pending').length;

  document.getElementById('t-stat-courses').setAttribute('data-count', tData.courses.length);
  document.getElementById('t-stat-students').setAttribute('data-count', totalStudents);
  document.getElementById('t-stat-classes').setAttribute('data-count', 4);
  document.getElementById('t-stat-grading').setAttribute('data-count', pendingGrading);
  window.PortalUI.animateCounters();

  window.PortalCharts.renderBarChart(
    'teacherPerfChart',
    tData.courses.map(c => c.code),
    tData.courses.map(c => c.avgGrade),
    'Class Avg (%)',
    ['#526BFF', '#7958E8', '#12B76A']
  );

  window.PortalCharts.renderDoughnutChart(
    'teacherSubChart',
    ['Avaliados', 'Pendentes'],
    [tData.submissions.filter(s => s.status === 'Avaliado' || s.status === 'Graded').length, pendingGrading],
    ['#12B76A', '#F79009']
  );

  document.getElementById('teacher-today-schedule').innerHTML = tData.courses.map((c, idx) => `
    <div class="schedule-item ${idx === 0 ? 'current' : ''}">
      <div class="schedule-time">${c.schedule.split('•')[1] || '09:00 - 10:30'}</div>
      <div class="schedule-info">
        <div class="schedule-course">${c.code} • ${c.name} (${c.section})</div>
        <div class="schedule-meta">${c.room} • ${c.studentsCount} Students</div>
      </div>
      <span class="badge ${idx === 0 ? 'badge-primary badge-dot' : 'badge-neutral'}">${idx === 0 ? 'Next' : 'Scheduled'}</span>
    </div>
  `).join('');

  document.getElementById('teacher-recent-activity').innerHTML = tData.submissions.slice(0, 4).map(sub => `
    <div class="schedule-item">
      <div class="schedule-info">
        <div class="schedule-course">${sub.studentName} submitted ${sub.courseCode}</div>
        <div class="schedule-meta">${window.PortalData.formatDate(sub.submittedAt)}</div>
      </div>
      <span class="badge ${sub.status === 'Graded' ? 'badge-success' : 'badge-warning'}">${sub.status}</span>
    </div>
  `).join('');

  window.PortalUI.refreshIcons();
});
