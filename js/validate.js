/* ==========================================================================
   Ledgr — shared validation engine
   Every rule here is intentionally centralized so the same logic (and the
   same messages) apply everywhere a field of that type appears.
   ========================================================================== */

const Validators = {
  required(value, message) {
    return value.trim().length > 0 ? null : message;
  },

  name(value) {
    const v = value.trim();
    if (v.length === 0) return "Please enter your name.";
    // Alphabetic characters and single spaces only — no digits or symbols.
    if (!/^[A-Za-z]+(?:\s[A-Za-z]+)*$/.test(v)) {
      return "Name can only contain letters (no numbers or symbols).";
    }
    if (v.length < 2) return "Name must be at least 2 characters.";
    return null;
  },

  phone(value) {
    const v = value.trim();
    if (v.length === 0) return "Please enter your phone number.";
    if (!/^\d+$/.test(v)) return "Phone number can only contain digits.";
    if (v.length > 10) return "Phone number cannot exceed 10 digits.";
    if (v.length < 10) return "Phone number must be 10 digits.";
    return null;
  },

  email(value) {
    const v = value.trim();
    if (v.length === 0) return "Please enter your email address.";
    // Rejects things like john@.com, double dots, missing TLD, etc.
    const re = /^[^\s@]+@[^\s@.][^\s@]*\.[a-zA-Z]{2,}$/;
    if (!re.test(v) || v.includes("..") || v.startsWith("@") ) {
      return "Please enter a valid email address.";
    }
    return null;
  },

  passwordRules(value) {
    return {
      length: value.length >= 8,
      upper: /[A-Z]/.test(value),
      lower: /[a-z]/.test(value),
      digit: /[0-9]/.test(value),
      special: /[^A-Za-z0-9]/.test(value),
    };
  },

  password(value) {
    if (value.length === 0) return "Please enter a password.";
    const r = this.passwordRules(value);
    const allMet = Object.values(r).every(Boolean);
    if (!allMet) {
      return "Password does not meet all requirements below.";
    }
    return null;
  },

  confirmPassword(value, original) {
    if (value.length === 0) return "Please confirm your password.";
    if (value !== original) return "Passwords do not match.";
    return null;
  },

  subject(value) {
    return value.trim().length === 0 ? "Please enter a subject." : null;
  },

  message(value) {
    if (value.trim().length === 0) return "Please enter your message.";
    if (value.trim().length < 10) return "Message should be at least 10 characters.";
    return null;
  },

  checkbox(checked, message) {
    return checked ? null : message;
  },
};

/**
 * Wires up live + submit-time validation for a <form>.
 * fieldConfigs: { [inputName]: (input, form) => errorString|null }
 */
function attachFormValidation(form, fieldConfigs, onValidSubmit) {
  if (!form) return;

  function showError(input, message) {
    const wrap = input.closest(".field") || input.closest(".checkbox-row");
    if (!wrap) return;
    wrap.classList.toggle("has-error", Boolean(message));
    const errorEl = wrap.querySelector(".field-error");
    if (errorEl) errorEl.textContent = message || "";
  }

  function validateField(input) {
    const validator = fieldConfigs[input.name];
    if (!validator) return true;
    const error = validator(input, form);
    showError(input, error);
    return !error;
  }

  Object.keys(fieldConfigs).forEach((name) => {
    const input = form.elements[name];
    if (!input) return;
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => {
      // Re-validate as they type once an error is already showing,
      // so the message clears the moment it's fixed.
      const wrap = input.closest(".field");
      if (wrap && wrap.classList.contains("has-error")) validateField(input);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let allValid = true;
    Object.keys(fieldConfigs).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      const ok = validateField(input);
      if (!ok) allValid = false;
    });

    const banner = form.querySelector(".form-banner");
    if (!allValid) {
      if (banner) {
        banner.textContent = "Please fix the highlighted fields before continuing.";
        banner.className = "form-banner error show";
      }
      const firstError = form.querySelector(".field.has-error input, .field.has-error textarea");
      if (firstError) firstError.focus();
      return;
    }

    if (banner) banner.classList.remove("show");
    onValidSubmit(form);
  });
}

/* Restrict a text input to letters/spaces only as the user types. */
function restrictToAlpha(input) {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/[^A-Za-z\s]/g, "");
  });
}

/* Restrict a text input to digits only, capped at maxLen, as the user types. */
function restrictToDigits(input, maxLen) {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(0, maxLen);
  });
}

/* Live password-strength meter + checklist. Expects:
   - passwordInput: the <input>
   - barsContainer: element with 4 <span> bars
   - rulesListEl: <ul> whose <li data-rule="length|upper|lower|digit|special"> get a "met" class
*/
function wirePasswordStrength(passwordInput, barsContainer, rulesListEl) {
  if (!passwordInput) return;
  passwordInput.addEventListener("input", () => {
    const rules = Validators.passwordRules(passwordInput.value);
    const metCount = Object.values(rules).filter(Boolean).length;

    if (rulesListEl) {
      rulesListEl.querySelectorAll("[data-rule]").forEach((li) => {
        li.classList.toggle("met", Boolean(rules[li.dataset.rule]));
      });
    }

    if (barsContainer) {
      const bars = barsContainer.querySelectorAll("span");
      const colors = ["var(--danger)", "var(--accent-2)", "var(--accent-2)", "var(--accent)"];
      bars.forEach((bar, i) => {
        const threshold = i + 1;
        const active = passwordInput.value.length > 0 && metCount >= threshold + 1 || (metCount === 5 && i < 4);
        bar.style.background = metCount > i ? colors[Math.min(metCount - 1, 3)] : "var(--surface-2)";
      });
    }
  });
}
