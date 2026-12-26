/* ==========================================================================
   UNIVERSITY PORTAL — Staff Dashboard Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const user = window.PortalAuth.requireAuth(['staff']);
  if (!user) return;
  window.PortalNav.initNavigation(user);

  const greetingEl = document.getElementById('staff-greeting');
  if (!greetingEl) return;

  const data = window.PortalData.getPortalData();
  const stData = data.staff;

  const t = window.PortalI18n ? window.PortalI18n.t : (k) => k;
  greetingEl.textContent = `${t('welcome_back')}, ${user.name}`;
  document.getElementById('staff-meta').innerHTML = `
    <span><i data-lucide="badge-check" style="width:15px;height:15px;"></i> ${user.id}</span>
    <span><i data-lucide="briefcase" style="width:15px;height:15px;"></i> ${user.title}</span>
    <span><i data-lucide="building-2" style="width:15px;height:15px;"></i> ${user.department}</span>
  `;

  const pendingReqs = stData.serviceRequests.filter(r => r.status !== 'Concluído' && r.status !== 'Completed').length;
  const pendingTasks = stData.tasks.filter(t => t.status === 'Pendente' || t.status === 'Pending').length;
  const docsAwaiting = stData.documents.filter(d => d.status === 'Assinatura Pendente' || d.status === 'Pending Sign-off').length;

  document.getElementById('s-stat-records').setAttribute('data-count', 2480);
  document.getElementById('s-stat-requests').setAttribute('data-count', pendingReqs);
  document.getElementById('s-stat-tasks').setAttribute('data-count', pendingTasks);
  document.getElementById('s-stat-docs').setAttribute('data-count', docsAwaiting);
  window.PortalUI.animateCounters();

  window.PortalCharts.renderBarChart(
    'staffDeptChart',
    ['CS & Eng', 'Business', 'Sciences', 'Arts', 'Medicine'],
    [720, 540, 480, 410, 330],
    'Enrolled Students',
    ['#526BFF', '#7958E8', '#12B76A', '#F79009', '#0BA5EC']
  );

  window.PortalCharts.renderDoughnutChart(
    'staffReqChart',
    ['Pendentes', 'Em Análise', 'Concluídos'],
    [
      stData.serviceRequests.filter(r => r.status === 'Pendente' || r.status === 'Pending').length,
      stData.serviceRequests.filter(r => r.status === 'Em Análise' || r.status === 'In Review').length,
      stData.serviceRequests.filter(r => r.status === 'Concluído' || r.status === 'Completed').length
    ],
    ['#F79009', '#526BFF', '#12B76A']
  );

  document.getElementById('staff-pending-requests').innerHTML = stData.serviceRequests.slice(0, 4).map(r => `
    <div class="schedule-item">
      <div class="schedule-info">
        <div class="schedule-course">${r.type}</div>
        <div class="schedule-meta">${r.studentName} (${r.studentId}) • ${window.PortalData.formatDate(r.date)}</div>
      </div>
      <span class="badge ${r.status === 'Completed' ? 'badge-success' : r.status === 'In Review' ? 'badge-primary' : 'badge-warning'}">${r.status}</span>
    </div>
  `).join('');

  document.getElementById('staff-pending-approvals').innerHTML = stData.tasks.slice(0, 3).map(t => `
    <div class="schedule-item">
      <div class="schedule-info">
        <div class="schedule-course">${t.title}</div>
        <div class="schedule-meta">${t.category} • Due ${window.PortalData.formatDate(t.due)}</div>
      </div>
      <span class="badge ${t.status === 'Completed' ? 'badge-success' : 'badge-warning'}">${t.status}</span>
    </div>
  `).join('');

  window.PortalUI.refreshIcons();
});
