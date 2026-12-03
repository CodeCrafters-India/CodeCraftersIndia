/* ==========================================================================
   CodeCraftersIndia — Hero Live LAN Monitor Telemetry Controller
   ========================================================================== */

(function (CCI) {
  "use strict";

  CCI.initLanMonitor = function () {
    const samples = CCI.DATA?.lanSamples;
    const paramTableBody = document.getElementById("paramTableBody");
    if (!samples?.length || !paramTableBody) return;

    const sampleIdEl = document.getElementById("sampleId");
    const samplePatientEl = document.getElementById("samplePatient");
    const sampleTimeEl = document.getElementById("sampleTime");
    const analyzerNameEl = document.getElementById("analyzerName");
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
      const sample = samples[index % samples.length];
      if (!sample) return;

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
      currentSampleIndex = (currentSampleIndex + 1) % samples.length;
      renderSample(currentSampleIndex);
    }

    renderSample(0);
    streamTimer = setInterval(() => {
      if (!isPaused) advanceSample();
    }, 4500);

    toggleStreamBtn?.addEventListener("click", () => {
      isPaused = !isPaused;
      toggleStreamBtn.textContent = isPaused ? "Resume" : "Pause";
      toggleStreamBtn.setAttribute("aria-pressed", String(isPaused));
      streamStatusText.textContent = isPaused ? "PAUSED" : "CONNECTED";
      streamStatusBadge.classList.toggle("status-connected", !isPaused);
      streamStatusBadge.classList.toggle("status-paused", isPaused);
    });

    nextSampleBtn?.addEventListener("click", advanceSample);

    generateReportBtn?.addEventListener("click", () => {
      if (!dispatchStatusEl) return;
      const activeId = sampleIdEl ? sampleIdEl.textContent : "SMP-26041";
      dispatchStatusEl.classList.add("is-sent");
      dispatchStatusEl.textContent = `Generated ${activeId}.pdf • Queued for WhatsApp & Email`;
    });
  };
})((window.CCI = window.CCI || {}));
