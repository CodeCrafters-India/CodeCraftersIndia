/* ==========================================================================
   CodeCraftersIndia — Application Bootstrap & Scroll-Spy
   ========================================================================== */

(function (CCI) {
  "use strict";

  function initScrollSpy() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-links .nav-link");
    if (!("IntersectionObserver" in window) || !sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const href = link.getAttribute("href");
              if (href && href.startsWith("#")) {
                link.classList.toggle("is-active", href === `#${id}`);
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  document.addEventListener("DOMContentLoaded", () => {
    CCI.initLayout?.();
    CCI.initSections?.();
    CCI.initLanMonitor?.();
    CCI.initContactForm?.();
    initScrollSpy();
  });
})((window.CCI = window.CCI || {}));
