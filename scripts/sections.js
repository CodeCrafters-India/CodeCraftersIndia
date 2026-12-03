/* ==========================================================================
   CodeCraftersIndia — Section Renderers, Tabs & Filter Controls
   ========================================================================== */

(function (CCI) {
  "use strict";

  const ICONS = {
    check: `<svg class="check-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
    cross: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
    play: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>`,
    github: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>`,
    server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"></rect><rect x="2" y="14" width="20" height="8" rx="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
    network: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="2"></circle><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"></path></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`,
    message: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
    audio: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>`
  };

  function renderSecondaryProducts() {
    const grid = document.getElementById("productsGrid");
    if (!grid || !CCI.DATA?.secondaryProducts) return;

    const hasInlineForm = Boolean(document.getElementById("demoForm"));

    const cardsHtml = CCI.DATA.secondaryProducts
      .map((prod, idx) => {
        const features = prod.features
          .map((item) => `<li>${ICONS.check}<span>${item}</span></li>`)
          .join("");

        const isRetail = idx === 0;
        const cardVariantClass = isRetail ? "product-card-retail" : "product-card-custom";
        const badgeVariantClass = isRetail ? "badge-orange" : "badge-emerald";
        const primaryBtnClass = isRetail ? "btn-orange" : "btn-primary";
        const secondaryBtnClass = isRetail ? "btn-secondary" : "btn-emerald";

        const primaryBtn = prod.primaryAction
          ? `<a href="${prod.primaryAction.href}"${
              prod.primaryAction.external ? ' target="_blank" rel="noopener noreferrer"' : ""
            } class="btn ${primaryBtnClass} btn-md">${prod.primaryAction.playIcon ? ICONS.play : ""}${prod.primaryAction.label}</a>`
          : "";

        let secondaryBtn = "";
        if (prod.secondaryAction) {
          const preset = prod.secondaryAction.preset || "";
          const targetHref = hasInlineForm
            ? "#contact"
            : `contact.html${preset ? `?preset=${encodeURIComponent(preset)}` : ""}`;
          secondaryBtn = `<a href="${targetHref}" class="btn ${secondaryBtnClass} btn-md" data-preset="${preset}">${prod.secondaryAction.label}</a>`;
        }

        return `
          <article class="card product-card ${cardVariantClass}" data-category="commercial">
            <div class="card-top-meta">
              <span class="badge ${badgeVariantClass}">${prod.badge}</span>
              <span class="mono-meta">${prod.meta}</span>
            </div>
            <h3 class="card-title">${prod.title}</h3>
            <p class="card-lead">${prod.lead}</p>
            <ul class="feature-list compact">${features}</ul>
            <div class="card-actions">${primaryBtn}${secondaryBtn}</div>
          </article>
        `;
      })
      .join("");

    grid.insertAdjacentHTML("beforeend", cardsHtml);
  }

  function renderComparison() {
    const mount = document.getElementById("comparisonGridMount");
    if (!mount || !CCI.DATA?.comparison) return;

    const { old, modern } = CCI.DATA.comparison;

    function buildColumn(col, isNew) {
      const iconHtml = isNew
        ? `<span class="compare-icon icon-check" aria-hidden="true">${ICONS.check}</span>`
        : `<span class="compare-icon icon-cross" aria-hidden="true">${ICONS.cross}</span>`;

      const items = col.items
        .map(
          ([title, desc]) => `
          <li>
            ${iconHtml}
            <div>
              <strong>${title}</strong>
              <span>${desc}</span>
            </div>
          </li>`
        )
        .join("");

      return `
        <div class="compare-card ${isNew ? "compare-new" : "compare-old"}">
          <div class="compare-header">
            <span class="compare-tag ${isNew ? "tag-new" : "tag-old"}">${col.tag}</span>
            <h3>${col.title}</h3>
            <p>${col.subtitle}</p>
          </div>
          <ul class="compare-list">${items}</ul>
        </div>
      `;
    }

    mount.innerHTML = buildColumn(old, false) + buildColumn(modern, true);
  }

  function renderArchitecture() {
    const mount = document.getElementById("archGridMount");
    if (!mount || !CCI.DATA?.architecturePillars) return;

    mount.innerHTML = CCI.DATA.architecturePillars
      .map(
        (item) => `
        <div class="arch-card">
          <div class="arch-icon" aria-hidden="true">${ICONS[item.icon] || ICONS.server}</div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>`
      )
      .join("");
  }

  function renderOpenSource() {
    const mount = document.getElementById("ossGrid");
    if (!mount || !CCI.DATA?.openSourceProjects) return;

    mount.innerHTML = CCI.DATA.openSourceProjects
      .map((proj) => {
        const meta = proj.tags.map((t) => `<span>${t}</span>`).join("<span>•</span>");
        return `
          <article class="oss-card" data-category="open-source">
            <div class="oss-card-header">
              <div class="oss-badges">
                <span class="badge badge-violet">${proj.badge}</span>
                <span class="badge badge-github">${ICONS.github} GitHub</span>
              </div>
              <div class="oss-icon-box" aria-hidden="true">${ICONS[proj.icon] || ICONS.cpu}</div>
            </div>
            <h3 class="oss-title">${proj.title}</h3>
            <p class="oss-desc">${proj.desc}</p>
            <div class="oss-meta-strip">${meta}</div>
            <div class="oss-actions">
              <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-oss-primary btn-md">View on GitHub</a>
              <a href="${proj.releasesUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-oss-secondary btn-md">Download Release</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderProcessSteps() {
    const mount = document.getElementById("stepsGridMount");
    if (!mount || !CCI.DATA?.processSteps) return;

    mount.innerHTML = CCI.DATA.processSteps
      .map(
        (step) => `
        <li class="step-card">
          <div class="step-top">
            <div class="step-num mono-code">${step.num}</div>
            <span class="step-tag">${step.tag}</span>
          </div>
          <h3 class="step-title">${step.title}</h3>
          <p class="step-desc">${step.desc}</p>
        </li>`
      )
      .join("");
  }

  function initRkModuleTabs() {
    const inspectorTabs = document.querySelectorAll(".inspector-tab");
    const inspectorPanel = document.getElementById("rkInspectorPanel");
    const modules = CCI.DATA?.rkModules;
    if (!inspectorTabs.length || !inspectorPanel || !modules) return;

    inspectorTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-module");
        const data = modules[key];
        if (!data) return;

        inspectorTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });

        const specsHtml = data.specs
          .map(
            ([label, val]) => `
            <div class="spec-row">
              <span>${label}</span>
              <code>${val}</code>
            </div>`
          )
          .join("");

        inspectorPanel.innerHTML = `
          <div class="inspector-head">
            <span class="mono-code">${data.code}</span>
            <span class="badge badge-emerald-soft">${data.badge}</span>
          </div>
          <p class="inspector-desc">${data.desc}</p>
          <div class="inspector-specs">${specsHtml}</div>
        `;
      });
    });
  }

  function initSolutionsFilter() {
    const filterPills = document.querySelectorAll(".filter-pill");
    const productsSection = document.getElementById("products");
    const productsGrid = document.getElementById("productsGrid");
    const lanSection = document.getElementById("lan-monitor");
    const archSection = document.getElementById("architecture");
    const ossSection = document.getElementById("open-source");

    filterPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        const filter = pill.getAttribute("data-filter");

        filterPills.forEach((p) => {
          const isCurrent = p === pill;
          p.classList.toggle("is-active", isCurrent);
          p.setAttribute("aria-selected", String(isCurrent));
        });

        if (filter === "all") {
          productsGrid?.classList.remove("is-filtered-out");
          lanSection?.classList.remove("is-filtered-out");
          archSection?.classList.remove("is-filtered-out");
          ossSection?.classList.remove("is-filtered-out");
          if (productsSection) productsSection.style.paddingBottom = "";
        } else if (filter === "commercial") {
          productsGrid?.classList.remove("is-filtered-out");
          lanSection?.classList.remove("is-filtered-out");
          archSection?.classList.remove("is-filtered-out");
          ossSection?.classList.add("is-filtered-out");
          if (productsSection) productsSection.style.paddingBottom = "";
        } else if (filter === "open-source") {
          productsGrid?.classList.add("is-filtered-out");
          lanSection?.classList.add("is-filtered-out");
          archSection?.classList.add("is-filtered-out");
          ossSection?.classList.remove("is-filtered-out");
          if (productsSection) productsSection.style.paddingBottom = "32px";
        }
      });
    });
  }

  CCI.initSections = function () {
    renderSecondaryProducts();
    renderComparison();
    renderArchitecture();
    renderOpenSource();
    renderProcessSteps();
    initRkModuleTabs();
    initSolutionsFilter();
  };
})((window.CCI = window.CCI || {}));
