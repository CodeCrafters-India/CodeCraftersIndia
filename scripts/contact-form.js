/* ==========================================================================
   CodeCraftersIndia — Demo Request Form Validation & WhatsApp Dispatch
   ========================================================================== */

(function (CCI) {
  "use strict";

  CCI.initContactForm = function () {
    const automationSelect = document.getElementById("automationType");

    // Pre-fill dropdown from ?preset=... query parameter on contact.html
    if (automationSelect && window.location.search) {
      const params = new URLSearchParams(window.location.search);
      const presetParam = params.get("preset");
      if (presetParam) {
        automationSelect.value = presetParam;
      }
    }

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.getAttribute("data-preset");
        if (automationSelect && preset) {
          automationSelect.value = preset;
        }
      });
    });

    const demoForm = document.getElementById("demoForm");
    const formConfirmation = document.getElementById("formConfirmation");
    const confirmSummary = document.getElementById("confirmSummary");
    const confirmWhatsappLink = document.getElementById("confirmWhatsappLink");
    const resetFormBtn = document.getElementById("resetFormBtn");

    if (!demoForm || !formConfirmation) return;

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
  };
})((window.CCI = window.CCI || {}));
