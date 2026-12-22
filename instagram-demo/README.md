# SnapLoop — Educational Login Demo Website

A clean, modern, responsive **Instagram-inspired login interface** built with pure **HTML5, CSS3, and Vanilla JavaScript** for educational frontend demonstration purposes.

> **Important Disclaimer:** This project uses **original demo branding (`SnapLoop DEMO`)** and is **not** Instagram, nor is it affiliated with Meta Platforms, Inc. It has **no backend**, **no database**, **no authentication API**, and **never collects, stores, or transmits passwords or real credentials**.

---

## Features

- **Clean, Modern, Responsive UI**: Minimal white background, centered login card, Instagram-inspired accent gradient, subtle borders/shadows, and zero horizontal scrolling across mobile, tablet, and desktop.
- **Zero External Dependencies**: Uses inline SVG icons and a native system font stack so it loads instantly and makes zero third-party tracking/CDN requests.
- **Complete Demo Login Elements**:
  - Original **SnapLoop** heading with `DEMO` badge
  - Persistent top educational disclaimer banner & inline privacy notice
  - Demo username input with leading icon and format hint
  - Demo password input with Show/Hide visibility toggle (`aria-pressed` accessible)
  - Quick-fill button (`Fill sample demo values`) for safe testing
  - Loading animation and duplicate-submission cooldown guard
  - `OR` divider and standalone generic WhatsApp notification trigger
  - Demo-only **Forgot password?** and **Sign up (demo)** modals
  - Educational footer with informational modal dialogs
- **Client-Side Form Validation**:
  - Empty-field validation
  - Username format validation (3–30 chars, alphanumeric + `.` + `_`, no spaces, no leading/trailing/repeated dots)
  - Password length validation (minimum 6 chars)
  - Live feedback on input/blur and accessible `aria-live` error messages
- **Safe WhatsApp Click-to-Chat Integration**:
  - Destination configured to `+91 81480 73108` (`918148073108`)
  - Sends **only** a generic demo-event message (never usernames, passwords, or form inputs)
  - Clearly notes that **WhatsApp requires the user to press Send manually**
  - Includes a fallback clickable link if a browser popup blocker intercepts the new tab

---

## Project Structure

```text
instagram-demo/
│
├── index.html   # Semantic HTML5 markup, inline SVGs, disclaimer, and modal
├── style.css    # Mobile-first CSS3 theme, responsive layout, animations
├── script.js    # Validation, password toggle, duplicate-click guard, WhatsApp flow
└── README.md    # Setup, security notes, and static hosting guides
```

---

## Security & Privacy Guarantees

- No real Instagram authentication or impersonation
- No backend server, API calls, or hidden form submissions
- No `localStorage`, `sessionStorage`, or cookie storage for credentials
- Password and username fields are cleared from the DOM immediately on submit
- Zero user-entered data is included in the generated `https://wa.me/...` URL
- `<meta name="robots" content="noindex, nofollow" />` included to discourage search indexing of demo login pages

### WhatsApp Payload Format

```text
EDUCATIONAL LOGIN DEMO NOTIFICATION

A visitor submitted the demonstration form.

Event: Demo login submission
Status: Demo submission
Date: [local date and time]
```

Base URL used:

```text
https://wa.me/918148073108?text=<encoded generic demo message>
```

---

## Local Setup & Running

No build tools or package managers are required.

1. Download or clone the repository containing the `instagram-demo/` folder.
2. Open `instagram-demo/index.html` directly in any modern browser (Chrome, Edge, Firefox, Safari).
3. *(Optional)* Serve locally with any static server, for example:
   ```bash
   # Using Python 3
   cd instagram-demo
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

### Customizing the WhatsApp Number

Update `WHATSAPP_NUMBER` at the top of `script.js` using digits only (country code + phone number, no `+` or spaces):

```js
const WHATSAPP_NUMBER = "918148073108";
```

---

## Deployment Instructions

### 1. GitHub Pages

1. Create a new GitHub repository (e.g., `snaploop-login-demo`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the root of the repository (or keep them inside `instagram-demo/` and move them to root for a clean URL).
3. Go to **Repository Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Your live demo will be available at `https://<your-username>.github.io/<repo-name>/` within 1–2 minutes.

### 2. Netlify

**Option A — Drag & Drop (fastest):**
1. Sign in to [Netlify](https://app.netlify.com/).
2. Open **Sites** and drag the `instagram-demo` folder onto the deploy drop zone.
3. Netlify publishes the static site immediately with HTTPS.

**Option B — Git Integration:**
1. Push the project to GitHub, GitLab, or Bitbucket.
2. In Netlify, click **Add new site → Import an existing project**.
3. Select your repository.
4. Set **Base directory** to `instagram-demo` (leave blank if files are at repo root).
5. Leave **Build command** blank and set **Publish directory** to `.` (or `instagram-demo`).
6. Click **Deploy site**.

### 3. Vercel (Static Hosting)

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your repository.
4. Set **Framework Preset** to **Other**.
5. Set **Root Directory** to `instagram-demo` (if inside a subfolder).
6. Leave **Build Command** empty and **Output Directory** empty (default).
7. Click **Deploy**.

---

## Manual Testing Checklist

- [ ] **Desktop layout**: Card centered cleanly with balanced spacing and crisp typography.
- [ ] **Tablet layout**: Card width and padding adjust smoothly with no overflow.
- [ ] **Mobile layout (~375px)**: Full-width card with padding, large touch targets, and no horizontal scrolling.
- [ ] **Empty-field validation**: Submitting blank fields displays clear inline errors and focuses the first invalid input.
- [ ] **Username validation**: Rejects spaces, `< 3` chars, invalid symbols, or leading/trailing/repeated dots.
- [ ] **Password visibility toggle**: Switches between `password` and `text` types and updates `Show`/`Hide` and `aria-pressed`.
- [ ] **Sample helper button**: Populates `demo_visitor_01` and a fictional password, clearing prior errors.
- [ ] **Login submission**: Immediately clears both fields, animates spinner, opens `https://wa.me/918148073108?text=...` without credentials, and shows success banner with fallback link.
- [ ] **Repeated clicks**: Button disables during cooldown so duplicate WhatsApp tabs cannot be triggered rapidly.
- [ ] **Modals & keyboard navigation**: `Forgot password?`, `Sign up (demo)`, and footer links open accessible modals that close with `Escape`, close button, or backdrop click.
- [ ] **Browser storage check**: `localStorage`, `sessionStorage`, and `document.cookie` remain empty.

---

## License

Provided for educational and portfolio demonstration purposes.
