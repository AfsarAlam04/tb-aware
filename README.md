# TB AWARE — Interactive Medical Presentation

An editorial, single-page interactive medical presentation on **Tuberculosis (TB)** designed for university classroom delivery. Built with **React**, **Vite**, **Framer Motion**, and **Lucide Icons**, featuring a warm ivory, deep crimson, and charcoal aesthetic with a fixed right-side presentation index.

---

## Project Structure

```text
tb-aware/
├── index.html
├── package.json
├── vercel.json
├── IMAGE_REPLACEMENT_GUIDE.md
├── public/
│   └── image-assets/          # Drop replacement medical images here
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles/
    │   ├── tokens.css         # Color palette, editorial typography & spacing
    │   ├── global.css         # Right-side nav, mobile drawer, figure system
    │   └── sections.css       # Section-specific editorial layouts
    ├── data/
    │   ├── imageRegistry.js   # Central mapping for all 17 image placeholders
    │   └── presentationData.js
    ├── components/
    │   ├── MedicalFigure.jsx  # Real image loader + scientific SVG fallback
    │   ├── Reveal.jsx         # Reduced-motion-aware scroll reveals
    │   ├── RightNav.jsx       # Fixed right-side index + progress track
    │   ├── SectionHeader.jsx
    │   └── svg/               # Custom labeled anatomical & pathology SVGs
    └── sections/              # Sections 01–11
```

---

## Local Development

**Prerequisites:** Install [Node.js (LTS)](https://nodejs.org/) (v18+ or v20+).

```bash
cd tb-aware
npm install
npm run dev
```

To create a production build locally:

```bash
npm run build
npm run preview
```

---

## Classroom Presentation Tips

- **Right-Side Index:** Click any numbered section (`01`–`11`) to jump smoothly to that topic.
- **Keyboard / Clicker Navigation:** Use **`←` / `→`** or **`PageUp` / `PageDown`** to jump cleanly between presentation sections.
- **Clean Diagram Mode:** Press **`H`** (or click **Tags: On** at the top-right) to hide `[IMAGE: ...]` badges during live projection.
- **Customizing Presenter Details:** Update `[Presenter Name — Medical Student]` and `[University Classroom Seminar]` inside `src/sections/Part1IntroAndPhysiology.jsx`.

---

## Free Deployment to Vercel (`tb-aware.vercel.app`)

### Option A: GitHub + Vercel Dashboard (Recommended, No CLI Required)

1. Create a free repository on [GitHub](https://github.com/new) (e.g., `tb-aware`) and push this project folder.
2. Sign in to [Vercel](https://vercel.com/) with your GitHub account.
3. Click **Add New → Project**, select your `tb-aware` repository.
4. Vercel automatically detects **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
5. Set the **Project Name** to `tb-aware` so Vercel assigns **`tb-aware.vercel.app`** (if taken, use a clean variant like `tb-aware-med.vercel.app` or `tb-aware-presentation.vercel.app`).
6. Click **Deploy**. Every subsequent push to GitHub automatically rebuilds and updates your live site.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel --prod
```

When prompted for the project name, enter `tb-aware` to claim `tb-aware.vercel.app` (subject to availability).

### Verification Checklist After Deployment

- Confirm all 11 sections load and smooth-scroll cleanly on desktop and mobile.
- Confirm any custom images added to `public/image-assets/` load without 404s.
- Test the right-side navigation rail on desktop and the compact bottom drawer on mobile.
