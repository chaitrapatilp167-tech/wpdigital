# Ledgr — Digital Wallet Platform (Front End)

A full, click-through front-end for a digital wallet product: landing page,
login, sign-up, post-login dashboard, contact page, and a 404 page. Plain
HTML/CSS/JS — no build step, no dependencies to install.

## Run it

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

Opening files directly (`file://`) also works for every page except the
Contact page's map embed, which some browsers block over `file://` — serve
it locally if you want to see the map.

## Pages

| Page | File |
|---|---|
| Home / landing | `index.html` |
| Log in | `login.html` |
| Sign up | `signup.html` |
| Dashboard (post-login) | `dashboard.html` |
| Contact us | `contact.html` |
| 404 | `404.html` |

## Try the flow

- **Sign up** with a name, email, 10-digit phone number, and a password that
  meets all five rules shown live under the password field.
- You're logged in immediately after sign-up and dropped on the **Dashboard**.
- Or use the seeded demo login on the Log In page:
  `demo@ledgr.com` / `Demo@1234`
- **Log Out** (top nav or sidebar) always returns you to the **Login page**.
- Visit any missing URL, e.g. `/nothing.html`, to see the 404 page — or open
  `404.html` directly.

## How the requirements map to the code

1. **Logout → Login page** — `Auth.logout()` + redirect in `js/main.js`
   (`renderNav`) and in `dashboard.html`'s sidebar/settings logout buttons.
2. **All Login/Sign-Up fields mandatory** — every field has `required` plus a
   matching entry in `attachFormValidation(...)` in `login.html` /
   `signup.html`; nothing submits with a blank field.
3. **Go Back + Back to Home on every page** — `renderUtilityNav()` in
   `js/main.js`, included on `login.html`, `signup.html`, `contact.html`,
   `dashboard.html`, and hard-coded on `404.html`.
4. **Validation messages** — centralized in `js/validate.js` (`Validators`
   object), e.g. `"Please enter your name."`, shown under each field.
5. **Name = letters only** — `restrictToAlpha()` blocks typing digits/symbols
   live, `Validators.name()` double-checks on submit.
6. **Phone = numeric, max 10 digits** — `restrictToDigits(input, 10)` plus
   `Validators.phone()`.
7. **Email format validation** — `Validators.email()` rejects malformed
   addresses like `john@.com` with `"Please enter a valid email address."`.
8. **Password rules** (8+ chars, upper, lower, digit, special) —
   `Validators.passwordRules()` + a live checklist/strength meter on
   `signup.html`.
9. **Images** — the project intentionally uses **no raster images**: the
   wallet-card visual, icons, and all illustrations are inline SVG/CSS, so
   there's nothing to optimize or convert to WebP. If you add photography
   later, export it as `.webp` and keep each file under 100 KB.
10. **Social icons** — Facebook, Instagram, Twitter/X, LinkedIn, YouTube — in
    the footer (`renderFooter()`) and on the Contact page.
11. **Contact Us structure** — `contact.html` follows the required layout:
    Contact Information (phone, email, address) → Contact Form (name, email,
    subject, message, submit) → Social Links + Map.

## File structure

```
wallet-platform/
├── index.html          Landing page
├── login.html           Log in
├── signup.html          Sign up
├── dashboard.html        Post-login dashboard
├── contact.html          Contact us
├── 404.html               Not found page
├── css/style.css          Design system + all component styles
├── js/main.js             Nav/footer chrome, icons, mock auth (localStorage)
└── js/validate.js         Shared validation engine used by every form
```

## Notes for wiring a real backend

`Auth` in `js/main.js` is a localStorage mock so the whole flow works without
a server. Replace `Auth.login`, `Auth.saveUser`, and `Auth.findUser` with real
API calls (e.g. `fetch('/api/login', ...)`) and keep the same function
signatures — the forms, validation, and redirects don't need to change.
