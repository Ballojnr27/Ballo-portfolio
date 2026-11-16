# Abdulgafar Seun Bello — Portfolio

Personal portfolio for **Abdulgafar Seun Bello**, Backend Software Engineer & Computer Science Educator.
Built with **React (Vite) + Tailwind CSS v4 + Lucide React**.

## Features

- ⚡️ Vite + React 19, zero-config fast builds
- 🌗 Light mode by default with a smooth dark-mode toggle (persisted in `localStorage`, no flash on load)
- 🎨 Electric-blue accent system (`blue-600` light / `blue-500` dark)
- 📱 Mobile-first responsive layout with a hamburger menu + scrollspy navbar
- ✨ Fade-in scroll animations (IntersectionObserver, `prefers-reduced-motion` aware)
- 📄 CV download wired to `/BELLO_ABDULGAFAR_SEUN.pdf`
- ✉️ Working contact form via **Web3Forms** with success/error states

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

### Contact form setup

1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY`.

The form degrades gracefully (direct-email fallback message) when the key is missing.

### Replacing the CV

`public/BELLO_ABDULGAFAR_SEUN.pdf` is currently a **placeholder**. Replace it with the real
resume — the file name must stay the same (both navbar and hero download it as
`Abdulgafar_Bello_CV.pdf`).

## Deploying to Vercel

1. Push this folder to a Git repository.
2. Import the repo on [Vercel](https://vercel.com/new).
3. Vercel auto-detects Vite: build command `npm run build`, output directory `dist`.
4. Add the `VITE_WEB3FORMS_ACCESS_KEY` environment variable in project settings.

## Structure

```
src/
├── components/       # Navbar, Hero, About, Experience, Projects, Skills, Contact, Footer,
│                     # SectionHeading, Reveal (scroll animation)
├── context/          # ThemeContext (light/dark + localStorage)
├── data/             # portfolio.js — CV, profile, socials, nav links
├── App.jsx
├── index.css         # Tailwind v4 theme tokens + design system
└── main.jsx
```
