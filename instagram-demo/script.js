/**
 * SnapLoop — Educational Login Demo Script
 *
 * SECURITY & PRIVACY GUARANTEES:
 * - No real authentication or backend requests.
 * - Entered passwords are validated locally and discarded immediately.
 * - Zero storage in localStorage, sessionStorage, or cookies.
 * - WhatsApp Click-to-Chat only opens a prefilled generic demo event message.
 * - Never includes username, password, or any user-entered input in external URLs.
 */

"use strict";

/* =========================================================
   WhatsApp Configuration
   ========================================================= */
const WHATSAPP_NUMBER = "918148073108";
const USERNAME_PATTERN = /^[a-zA-Z0-9._]{3,30}$/;
const SUBMIT_DELAY_MS = 650;
const COOLDOWN_MS = 2500;

/**
 * Builds the WhatsApp Click-to-Chat URL containing ONLY a generic
 * educational demo notification message (never user credentials).
 *
 * @returns {string} Encoded WhatsApp wa.me URL
 */
function buildDemoWhatsAppURL() {
  const message = encodeURIComponent(
    "EDUCATIONAL LOGIN DEMO NOTIFICATION\n\n" +
      "A visitor submitted the demonstration form.\n\n" +
      "Event: Demo login submission\n" +
      "Status: Demo submission\n" +
      "Date: " +
      new Date().toLocaleString()
  );

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

/**
 * Opens WhatsApp Click-to-Chat with a generic demo-event notification.
 * Note: WhatsApp always requires the user to manually press Send.
 *
 * @returns {{ url: string, opened: boolean }}
 */
function sendDemoNotification() {
  const whatsappURL = buildDemoWhatsAppURL();
  const openedWindow = window.open(whatsappURL, "_blank", "noopener,noreferrer");

  return {
    url: whatsappURL,
    opened: Boolean(openedWindow),
  };
}

/* =========================================================
   Modal Content Library (Demo-only Flows & Disclosures)
   ========================================================= */
const MODAL_CONTENT = {
  "forgot-password": {
    title: "Forgot Password (Demo Only)",
    html: `
      <p>Password recovery is disabled because <strong>SnapLoop</strong> is an educational frontend demonstration with no backend or user accounts.</p>
      <p>If you are testing the interface, click <strong>Fill sample demo values</strong> on the login card to try the validation workflow safely.</p>
    `,
  },
  signup: {
    title: "Sign Up (Demo Only)",
    html: `
      <p>Account registration is not available in this static demo.</p>
      <p>This project only showcases HTML5 form structure, CSS3 responsive layout, Vanilla JavaScript validation, and WhatsApp Click-to-Chat integration.</p>
    `,
  },
  "about-demo": {
    title: "About This Educational Demo",
    html: `
      <p><strong>SnapLoop</strong> is an original, non-affiliated login UI inspired by clean modern social app layouts.</p>
      <ul>
        <li>Built with HTML5, CSS3, and Vanilla JavaScript.</li>
        <li>Runs completely offline or on static hosts (GitHub Pages, Netlify, Vercel).</li>
        <li>Does not impersonate Instagram or collect real user credentials.</li>
      </ul>
    `,
  },
  "privacy-demo": {
    title: "Privacy & Security Guarantees",
    html: `
      <p>Your safety comes first in this demonstration:</p>
      <ul>
        <li>No real authentication API or backend database exists.</li>
        <li>No <code>localStorage</code>, <code>sessionStorage</code>, or cookies are used for form data.</li>
        <li>Entered passwords are cleared from the input immediately after validation.</li>
        <li>Neither the username nor the password is ever placed in the WhatsApp URL.</li>
      </ul>
    `,
  },
  "whatsapp-demo": {
    title: "How WhatsApp Click-to-Chat Works",
    html: `
      <p>When you submit the valid demo form, your browser opens a prefilled <strong>wa.me</strong> link for destination <code>+91 81480 73108</code>.</p>
      <p><strong>Important:</strong> This website does <em>not</em> send messages automatically. WhatsApp requires you to review and press <strong>Send</strong> yourself.</p>
      <p>Exact message format:</p>
      <pre class="modal__code">EDUCATIONAL LOGIN DEMO NOTIFICATION

A visitor submitted the demonstration form.

Event: Demo login submission
Status: Demo submission
Date: [current local date &amp; time]</pre>
    `,
  },
};

/* =========================================================
   DOM Initialization & Event Wiring
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Form & Input Elements
  const form = document.getElementById("demo-login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const usernameError = document.getElementById("username-error");
  const passwordError = document.getElementById("password-error");
  const usernameField = usernameInput.closest(".field");
  const passwordField = passwordInput.closest(".field");

  // Controls
  const togglePasswordBtn = document.getElementById("toggle-password");
  const togglePasswordText = togglePasswordBtn.querySelector(".password-toggle__text");
  const fillSampleBtn = document.getElementById("fill-sample-btn");
  const loginBtn = document.getElementById("login-btn");
  const loginBtnLabel = loginBtn.querySelector(".btn__label");
  const whatsappPreviewBtn = document.getElementById("whatsapp-preview-btn");
  const forgotPasswordBtn = document.getElementById("forgot-password-btn");
  const signupBtn = document.getElementById("signup-btn");

  // Status Banner Elements
  const statusBanner = document.getElementById("form-status");
  const statusTitle = document.getElementById("status-title");
  const statusMessage = document.getElementById("status-message");
  const fallbackLink = document.getElementById("whatsapp-fallback-link");

  // Modal Elements
  const modal = document.getElementById("info-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOkBtn = document.getElementById("modal-ok-btn");

  // Footer year
  const currentYearEl = document.getElementById("current-year");
  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Submission state guard to prevent duplicate submissions
  let isSubmitting = false;
  let lastTriggerEl = null;

  /* -------------------------------------------------------
     Field Validation Helpers
     ------------------------------------------------------- */
  function setFieldState(fieldWrapper, errorEl, message, isValid) {
    errorEl.textContent = message;
    fieldWrapper.classList.toggle("is-invalid", Boolean(message));
    fieldWrapper.classList.toggle("is-valid", !message && Boolean(isValid));
  }

  function validateUsername(showValidState = false) {
    const value = usernameInput.value.trim();

    if (!value) {
      setFieldState(
        usernameField,
        usernameError,
        "Please enter a fictional demo username.",
        false
      );
      return false;
    }

    if (value.includes(" ")) {
      setFieldState(
        usernameField,
        usernameError,
        "Demo usernames cannot contain spaces.",
        false
      );
      return false;
    }

    if (value.length < 3) {
      setFieldState(
        usernameField,
        usernameError,
        "Username must be at least 3 characters long.",
        false
      );
      return false;
    }

    if (value.length > 30) {
      setFieldState(
        usernameField,
        usernameError,
        "Username must be 30 characters or fewer.",
        false
      );
      return false;
    }

    if (!USERNAME_PATTERN.test(value)) {
      setFieldState(
        usernameField,
        usernameError,
        "Use only letters, numbers, dots (.), or underscores (_).",
        false
      );
      return false;
    }

    if (value.startsWith(".") || value.endsWith(".") || value.includes("..")) {
      setFieldState(
        usernameField,
        usernameError,
        "Username cannot start, end, or repeat dots consecutively.",
        false
      );
      return false;
    }

    setFieldState(usernameField, usernameError, "", showValidState);
    usernameInput.removeAttribute("aria-invalid");
    return true;
  }

  function validatePassword(showValidState = false) {
    const value = passwordInput.value;

    if (!value.trim()) {
      setFieldState(
        passwordField,
        passwordError,
        "Please enter a fake demo password (at least 6 characters).",
        false
      );
      passwordInput.setAttribute("aria-invalid", "true");
      return false;
    }

    if (value.length < 6) {
      setFieldState(
        passwordField,
        passwordError,
        "Demo password should be at least 6 characters long.",
        false
      );
      passwordInput.setAttribute("aria-invalid", "true");
      return false;
    }

    setFieldState(passwordField, passwordError, "", showValidState);
    passwordInput.removeAttribute("aria-invalid");
    return true;
  }

  function updateAriaInvalid(inputEl, isValid) {
    if (isValid) {
      inputEl.removeAttribute("aria-invalid");
    } else {
      inputEl.setAttribute("aria-invalid", "true");
    }
  }

  function showStatus(title, message, whatsappURL, isWarning = false) {
    statusTitle.textContent = title;
    statusMessage.textContent = message;
    statusBanner.classList.toggle("is-warning", isWarning);

    if (whatsappURL) {
      fallbackLink.href = whatsappURL;
      fallbackLink.hidden = false;
    } else {
      fallbackLink.hidden = true;
    }

    statusBanner.hidden = false;
  }

  function hideStatus() {
    statusBanner.hidden = true;
    fallbackLink.hidden = true;
  }

  function setButtonLoading(loading, labelText) {
    loginBtn.disabled = loading;
    loginBtn.classList.toggle("is-loading", loading);
    loginBtnLabel.textContent = labelText;
    form.setAttribute("aria-busy", String(loading));
  }

  /* -------------------------------------------------------
     Password Visibility Toggle
     ------------------------------------------------------- */
  function setPasswordVisibility(visible) {
    passwordInput.type = visible ? "text" : "password";
    togglePasswordText.textContent = visible ? "Hide" : "Show";
    togglePasswordBtn.setAttribute("aria-pressed", String(visible));
    togglePasswordBtn.setAttribute(
      "aria-label",
      visible ? "Hide password" : "Show password"
    );
  }

  togglePasswordBtn.addEventListener("click", () => {
    const willShow = passwordInput.type === "password";
    setPasswordVisibility(willShow);
    passwordInput.focus({ preventScroll: true });
  });

  /* -------------------------------------------------------
     Sample Demo Values Helper
     ------------------------------------------------------- */
  fillSampleBtn.addEventListener("click", () => {
    if (isSubmitting) return;

    usernameInput.value = "demo_visitor_01";
    passwordInput.value = "SampleDemo!23";
    setPasswordVisibility(false);

    const uValid = validateUsername(true);
    const pValid = validatePassword(true);
    updateAriaInvalid(usernameInput, uValid);
    updateAriaInvalid(passwordInput, pValid);
    hideStatus();
    loginBtn.focus({ preventScroll: true });
  });

  /* -------------------------------------------------------
     Live Validation Feedback
     ------------------------------------------------------- */
  usernameInput.addEventListener("input", () => {
    hideStatus();
    if (usernameField.classList.contains("is-invalid")) {
      const ok = validateUsername(true);
      updateAriaInvalid(usernameInput, ok);
    } else if (!usernameInput.value.trim()) {
      setFieldState(usernameField, usernameError, "", false);
      usernameInput.removeAttribute("aria-invalid");
    }
  });

  usernameInput.addEventListener("blur", () => {
    if (usernameInput.value.trim().length > 0) {
      const ok = validateUsername(true);
      updateAriaInvalid(usernameInput, ok);
    }
  });

  passwordInput.addEventListener("input", () => {
    hideStatus();
    if (passwordField.classList.contains("is-invalid")) {
      const ok = validatePassword(true);
      updateAriaInvalid(passwordInput, ok);
    } else if (!passwordInput.value) {
      setFieldState(passwordField, passwordError, "", false);
      passwordInput.removeAttribute("aria-invalid");
    }
  });

  passwordInput.addEventListener("blur", () => {
    if (passwordInput.value.length > 0) {
      const ok = validatePassword(true);
      updateAriaInvalid(passwordInput, ok);
    }
  });

  /* -------------------------------------------------------
     Form Submission Workflow
     ------------------------------------------------------- */
  function renderNotificationStatus(triggerLabel, notification) {
    if (notification.opened) {
      showStatus(
        triggerLabel,
        "Your demo inputs were discarded locally. WhatsApp opened in a new tab with a generic demo-event message — press Send in WhatsApp to complete it (nothing is sent automatically).",
        notification.url,
        false
      );
    } else {
      showStatus(
        triggerLabel + " (Popup blocked)",
        "Your demo inputs were discarded locally. Your browser blocked the new tab, so use the link below to open WhatsApp with the generic demo-event message and press Send manually.",
        notification.url,
        true
      );
    }
  }

  function finishDemoNotification(triggerLabel) {
    // Open WhatsApp Click-to-Chat with ONLY the generic demo-event notice
    const notification = sendDemoNotification();
    renderNotificationStatus(triggerLabel, notification);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Prevent duplicate rapid submissions
    if (isSubmitting) {
      return;
    }

    const isUsernameValid = validateUsername(true);
    const isPasswordValid = validatePassword(true);
    updateAriaInvalid(usernameInput, isUsernameValid);
    updateAriaInvalid(passwordInput, isPasswordValid);

    if (!isUsernameValid) {
      usernameInput.focus();
      return;
    }

    if (!isPasswordValid) {
      passwordInput.focus();
      return;
    }

    // Lock submission immediately
    isSubmitting = true;
    whatsappPreviewBtn.disabled = true;
    setButtonLoading(true, "Preparing demo notice...");

    // Immediately discard entered credentials from the DOM (never stored or sent)
    passwordInput.value = "";
    usernameInput.value = "";
    setPasswordVisibility(false);
    usernameField.classList.remove("is-valid", "is-invalid");
    passwordField.classList.remove("is-valid", "is-invalid");

    // Open WhatsApp synchronously inside the submit gesture so popup blockers allow it
    const notification = sendDemoNotification();

    // Brief loading animation for clear visual feedback before showing completion status
    window.setTimeout(() => {
      renderNotificationStatus("Demo event ready for WhatsApp", notification);
      setButtonLoading(false, "Submitted (cooldown)");
      loginBtn.disabled = true;

      // Cooldown prevents accidental double-tab spam on repeated clicks
      window.setTimeout(() => {
        isSubmitting = false;
        loginBtn.disabled = false;
        whatsappPreviewBtn.disabled = false;
        loginBtnLabel.textContent = "Log in (Demo)";
      }, COOLDOWN_MS);
    }, SUBMIT_DELAY_MS);
  });

  /* -------------------------------------------------------
     Standalone Generic WhatsApp Notification Button
     ------------------------------------------------------- */
  whatsappPreviewBtn.addEventListener("click", () => {
    if (isSubmitting) return;

    isSubmitting = true;
    whatsappPreviewBtn.disabled = true;
    loginBtn.disabled = true;

    // Ensure no leftover credentials remain in the password input
    passwordInput.value = "";
    setPasswordVisibility(false);

    finishDemoNotification("Generic demo notice prepared");

    window.setTimeout(() => {
      isSubmitting = false;
      whatsappPreviewBtn.disabled = false;
      loginBtn.disabled = false;
    }, COOLDOWN_MS);
  });

  /* -------------------------------------------------------
     Accessible Modal Logic
     ------------------------------------------------------- */
  function openModal(contentKey, triggerEl) {
    const entry = MODAL_CONTENT[contentKey];
    if (!entry) return;

    lastTriggerEl = triggerEl || document.activeElement;
    modalTitle.textContent = entry.title;
    modalBody.innerHTML = entry.html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus({ preventScroll: true });
  }

  function closeModal() {
    if (modal.hidden) return;

    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  forgotPasswordBtn.addEventListener("click", () =>
    openModal("forgot-password", forgotPasswordBtn)
  );
  signupBtn.addEventListener("click", () => openModal("signup", signupBtn));

  document.querySelectorAll("[data-modal-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal(btn.getAttribute("data-modal-target"), btn);
    });
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalOkBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target.hasAttribute("data-close-modal")) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
});
