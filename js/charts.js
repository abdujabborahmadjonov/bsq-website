/* ===========================
   BSQ — Charts & Tabs
   =========================== */

// Animate chart bars when visible
function animateCharts() {
  document.querySelectorAll('.chart-bar-fill[data-width]').forEach(bar => {
    bar.style.width = bar.dataset.width + '%';
  });
}

// Tab switching
function switchTab(id) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + id).classList.add('active');
  event.target.classList.add('active');
  if (id === 'distribution') setTimeout(animateCharts, 100);
}

// Auto-animate on page load
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(animateCharts, 500);
});
