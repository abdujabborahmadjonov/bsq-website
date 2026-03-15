/* ===========================
   BSQ — Shared Components
   Header, Footer, Navigation
   =========================== */

// Insert shared header
function insertHeader(activePage) {
  const pages = [
    { id: 'home', label: 'Home', href: '/index.html' },
    { id: 'research', label: 'Research', href: '/pages/research.html' },
    { id: 'data', label: 'Data', href: '/pages/data.html' },
    { id: 'cases', label: 'Case Studies', href: '/pages/cases.html' },
    { id: 'quiz', label: 'Assessment', href: '/pages/quiz.html' },
    { id: 'methodology', label: 'Methodology', href: '/pages/methodology.html' },
    { id: 'about', label: 'About', href: '/pages/about.html' },
    { id: 'subscribe', label: 'Subscribe', href: '/pages/subscribe.html' },
    { id: 'disclaimer', label: '⚠ Disclaimer', href: '/pages/disclaimer.html', cls: 'disclaimer-link' },
  ];

  const navLinks = pages.map(p =>
    `<a href="${p.href}" class="${p.id === activePage ? 'active' : ''} ${p.cls || ''}">${p.label}</a>`
  ).join('');

  const mobileLinks = pages.map(p =>
    `<a href="${p.href}" class="${p.cls || ''}">${p.label}</a>`
  ).join('');

  const headerHTML = `
    <div class="top-bar"><span>★</span> Featured Research — March 2026 — Peer-Reviewed Behavioral Studies <span>★</span></div>
    <header class="site-header">
      <div class="header-inner">
        <a href="/index.html" class="site-logo">BSQ<em>.</em></a>
        <nav class="site-nav desktop">${navLinks}</nav>
        <button class="hamburger" onclick="document.getElementById('mobileNav').classList.toggle('open')">☰</button>
      </div>
      <div class="mobile-nav" id="mobileNav">${mobileLinks}</div>
    </header>
  `;

  document.getElementById('site-header-mount').innerHTML = headerHTML;
}

// Insert shared footer
function insertFooter() {
  document.getElementById('site-footer-mount').innerHTML = `
    <footer class="site-footer">
      <div class="footer-logo">Behavioral Science Quarterly</div>
      <p>© 2026 BSQ Media Group. All rights reserved. ISSN 2891-0447</p>
      <p style="margin-top:6px;font-size:11px;color:#445;">New York • London • Berlin • Singapore</p>
      <div class="footer-links">
        <a href="/index.html">Home</a>
        <a href="/pages/research.html">Research</a>
        <a href="/pages/data.html">Data</a>
        <a href="/pages/cases.html">Cases</a>
        <a href="/pages/quiz.html">Assessment</a>
        <a href="/pages/methodology.html">Methodology</a>
        <a href="/pages/about.html">About</a>
        <a href="/pages/subscribe.html">Subscribe</a>
        <a href="/pages/disclaimer.html" style="color:#dc2626;">Disclaimer</a>
      </div>
    </footer>
  `;
}
