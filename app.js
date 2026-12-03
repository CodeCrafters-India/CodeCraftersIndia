/* ==========================================================================
   CodeCraftersIndia — Interactive Telemetry, Tabs, Filters & Form Validation
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  if (navToggle && mobileNav) {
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

  /* ------------------------------------------------------------------------
     2. Active Nav Link Highlight on Scroll
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links .nav-link");

  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const matches = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("is-active", matches);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     3. Live Simulated LAN Monitor (Hero Card)
     ------------------------------------------------------------------------ */
  const simulatedSamples = [
    {
      sampleId: "SMP-26041",
      patientLabel: "CBC 5-Part • OPD Desk 01",
      analyzer: "Hematology 5-Part",
      params: [
        { name: "WBC", val: "12.8", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
        { name: "RBC", val: "4.62", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
        { name: "HGB", val: "10.4", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
        { name: "PLT", val: "248", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
        { name: "MCV", val: "76.2", unit: "fL", ref: "80.0 - 100.0", flag: "LOW" }
      ],
      frames: [
        "H|\\^&|||Mindray^BC5000^LAN|||P|1",
        "P|1||SMP-26041||OPD_01",
        "R|1|^^^WBC|12.8|10^3/uL||H||F"
      ]
    },
    {
      sampleId: "SMP-26042",
      patientLabel: "CBC + Platelets • Ward B",
      analyzer: "Hematology 5-Part",
      params: [
        { name: "WBC", val: "6.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
        { name: "RBC", val: "5.14", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
        { name: "HGB", val: "14.6", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
        { name: "PLT", val: "92", unit: "10^3/uL", ref: "150 - 450", flag: "LOW" },
        { name: "MCV", val: "86.5", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
      ],
      frames: [
        "H|\\^&|||Erba^H360^LAN|||P|1",
        "P|1||SMP-26042||WARD_B",
        "R|4|^^^PLT|92|10^3/uL||L||F"
      ]
    },
    {
      sampleId: "SMP-26043",
      patientLabel: "Pre-Op CBC • Collection Center",
      analyzer: "Biochem + CBC Bridge",
      params: [
        { name: "WBC", val: "7.9", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "NORMAL" },
        { name: "RBC", val: "4.88", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "NORMAL" },
        { name: "HGB", val: "13.8", unit: "g/dL", ref: "13.0 - 17.0", flag: "NORMAL" },
        { name: "PLT", val: "312", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
        { name: "MCV", val: "88.0", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
      ],
      frames: [
        "H|\\^&|||Sysmex^XP100^LAN|||P|1",
        "P|1||SMP-26043||COLLECTION",
        "R|2|^^^HGB|13.8|g/dL||N||F"
      ]
    },
    {
      sampleId: "SMP-26044",
      patientLabel: "Fever Profile • ICU Bed 04",
      analyzer: "Hematology 5-Part",
      params: [
        { name: "WBC", val: "16.4", unit: "10^3/uL", ref: "4.0 - 11.0", flag: "HIGH" },
        { name: "RBC", val: "4.31", unit: "10^6/uL", ref: "4.50 - 5.90", flag: "LOW" },
        { name: "HGB", val: "11.9", unit: "g/dL", ref: "13.0 - 17.0", flag: "LOW" },
        { name: "PLT", val: "178", unit: "10^3/uL", ref: "150 - 450", flag: "NORMAL" },
        { name: "MCV", val: "84.1", unit: "fL", ref: "80.0 - 100.0", flag: "NORMAL" }
      ],
      frames: [
        "H|\\^&|||Mindray^BC5000^LAN|||P|1",
        "P|1||SMP-26044||ICU_04",
        "R|1|^^^WBC|16.4|10^3/uL||H||F"
      ]
    }
  ];

  const sampleIdEl = document.getElementById("sampleId");
  const samplePatientEl = document.getElementById("samplePatient");
  const sampleTimeEl = document.getElementById("sampleTime");
  const analyzerNameEl = document.getElementById("analyzerName");
  const paramTableBody = document.getElementById("paramTableBody");
  const packetLogEl = document.getElementById("packetLog");
  const packetCounterEl = document.getElementById("packetCounter");
  const toggleStreamBtn = document.getElementById("toggleStreamBtn");
  const nextSampleBtn = document.getElementById("nextSampleBtn");
  const streamStatusBadge = document.getElementById("streamStatusBadge");
  const streamStatusText = document.getElementById("streamStatusText");
  const generateReportBtn = document.getElementById("generateReportBtn");
  const dispatchStatusEl = document.getElementById("dispatchStatus");

  let currentSampleIndex = 0;
  let packetSeq = 142;
  let isPaused = false;
  let streamTimer = null;

  function formatCurrentIST() {
    try {
      return (
        new Intl.DateTimeFormat("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Kolkata"
        }).format(new Date()) + " IST"
      );
    } catch (_err) {
      return new Date().toTimeString().slice(0, 8) + " IST";
    }
  }

  function renderSample(index) {
    const sample = simulatedSamples[index % simulatedSamples.length];
    if (!sample || !paramTableBody) return;

    sampleIdEl.textContent = sample.sampleId;
    samplePatientEl.textContent = sample.patientLabel;
    analyzerNameEl.textContent = sample.analyzer;
    sampleTimeEl.textContent = formatCurrentIST();

    paramTableBody.innerHTML = sample.params
      .map((row) => {
        const flagClass =
          row.flag === "HIGH"
            ? "flag-high"
            : row.flag === "LOW"
            ? "flag-low"
            : "flag-normal";
        return `
          <tr>
            <td>${row.name}</td>
            <td class="num-col">${row.val}</td>
            <td>${row.unit}</td>
            <td>${row.ref}</td>
            <td class="flag-col"><span class="flag-chip ${flagClass}">${row.flag}</span></td>
          </tr>
        `;
      })
      .join("");

    packetSeq += 1;
    packetCounterEl.textContent = `PKT #${String(packetSeq).padStart(4, "0")}`;

    packetLogEl.innerHTML = sample.frames
      .map(
        (frame) =>
          `<div class="packet-line"><span class="pkt-dir">RX&lt;&lt;</span>${frame}</div>`
      )
      .join("");

    if (dispatchStatusEl) {
      dispatchStatusEl.classList.remove("is-sent");
      dispatchStatusEl.textContent = `Ready for instant PDF & WhatsApp dispatch (${sample.sampleId})`;
    }
  }

  function advanceSample() {
    currentSampleIndex = (currentSampleIndex + 1) % simulatedSamples.length;
    renderSample(currentSampleIndex);
  }

  function startStream() {
    if (streamTimer) clearInterval(streamTimer);
    streamTimer = setInterval(() => {
      if (!isPaused) {
        advanceSample();
      }
    }, 4500);
  }

  if (paramTableBody) {
    renderSample(0);
    startStream();
  }

  if (toggleStreamBtn) {
    toggleStreamBtn.addEventListener("click", () => {
      isPaused = !isPaused;
      toggleStreamBtn.textContent = isPaused ? "Resume" : "Pause";
      toggleStreamBtn.setAttribute("aria-pressed", String(isPaused));
      streamStatusText.textContent = isPaused ? "PAUSED" : "CONNECTED";
      streamStatusBadge.classList.toggle("status-connected", !isPaused);
      streamStatusBadge.classList.toggle("status-paused", isPaused);
    });
  }

  if (nextSampleBtn) {
    nextSampleBtn.addEventListener("click", () => {
      advanceSample();
    });
  }

  if (generateReportBtn && dispatchStatusEl) {
    generateReportBtn.addEventListener("click", () => {
      const activeId = sampleIdEl ? sampleIdEl.textContent : "SMP-26041";
      dispatchStatusEl.classList.add("is-sent");
      dispatchStatusEl.textContent = `Generated ${activeId}.pdf • Queued for WhatsApp & Email`;
    });
  }

  /* ------------------------------------------------------------------------
     4. RK LabCore Module Explorer Tabs
     ------------------------------------------------------------------------ */
  const moduleDetails = {
    lan: {
      code: "Module 01 // ASTM Listener",
      badge: "Zero Manual Typing",
      desc: "Listens directly on your local subnet for analyzer output packets (Mindray, Erba, Sysmex, Horiba compatible protocols) and maps every CBC or biochemistry parameter into the patient sample record automatically.",
      specs: [
        ["Protocol", "ASTM E1381 / E1394 • HL7 over TCP/IP"],
        ["Capture Latency", "< 1 second on machine print/send"],
        ["Internet Needed", "None (100% Local LAN)"]
      ]
    },
    network: {
      code: "Module 02 // Dual Desktop + LAN Web",
      badge: "Multi-Desk Sync",
      desc: "Run the core desktop software on your main lab computer while reception, billing desks, and doctors open live test status from any browser or phone connected to your local Wi-Fi.",
      specs: [
        ["Host Mode", "Main Lab PC (Windows Desktop)"],
        ["Client Access", "Any PC, Tablet, or Phone via Local IP"],
        ["Concurrent Desks", "Reception, Billing, Pathologist & Owner"]
      ]
    },
    reports: {
      code: "Module 03 // Automated Dispatch",
      badge: "1-Click Delivery",
      desc: "Generates clean, letterhead-ready PDF diagnostic reports with highlighted abnormal flags, then sends directly to patients and referring doctors over WhatsApp and Email.",
      specs: [
        ["Flagging", "Automatic High / Low reference alerts"],
        ["Delivery Channels", "1-Click WhatsApp & Email PDF"],
        ["Print Support", "Laser A4, Letterhead & Custom Margins"]
      ]
    }
  };

  const inspectorTabs = document.querySelectorAll(".inspector-tab");
  const inspectorPanel = document.getElementById("rkInspectorPanel");

  if (inspectorTabs.length && inspectorPanel) {
    inspectorTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-module");
        const data = moduleDetails[key];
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

  /* ------------------------------------------------------------------------
     5. Solutions Filter Pills (All / Commercial / Open Source)
     ------------------------------------------------------------------------ */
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

  /* ------------------------------------------------------------------------
     6. Preset Automation Dropdown from Product CTA Buttons
     ------------------------------------------------------------------------ */
  const automationSelect = document.getElementById("automationType");
  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.getAttribute("data-preset");
      if (automationSelect && preset) {
        automationSelect.value = preset;
      }
    });
  });

  /* ------------------------------------------------------------------------
     7. Contact & Demo Request Form Validation + Instant Confirmation
     ------------------------------------------------------------------------ */
  const demoForm = document.getElementById("demoForm");
  const formConfirmation = document.getElementById("formConfirmation");
  const confirmSummary = document.getElementById("confirmSummary");
  const confirmWhatsappLink = document.getElementById("confirmWhatsappLink");
  const resetFormBtn = document.getElementById("resetFormBtn");

  function setFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`err-${fieldId}`);
    if (!input || !errorEl) return;

    const wrapper = input.closest(".form-field");
    if (message) {
      wrapper?.classList.add("has-error");
      errorEl.textContent = message;
    } else {
      wrapper?.classList.remove("has-error");
      errorEl.textContent = "";
    }
  }

  function validateForm() {
    let valid = true;

    const fullName = document.getElementById("fullName").value.trim();
    const businessName = document.getElementById("businessName").value.trim();
    const city = document.getElementById("city").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const automationType = document.getElementById("automationType").value.trim();

    if (fullName.length < 2) {
      setFieldError("fullName", "Please enter your name.");
      valid = false;
    } else {
      setFieldError("fullName", "");
    }

    if (businessName.length < 2) {
      setFieldError("businessName", "Please enter your business or lab name.");
      valid = false;
    } else {
      setFieldError("businessName", "");
    }

    if (city.length < 2) {
      setFieldError("city", "Please enter your city.");
      valid = false;
    } else {
      setFieldError("city", "");
    }

    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      setFieldError("phone", "Enter a valid 10-digit Phone or WhatsApp number.");
      valid = false;
    } else {
      setFieldError("phone", "");
    }

    if (!automationType) {
      setFieldError("automationType", "Please select what you want to automate.");
      valid = false;
    } else {
      setFieldError("automationType", "");
    }

    return {
      valid,
      values: { fullName, businessName, city, phone, automationType }
    };
  }

  if (demoForm && formConfirmation) {
    ["fullName", "businessName", "city", "phone", "automationType"].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener("input", () => setFieldError(id, ""));
      el?.addEventListener("change", () => setFieldError(id, ""));
    });

    demoForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validateForm();
      if (!result.valid) return;

      const { fullName, businessName, city, phone, automationType } = result.values;

      confirmSummary.textContent =
        `Thank you, ${fullName} (${businessName}, ${city}). Your demo inquiry for "${automationType}" on ${phone} is ready.`;

      const waText = encodeURIComponent(
        `Hello CodeCraftersIndia, I am ${fullName} from ${businessName} (${city}). I would like a live demo for: ${automationType}. Contact: ${phone}`
      );
      confirmWhatsappLink.href = `https://wa.me/917744042203?text=${waText}`;

      demoForm.hidden = true;
      formConfirmation.hidden = false;
    });

    resetFormBtn?.addEventListener("click", () => {
      demoForm.reset();
      formConfirmation.hidden = true;
      demoForm.hidden = false;
    });
  }
})();
