/* ==========================================================================
   Ledgr — shared chrome (nav + footer), icons, and mock session handling.
   This is a front-end-only demo: "auth" is simulated with localStorage so
   the Login / Sign-Up / Dashboard / Logout flow is fully click-through-able
   without a backend. Swap Auth.* for real API calls when wiring a backend.
   ========================================================================== */

const Icons = {
  facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`,
  twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-7.2L4.5 22H1.4l8.1-9.3L1 2h7.2l5 6.6L18.9 2Zm-1.2 18h1.7L7.4 3.9H5.6L17.7 20Z"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.6c0-1.34-.02-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21h-4V9Z"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9.5v5l4.5-2.5-4.5-2.5Z" fill="currentColor" stroke="none"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></svg>`,
  grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7Z"/></svg>`,
  card: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20"/></svg>`,
  history: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/><path d="M12 7v5l4 2"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.14.36.38.68.7.92.32.24.71.38 1.11.4h.09a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1Z"/></svg>`,
  wallet: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-1"/><path d="M17 12h4v4h-4a2 2 0 0 1 0-4Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8 9.9a16 16 0 0 0 6 6l1.4-1.4a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6a2 2 0 0 1 1.8 2Z"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2.5"/><path d="m2 7 10 6 10-6"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4"/><circle cx="12" cy="12" r="10"/><path d="M12 16h.01"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 8.7 8 11 4.6-2.3 8-6 8-11V5l-8-3Z"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z"/></svg>`,
  shopping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg>`,
  coffee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8Z"/><path d="M6 2v2M10 2v2M14 2v2"/></svg>`,
  film: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16l4-4 4 4 6-6"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
};

/* ---------------- Mock auth (localStorage-backed) ---------------- */
const Auth = {
  KEY: "ledgr_session",
  USERS_KEY: "ledgr_users",

  getUsers() {
    return JSON.parse(localStorage.getItem(this.USERS_KEY) || "[]");
  },
  saveUser(user) {
    const users = this.getUsers();
    users.push(user);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  },
  findUser(email) {
    return this.getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase());
  },
  login(email, name, role = "personal") {
    sessionStorage.setItem(this.KEY, JSON.stringify({ email, name, role, since: Date.now() }));
  },
  logout() {
    sessionStorage.removeItem(this.KEY);
  },
  currentUser() {
    try {
      const user = JSON.parse(sessionStorage.getItem(this.KEY) || "null");
      if (user && !user.role) user.role = this.inferRole(user.email);
      return user;
    } catch {
      return null;
    }
  },
  inferRole(email) {
    const e = (email || "").toLowerCase();
    if (e.startsWith("admin@") || e.includes("admin@") || e.includes("@admin.")) return "admin";
    return "personal";
  },
  isAuthenticated() {
    return Boolean(this.currentUser());
  },
};

/* ---------------- Nav / Footer chrome ---------------- */
function renderNav(activePage) {
  const el = document.getElementById("nav-placeholder");
  if (!el) return;
  const user = Auth.currentUser();

  const links = [
    { href: "index.html", label: "Home", key: "home" },
    { href: "about.html", label: "About", key: "about" },
    { href: "features.html", label: "Features", key: "features" },
    { href: "how-it-works.html", label: "How It Works", key: "how-it-works" },
    { href: "faq.html", label: "FAQ", key: "faq" },
    { href: "contact.html", label: "Contact", key: "contact" },
  ];
  if (user) links.push({ href: "dashboard.html", label: "Dashboard", key: "dashboard" });

  const linksHtml = links
    .map((l) => `<a href="${l.href}" class="${activePage === l.key ? "active" : ""}">${l.label}</a>`)
    .join("");

  const actionsHtml = user
    ? `<div class="nav-user">
         <span>Hi, ${escapeHtml(user.name.split(" ")[0])}</span>
       </div>
       <button class="btn btn-ghost btn-sm" id="nav-logout-btn">${Icons.logout} Log Out</button>`
    : `<a href="login.html" class="btn btn-ghost btn-sm">Log In</a>
       <a href="signup.html" class="btn btn-primary btn-sm">Sign Up</a>`;

  el.innerHTML = `
    <nav class="nav">
      <div class="nav-inner">
        <a href="index.html" class="brand">
          <img src="assets/logo.webp" alt="Logo" class="site-logo" style="height: 48px; width: auto; flex-shrink: 0; object-fit: contain;" />
        </a>
        <button type="button" class="nav-toggle" id="nav-toggle" aria-label="Open menu" aria-expanded="false">${Icons.menu}</button>
        <div class="nav-links" id="nav-links">${linksHtml}</div>
        <div class="nav-actions">${actionsHtml}</div>
      </div>
      <div class="nav-drawer" id="nav-drawer" hidden>
        <div class="nav-drawer-links">${linksHtml}</div>
        <div class="nav-drawer-actions">${actionsHtml}</div>
      </div>
    </nav>`;

  const logoutBtn = document.getElementById("nav-logout-btn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      Auth.logout();
      window.location.href = "login.html";
    });
  }

  // Mobile drawer may duplicate logout button ids — bind all
  document.querySelectorAll("#nav-drawer #nav-logout-btn, .nav-drawer #nav-logout-btn").forEach((btn) => {
    btn.id = "";
    btn.addEventListener("click", () => {
      Auth.logout();
      window.location.href = "login.html";
    });
  });

  const toggle = document.getElementById("nav-toggle");
  const drawer = document.getElementById("nav-drawer");
  if (toggle && drawer) {
    toggle.addEventListener("click", () => {
      const open = drawer.classList.toggle("is-open");
      drawer.hidden = !open;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.innerHTML = open ? Icons.check : Icons.menu;
      // use X-like via alert icon if check looks wrong — better use menu still or a simple ×
      if (open) toggle.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
      else toggle.innerHTML = Icons.menu;
      document.body.classList.toggle("nav-open", open);
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        drawer.classList.remove("is-open");
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.innerHTML = Icons.menu;
        document.body.classList.remove("nav-open");
      });
    });
  }
}

function renderFooter() {
  const el = document.getElementById("footer-placeholder");
  if (!el) return;
      el.innerHTML = `
      <section style="position: relative; width: 100%; padding: 120px 24px; background-image: url('assets/feat_new_cards.webp'); background-size: cover; background-position: center; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; border-bottom: 1px solid var(--border); overflow: hidden;">
        <div style="position: absolute; inset: 0; background: linear-gradient(180deg, rgba(3, 7, 18, 0.1) 0%, rgba(3, 7, 18, 0.95) 100%); z-index: 1;"></div>
        <div class="container" style="position: relative; z-index: 2; max-width: 720px; display: flex; flex-direction: column; align-items: center;">
          <h2 style="font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 700; color: #ffffff; margin-bottom: 16px; line-height: 1.15;">Ready to upgrade your wallet?</h2>
          <p style="font-size: 1.12rem; color: rgba(255, 255, 255, 0.9); margin-bottom: 32px; line-height: 1.65; font-weight: 500;">Join 2.4M+ users sending, spending, and saving smarter with Stackly.</p>
          <a href="404.html" class="btn btn-primary" style="padding: 14px 32px; font-size: 1.05rem;">Get Started Free</a>
        </div>
      </section>
      <footer class="footer" style="padding-top: 56px; padding-bottom: 28px; border-top: 1px solid var(--border);">
        <div class="container">
          <div class="footer-top">
            
            <!-- Column 1: Brand & Socials -->
            <div class="footer-brand" style="display: flex; flex-direction: column; gap: 16px;">
              <a href="index.html" class="brand">
                <img src="assets/logo.webp" alt="Logo" class="site-logo" style="height: 48px; width: auto; flex-shrink: 0; object-fit: contain;" />
              </a>
              <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5; margin: 0;">
                Stackly is a unified digital wallet designed to give you complete control over your money, cards, and payouts in one secure platform.
              </p>
              <div>
                <h5 style="font-size: 0.9rem; margin-bottom: 10px; color: var(--text);">Follow Us On:</h5>
                <div class="social-row" style="display: flex; gap: 8px;">
                  <a href="404.html" aria-label="Facebook">${Icons.facebook}</a>
                  <a href="404.html" aria-label="Instagram">${Icons.instagram}</a>
                  <a href="404.html" aria-label="Twitter / X">${Icons.twitter}</a>
                  <a href="404.html" aria-label="LinkedIn">${Icons.linkedin}</a>
                  <a href="404.html" aria-label="YouTube">${Icons.youtube}</a>
                </div>
              </div>
            </div>
            
            <!-- Column 2: Quick Links -->
            <div class="footer-col" style="display: flex; flex-direction: column; gap: 6px;">
              <h5 style="font-size: 0.95rem; font-weight: 600; color: var(--text); margin-bottom: 4px;">Quick Links</h5>
              <a href="index.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">Home</a>
              <a href="about.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">About</a>
              <a href="features.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">Features</a>
              <a href="how-it-works.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">How It Works</a>
              <a href="faq.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">FAQ</a>
              <a href="contact.html" style="font-size: 0.88rem; color: var(--text-muted); text-decoration: none;">Contact</a>
            </div>

            <!-- Column 3: Contact Info -->
            <div class="footer-col" style="display: flex; flex-direction: column; gap: 14px;">
              <h5 style="font-size: 0.95rem; font-weight: 600; color: var(--text); margin-bottom: 2px;">Contact Info</h5>
              <a href="mailto:support@stackly.example.com" style="font-size: 0.85rem; color: var(--text-muted); text-decoration: none;">stackly.example.com</a>
              <div style="font-size: 0.85rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 8px;">
                <a href="tel:+919876543210" style="color: inherit; text-decoration: none;">+91 98765 43210</a>
              </div>
              <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.6; margin: 0;">
                <a href="https://maps.google.com/?q=MMR+Complex,+Chinna+Thirupathi,+Salem,+TN+636008,+India" target="_blank" style="color: inherit; text-decoration: none;">
                  MMR Complex, Chinna Thirupathi,<br/>
                  Near Chinna Muniyappan Kovil,<br/>
                  Salem, TN 636008, India
                </a>
              </p>
            </div>
            
            <!-- Column 4: Newsletter -->
            <div class="footer-col" style="display: flex; flex-direction: column; gap: 14px;">
              <h5 style="font-size: 0.95rem; font-weight: 600; color: var(--text); margin-bottom: 2px;">Subscribe Newsletter</h5>
              <p style="font-size: 0.85rem; color: var(--text-muted); margin: 0; line-height: 1.45;">
                Stay updated with exclusive cashback offers, product updates, and weekly financial tips.
              </p>
              <div style="display: flex; flex-direction: column; gap: 8px;">
                <input type="email" id="newsletter-email" placeholder="Enter Email Address" style="width: 100%; padding: 10px 14px; border-radius: var(--radius-sm); border: 1px solid var(--border); background: var(--surface); color: var(--text); font-size: 0.85rem; outline: none;" />
                <button class="btn btn-primary" onclick="const e = document.getElementById('newsletter-email').value; if(e) { alert('Thank you for subscribing! You will receive our latest updates soon.'); window.location.reload(); } else { alert('Please enter a valid email address.'); }" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 6px; font-size: 0.85rem; padding: 10px;">
                  <span>SUBSCRIBE NOW</span>
                  <span style="font-size: 1.1rem; line-height: 1;">&rsaquo;</span>
                </button>
              </div>
            </div>
            
          </div>
          
          <div class="footer-bottom">
            <div>Copyright &copy; 2026 Stackly. All Rights Reserved</div>
            <div style="display: flex; gap: 16px;">
              <a href="404.html" style="color: var(--text-muted); text-decoration: none;">Terms of Use</a>
              <span>•</span>
              <a href="404.html" style="color: var(--text-muted); text-decoration: none;">Security</a>
              <span>•</span>
              <a href="404.html" style="color: var(--text-muted); text-decoration: none;">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>`;
}

/* Requirement: every page gets a Go Back and a Back to Home button. */
function renderUtilityNav(targetId = "utility-nav-placeholder") {
  const el = document.getElementById(targetId);
  if (!el) return;
  el.innerHTML = `
    <div class="page-utility-nav">
      <button type="button" class="btn btn-muted btn-sm" id="go-back-btn">${Icons.arrowLeft} Go Back</button>
      <a href="index.html" class="btn btn-muted btn-sm">${Icons.home} Back to Home</a>
    </div>`;
  const backBtn = document.getElementById("go-back-btn");
  backBtn.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* Guard for dashboard.html — bounce to login if no session exists. */
function requireAuth() {
  if (!Auth.isAuthenticated()) {
    window.location.href = "login.html";
  }
}

/* Guard for public pages — bounce to dashboard if session exists. */
function redirectIfAuthenticated() {
  if (Auth.isAuthenticated()) {
    window.location.href = "dashboard.html";
  }
}

/* ---------------- Scroll Animations ---------------- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.05,
      rootMargin: "0px 0px -20px 0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initScrollAnimations);
} else {
  initScrollAnimations();
}

/* ---------------- Page loader (shows quickly on open) ---------------- */
function initPageLoader() {
  let loader = document.getElementById("page-loader");
  if (!loader) {
    loader = document.createElement("div");
    loader.id = "page-loader";
    loader.className = "page-loader";
    loader.setAttribute("aria-live", "polite");
    loader.setAttribute("aria-busy", "true");
    loader.innerHTML = `
      <img class="page-loader__logo" src="assets/logo.webp" alt="Stackly" />
      <svg class="page-loader__spinner" viewBox="0 0 48 48" aria-hidden="true">
        <circle class="page-loader__track" cx="24" cy="24" r="20" />
        <circle class="page-loader__progress" cx="24" cy="24" r="20" />
      </svg>
      <p class="page-loader__text">Loading</p>
    `;
    if (document.body) document.body.prepend(loader);
  }

  document.body.classList.add("is-loading");

  const hide = () => {
    loader.classList.add("is-done");
    loader.setAttribute("aria-busy", "false");
    document.body.classList.remove("is-loading");
    window.setTimeout(() => loader.remove(), 300);
  };

  // Keep loader visible for a very short duration (200ms instead of 3000ms)
  const remaining = Math.max(0, 200 - performance.now());
  window.setTimeout(hide, remaining);
}

initPageLoader();

