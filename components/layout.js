/* ==========================================================================
   CodeCraftersIndia — Shared Header, Navigation & Footer Component
   ========================================================================== */

(function (CCI) {
  "use strict";

  function sectionHref(isHome, hash) {
    return isHome ? `#${hash}` : `index.html#${hash}`;
  }

  function renderHeader(page) {
    const mount = document.getElementById("siteHeaderMount");
    if (!mount) return;

    const isHome = page === "home";
    const isAbout = page === "about";

    mount.innerHTML = `
      <div class="top-utility-bar">
        <div class="container top-utility-inner">
          <div class="utility-left">
            <span class="utility-item">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
              MSME Udyam: <code class="mono-code">UDYAM-MH-32-0313215</code>
            </span>
            <span class="utility-sep" aria-hidden="true">|</span>
            <span class="utility-item">Maharashtra, India</span>
          </div>
          <div class="utility-right">
            <a href="tel:+917744042203" class="utility-link">+91 77440 42203</a>
            <span class="utility-sep" aria-hidden="true">•</span>
            <a href="mailto:rajkumarpatil2203@gmail.com" class="utility-link">rajkumarpatil2203@gmail.com</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="top">
        <div class="container nav-inner">
          <a href="${isHome ? "#top" : "index.html"}" class="brand" aria-label="CodeCraftersIndia Home">
            <img src="CodeCrafters.png" alt="CodeCraftersIndia Logo" class="brand-logo" width="38" height="38" />
            <span class="brand-name">CodeCraftersIndia</span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            <a href="${sectionHref(isHome, "products")}" class="nav-link">Products</a>
            <a href="${sectionHref(isHome, "lan-monitor")}" class="nav-link">LAN Monitor USP</a>
            <a href="${sectionHref(isHome, "open-source")}" class="nav-link">Open Source</a>
            <a href="${sectionHref(isHome, "services")}" class="nav-link">Services</a>
            <a href="about.html" class="nav-link${isAbout ? " is-active" : ""}">About Us</a>
            <a href="${sectionHref(isHome, "contact")}" class="nav-link">Contact</a>
          </nav>

          <div class="nav-actions">
            <a href="https://wa.me/917744042203?text=Hello%20CodeCraftersIndia%2C%20I%20would%20like%20to%20book%20a%20free%20demo." target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm nav-wa-btn">
              WhatsApp
            </a>
            <a href="${sectionHref(isHome, "contact")}" class="btn btn-primary btn-sm">Book a Free Demo</a>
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
            <a href="${sectionHref(isHome, "products")}" class="mobile-nav-link">Products</a>
            <a href="${sectionHref(isHome, "lan-monitor")}" class="mobile-nav-link">LAN Monitor USP</a>
            <a href="${sectionHref(isHome, "open-source")}" class="mobile-nav-link">Open Source</a>
            <a href="${sectionHref(isHome, "services")}" class="mobile-nav-link">Services</a>
            <a href="about.html" class="mobile-nav-link${isAbout ? " is-active" : ""}">About Us</a>
            <a href="${sectionHref(isHome, "contact")}" class="mobile-nav-link">Contact</a>
            <a href="${sectionHref(isHome, "contact")}" class="btn btn-primary btn-full">Book a Free Demo</a>
          </div>
        </div>
      </header>
    `;

    initMobileNav();
  }

  function renderFooter(page) {
    const mount = document.getElementById("siteFooterMount");
    if (!mount) return;

    const isHome = page === "home";

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-about">
              <div class="footer-brand">
                <img src="CodeCrafters.png" alt="CodeCraftersIndia" class="footer-logo" width="32" height="32" />
                <div>
                  <strong class="footer-brand-name">CodeCraftersIndia</strong>
                  <span class="footer-brand-sub">Maharashtra, India</span>
                </div>
              </div>
              <p class="footer-tagline">
                Smart Offline-First, LAN-Enabled &amp; Open-Source Software Built for Indian Businesses and Power Users.
              </p>
              <div class="footer-udyam-pill">
                <span>MSME Udyam Reg:</span>
                <code class="mono-code">UDYAM-MH-32-0313215</code>
              </div>
            </div>

            <div class="footer-col">
              <h4>Commercial Solutions</h4>
              <ul>
                <li><a href="${sectionHref(isHome, "products")}">RK LabCore (Lab Software)</a></li>
                <li><a href="${sectionHref(isHome, "lan-monitor")}">LAN Monitor USP</a></li>
                <li><a href="https://play.google.com/store/apps/details?id=com.codecraftersindia.ebilling" target="_blank" rel="noopener noreferrer">e-Billing &amp; POS (Google Play)</a></li>
                <li><a href="${sectionHref(isHome, "products")}">Custom AI &amp; Automation</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Open Source</h4>
              <ul>
                <li><a href="https://github.com/Rajkumsr/Soniq-Max" target="_blank" rel="noopener noreferrer">Soniq Max</a></li>
                <li><a href="https://github.com/Rajkumsr/WindowsOptimizationSoftware" target="_blank" rel="noopener noreferrer">WindowsOptimizer</a></li>
                <li><a href="https://github.com/CodeCrafters-India" target="_blank" rel="noopener noreferrer">CodeCrafters-India Org</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Company &amp; Connect</h4>
              <ul>
                <li><a href="about.html">About Us</a></li>
                <li><a href="https://wa.me/917744042203" target="_blank" rel="noopener noreferrer">WhatsApp: +91 77440 42203</a></li>
                <li><a href="mailto:rajkumarpatil2203@gmail.com">rajkumarpatil2203@gmail.com</a></li>
                <li><a href="${sectionHref(isHome, "contact")}">Book a Free Demo</a></li>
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
