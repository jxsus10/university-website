/* ==========================================================================
   UNIVERSITY PORTAL — Chart.js Visualizations
   ========================================================================== */

function getChartColors() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return {
    text: isDark ? '#98A2B3' : '#667085',
    grid: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(16,24,40,0.06)',
    primary: '#526BFF',
    secondary: '#7958E8',
    success: '#12B76A',
    warning: '#F79009',
    danger: '#F04438'
  };
}

function renderLineChart(canvasId, labels, data, label = 'Value') {
  const ctx = document.getElementById(canvasId);
  if (!ctx || typeof Chart === 'undefined') return null;
  const c = getChartColors();

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label,
        data,
        borderColor: c.primary,
        backgroundColor: 'rgba(82, 107, 255, 0.12)',
        borderWidth: 2.5,
        pointBackgroundColor: c.primary,
        pointRadius: 4,
        tension: 0.35,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.text } },
        y: { grid: { color: c.grid }, ticks: { color: c.text } }
      }
    }
  });
}

function renderBarChart(canvasId, labels, data, label = 'Score', colors = null, maxVal = null) {
  const ctx = document.getElementById(canvasId);
  if (!ctx || typeof Chart === 'undefined') return null;
  const c = getChartColors();

  const yScale = { beginAtZero: true, grid: { color: c.grid }, ticks: { color: c.text } };
  if (maxVal !== null) yScale.max = maxVal;

  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label,
        data,
        backgroundColor: colors || c.primary,
        borderRadius: 6,
        maxBarThickness: 36
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { color: c.text } },
        y: yScale
      }
    }
  });
}

function renderDoughnutChart(canvasId, labels, data, colors) {
  const ctx = document.getElementById(canvasId);
  if (!ctx || typeof Chart === 'undefined') return null;
  const c = getChartColors();

  return new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors || [c.primary, c.success, c.warning],
        borderWidth: 0,
        hoverOffset: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: c.text, boxWidth: 12, padding: 14 }
        }
      }
    }
  });
}

window.PortalCharts = {
  renderLineChart,
  renderBarChart,
  renderDoughnutChart
};
