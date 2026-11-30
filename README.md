# Abdulgafar Seun Bello — Portfolio

Personal portfolio for **Abdulgafar Seun Bello**, Backend Software Engineer & Computer Science Educator.
Built with **React (Vite) + Tailwind CSS v4 + Lucide React**.

## Features

- ⚡️ Vite + React 19 with fast HMR and production builds
- 🌗 Dark mode by default with a smooth light-mode toggle (persisted in `localStorage`, no flash on load)
- 🎨 Electric-blue accent system (`blue-600` light / `blue-500` dark)
- 📱 Mobile-first responsive layout with a hamburger menu + scrollspy navbar
- ✨ Fade-in scroll animations (IntersectionObserver, `prefers-reduced-motion` aware)
- 📄 CV download wired to `/BELLO_ABDULGAFAR_SEUN.pdf`
- ✉️ Working contact form via **Web3Forms** with success/error states and a request timeout
- ♿ Skip link, keyboard-friendly mobile menu (`Escape` / outside click), `aria-current` nav state, and reduced-motion support
- 🔍 SEO metadata, Open Graph/Twitter tags, JSON-LD structured data, `robots.txt`, and `sitemap.xml`

## Requirements

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 8)
- npm

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run lint         # run Oxlint
npm run format       # format with Prettier
npm run format:check # verify formatting without writing
npm run check        # lint + format check + production build
```

GitHub Actions runs `npm run check` on every push to `main` and on pull requests.

### Contact form setup

1. Get a free access key at [web3forms.com](https://web3forms.com).
2. Copy `.env.example` to `.env` and set `VITE_WEB3FORMS_ACCESS_KEY`.

The form shows a direct-email fallback message when the key is missing.
The hidden `botcheck` field is passed to Web3Forms so automated submissions can be filtered.

### Replacing the CV

`public/BELLO_ABDULGAFAR_SEUN.pdf` is currently a **placeholder**. Replace it with the real
resume — the file name must stay the same (both navbar and hero download it as
`Abdulgafar_Bello_CV.pdf`).

## Deploying to Vercel

1. Push this folder to a Git repository.
2. Import the repo on [Vercel](https://vercel.com/new).
3. Vercel auto-detects Vite: build command `npm run build`, output directory `dist`.
4. Add the `VITE_WEB3FORMS_ACCESS_KEY` environment variable in project settings.

The public URLs in the project currently target `https://abdulgafarbello.vercel.app/`.
If the production domain changes, update:

- `index.html` — canonical, Open Graph/Twitter, and JSON-LD URLs
- `public/robots.txt` — sitemap URL
- `public/sitemap.xml` — `<loc>` entry
- `package.json` — `homepage` field
- `public/og-image.png` — the URL printed on the social preview card

## Structure

```
.github/workflows/    # CI: install, lint, format check, build
.oxlintrc.json        # Oxlint rules
.prettierrc.json      # Prettier rules
public/               # favicon, CV, og-image.png, robots.txt, sitemap.xml
src/
├── components/       # Navbar, Hero, About, Experience, Projects, Skills, Contact, Footer,
│                     # SectionHeading, Reveal (scroll animation), BrandIcons
├── context/          # ThemeContext (dark/light + localStorage + theme-color meta)
├── data/             # portfolio.js — CV, profile, socials, nav links
├── hooks/            # useTheme
├── App.jsx
├── index.css         # Tailwind v4 theme tokens + design system
└── main.jsx
jsconfig.json         # editor/type support for the JSX source
```

## Notes

- The theme is **dark by default**; only a saved `light` preference switches it.
- Section anchors rely on `scroll-padding-top` in `src/index.css`. Do not add per-section
  scroll margins unless you also remove that padding, otherwise the offsets stack.
- Social previews use `public/og-image.png` (1200×630). Regenerate it if the name, role,
  or domain changes, and keep the `og:image`/`twitter:image` URLs in `index.html` absolute.
