<div align="center">

<img src="./assets/images/profile.png" alt="Hammad Tariq" width="140" style="border-radius:50%;" />

# Hammad Tariq

### Flutter & Mobile App Developer — Used by Millions

[![Top-Rated Plus](https://img.shields.io/badge/Upwork-Top--Rated_Plus-14B8A6?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/hammadtariq)
[![100% JSS](https://img.shields.io/badge/Job_Success-100%25-22c55e?style=for-the-badge)](https://www.upwork.com/freelancers/hammadtariq)
[![7000+ Hours](https://img.shields.io/badge/Hours-7000%2B-0891b2?style=for-the-badge)](https://www.upwork.com/freelancers/hammadtariq)

Built apps for **Telenor**, **Zain KSA**, and **Zand Bank**.<br/>
A decade of cross-platform work that ships on time, scales under pressure, and keeps users coming back.

[**Live Site**](https://hammad-tariq.com) &nbsp;·&nbsp; [**GitHub**](https://github.com/hammad-tariq) &nbsp;·&nbsp; [**Stack Overflow**](https://stackoverflow.com/users/4578513/hammad-tariq)

</div>

---

<div align="center">

<!-- Drop a screenshot at docs/preview.png to render the live site here. -->
<img src="./docs/preview.png" alt="Portfolio preview" width="900" onerror="this.style.display='none'"/>

</div>

## Highlights

- **10+ years** building mobile and web apps end-to-end
- **30+ SaaS apps, 5+ AI apps** shipped to App Store and Google Play
- **Flutter, Dart, Next.js** with Firebase / Supabase backends
- Apps used by **millions** across Pakistan, KSA, UAE, and Kuwait
- Top-Rated Plus on Upwork — **top 3% globally**

## What's in this repo

This is the source for [hammad-tariq.com](https://hammad-tariq.com) — a single-page portfolio with sections for hero, stats, about, skills, experience, projects, testimonials, and a contact form. Content is loaded from static JSON files; no backend or database required.

### Features

| | |
|---|---|
| Stack | React 18 · TypeScript · Vite · Tailwind CSS |
| Animations | Framer Motion + reduced-motion respect |
| Forms | React Hook Form + Zod, sent via EmailJS |
| Hosting | Firebase Hosting (static) |
| Theme | Light / dark, persisted via `next-themes` |
| Haptics | Vibration API with user toggle, AA-compliant accent palette |
| SEO | Meta + Open Graph + JSON-LD (Person / WebSite / ProfessionalService) + sitemap |
| A11y | Skip-to-content, active-section spy, AA focus rings, ARIA labels |

## Project structure

```
Portfolio-Plus/
├── assets/
│   ├── data/                  Static content (see below)
│   │   ├── skills.json
│   │   ├── projects.json
│   │   ├── experience.json
│   │   └── testimonials.json
│   └── images/                Profile, project, and testimonial images
├── client/
│   ├── public/                Files served at site root (robots.txt, sitemap.xml, favicon)
│   ├── index.html             SEO head, JSON-LD, font preloads
│   └── src/
│       ├── components/        Navbar, Footer, ScrollProgress, BackToTop, HapticToggle, …
│       ├── hooks/             use-haptic, use-reduced-motion, use-toast, …
│       ├── pages/Home.tsx     The whole landing page
│       └── index.css          Theme tokens (light + dark), utilities
├── shared/                    Cross-cutting types and route schemas
└── script/
    ├── build.ts               Generic build
    └── build-firebase.ts      Builds + copies static assets/ → dist/public/
```

## Getting started

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
git clone https://github.com/hammad-tariq/Portfolio-Plus.git
cd Portfolio-Plus
npm install
```

### Run locally

```bash
npm run dev
```

Open <http://localhost:5000>.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build:firebase` | Build the client and copy `assets/` + `resume.pdf` into `dist/public/`. Use this for any static hosting. |
| `npm run deploy` | `build:firebase` then `firebase deploy --only hosting` |
| `npm run check` | TypeScript type check |

> **Note:** Use `npm run build:firebase` (not plain `npm run build`) when preparing a static deploy — only the firebase script copies the JSON data and images.

## Customising your own portfolio

Everything you'd normally change lives in two places.

**1. Content** — edit the JSON files in `assets/data/`:

```jsonc
// experience.json
{
  "id": 1,
  "company": "Your Company",
  "role": "Your Title",
  "duration": "Jan 2024 - Present",
  "location": "City, Country",
  "description": "What you actually did and shipped."
}
```

The same shape applies to `skills.json`, `projects.json`, and `testimonials.json` — check the existing entries as templates.

**2. Personal info** — `client/src/pages/Home.tsx` for hero copy, social links, and contact panel text. SEO metadata lives in `client/index.html`.

### Images

Drop images into `assets/images/` and reference them in JSON as `/assets/images/your-image.png`. The build pipeline copies the whole `assets/` folder into the deploy output.

### Contact form (EmailJS)

The contact form sends through [EmailJS](https://www.emailjs.com/). Configure your service / template / public-key in `client/src/lib/emailjs.config.ts`.

### Theme

Theme tokens are HSL CSS variables in `client/src/index.css` under `:root` (light) and `.dark`. They drive both Tailwind and direct CSS. Tweak `--primary`, `--accent`, and `--background` to rebrand.

## Deploy to Firebase Hosting

```bash
firebase login
npm run deploy
```

`firebase.json` is preconfigured with:
- SPA rewrite (`** → /index.html`)
- 1-year cache for images and JS/CSS

After deploy, submit `https://your-domain.com/sitemap.xml` to Google Search Console.

## Tech stack

- **Framework** — [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build** — [Vite](https://vitejs.dev/)
- **Styling** — [Tailwind CSS](https://tailwindcss.com/) + custom HSL theme tokens
- **UI primitives** — [Radix UI](https://www.radix-ui.com/) + [shadcn/ui](https://ui.shadcn.com/) patterns
- **Animation** — [Framer Motion](https://www.framer.com/motion/)
- **Data fetching** — [TanStack Query](https://tanstack.com/query)
- **Forms** — [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Email** — [EmailJS](https://www.emailjs.com/)
- **Routing** — [Wouter](https://github.com/molefrog/wouter)
- **Hosting** — [Firebase Hosting](https://firebase.google.com/docs/hosting)

## Accessibility & performance

- All interactive text passes **WCAG AA** contrast on both themes
- `prefers-reduced-motion` gates animations and haptics
- Skip-to-content link, ARIA landmarks on every section
- Active-section scroll-spy in navbar via `IntersectionObserver`
- LCP image marked `fetchPriority="high"` with explicit dimensions
- Lazy-loaded project thumbnails

## Credits

Designed and built by **Hammad Tariq**. If this template helps you ship your own portfolio, a link back is appreciated but not required.

## License

[MIT](./LICENSE)

---

<div align="center">

**Need an app built?** &nbsp;•&nbsp; [Free 30-min call](https://hammad-tariq.com/#contact)

</div>
