/* ==========================================================================
   CodeCraftersIndia — Shared Header, Navigation & Footer Component
   ========================================================================== */

(function (CCI) {
  "use strict";

  function getNavItems(page) {
    const isHome = page === "home";
    return [
      { key: "products", label: "Products", href: "products.html" },
      { key: "open-source", label: "Open Source", href: "open-source.html" },
      { key: "services", label: "Services", href: "services.html" },
      { key: "about", label: "About", href: isHome ? "#about" : "about.html" },
      { key: "contact", label: "Contact", href: "contact.html" }
    ];
  }

  function renderHeader(page) {
    const mount = document.getElementById("siteHeaderMount");
    if (!mount) return;

    const navItems = getNavItems(page);

    const desktopLinks = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="nav-link${page === item.key ? " is-active" : ""}">${item.label}</a>`
      )
      .join("");

    const mobileLinks = navItems
      .map(
        (item) =>
          `<a href="${item.href}" class="mobile-nav-link${page === item.key ? " is-active" : ""}">${item.label}</a>`
      )
      .join("");

    mount.innerHTML = `
      <header class="site-header" id="top">
        <div class="container nav-inner">
          <a href="index.html" class="brand" aria-label="CodeCraftersIndia Home">
            <img src="CodeCrafters.png" alt="CodeCraftersIndia Logo" class="brand-logo" width="38" height="38" />
            <span class="brand-name">CodeCrafters<span class="brand-india">India</span></span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            ${desktopLinks}
          </nav>

          <div class="nav-actions">
            <a href="https://wa.me/917744042203?text=Hello%20CodeCraftersIndia%2C%20I%20would%20like%20to%20book%20a%20free%20demo." target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm nav-wa-btn">
              WhatsApp
            </a>
            <a href="contact.html" class="btn btn-primary btn-sm">Book a Free Demo</a>
            <button type="button" class="nav-toggle" id="navToggle" aria-expanded="false" aria-controls="mobileNav" aria-label="Toggle navigation menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div class="mobile-nav" id="mobileNav" hidden>
          <div class="container mobile-nav-inner">
            ${mobileLinks}
            <a href="contact.html" class="btn btn-primary btn-full">Book a Free Demo</a>
          </div>
        </div>
      </header>
    `;

    initMobileNav();
  }

  function renderFooter(page) {
    const mount = document.getElementById("siteFooterMount");
    if (!mount) return;

    const aboutHref = page === "home" ? "#about" : "index.html#about";

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-about">
              <div class="footer-brand">
                <img src="CodeCrafters.png" alt="CodeCraftersIndia" class="footer-logo" width="32" height="32" />
                <div>
                  <strong class="footer-brand-name">CodeCrafters<span class="brand-india">India</span></strong>
                  <span class="footer-brand-sub">Solapur, Maharashtra, India</span>
                </div>
              </div>
              <p class="footer-tagline">
                Smart Offline-First, LAN-Enabled &amp; Open-Source Software Built for Indian Businesses and Power Users.
              </p>
              <div class="footer-udyam-pill">
                <!-- MSME Udyam registration number -->
                <span>Govt. of India MSME (Udyam):</span>
                <code class="mono-code">UDYAM-MH-32-0313215</code>
              </div>
            </div>

            <div class="footer-col">
              <h4>Commercial Solutions</h4>
              <ul>
                <li><a href="products.html">Products Overview</a></li>
                <li><a href="products.html#lan-monitor">RK LabCore &amp; LAN Monitor</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.codecraftersindia.ebilling" target="_blank" rel="noopener noreferrer">e-Billing &amp; POS (Google Play)</a></li>
                <li><a href="services.html">Implementation &amp; Services</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Open Source</h4>
              <ul>
                <li><a href="open-source.html">Open Source Overview</a></li>
                <li><a href="https://github.com/Rajkumsr/Soniq-Max" target="_blank" rel="noopener noreferrer">Soniq Max</a></li>
                <li><a href="https://github.com/Rajkumsr/WindowsOptimizationSoftware" target="_blank" rel="noopener noreferrer">WindowsOptimizer</a></li>
                <li><a href="https://github.com/CodeCrafters-India" target="_blank" rel="noopener noreferrer">CodeCrafters-India Org</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Company &amp; Connect</h4>
              <ul>
                <li><a href="${aboutHref}">About &amp; Founder Story</a></li>
                <li><a href="about.html">Company Profile</a></li>
                <li><a href="https://wa.me/917744042203?text=Hello%20CodeCraftersIndia" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></li>
                <li><a href="mailto:rajkumarpatil2203@gmail.com?subject=Demo%20%26%20Automation%20Inquiry%20-%20CodeCraftersIndia">Email CodeCraftersIndia</a></li>
                <li><a href="contact.html">Book a Free Demo</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 CodeCraftersIndia. Built in India for Indian Businesses &amp; Open Source.</span>
            <span class="mono-meta">Offline-First • Local LAN • Open Source</span>
          </div>
        </div>
      </footer>
    `;
  }

  function initMobileNav() {
    const navToggle = document.getElementById("navToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (!navToggle || !mobileNav) return;

    navToggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      navToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileNav.hidden) {
        mobileNav.hidden = true;
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
  }

  CCI.initLayout = function () {
    const page = document.body.getAttribute("data-page") || "home";
    renderHeader(page);
    renderFooter(page);
  };
})((window.CCI = window.CCI || {}));
