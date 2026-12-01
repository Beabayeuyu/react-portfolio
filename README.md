# M. Bayu Adi Putra — Portfolio

Personal portfolio built with **React 18 + Vite 5**. Bilingual (Indonesian / English), dark theme, no UI framework.

## Requirements

- Node.js **18+**
- npm

## Scripts

| Command | Description |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server (http://localhost:5173) |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```
├─ index.html              # HTML shell, meta/OG tags, noscript fallback
├─ vite.config.js          # base: './' (works on Vercel and GitHub Pages)
├─ public/
│  ├─ cv/                  # CV PDF served as /cv/...
│  └─ img/photo.jpg        # portrait used in Hero + About
└─ src/
   ├─ main.jsx             # React entry point
   ├─ App.jsx              # Page layout / section order
   ├─ content.js           # All UI copy for both languages (i18n dictionary)
   ├─ LanguageContext.jsx  # Language state, persistence, <html lang>, meta tags
   ├─ site.js              # Email, phone, GitHub handle, CV/photo URLs
   ├─ motion.js            # prefers-reduced-motion / fine-pointer helpers
   ├─ styles.css           # Single stylesheet (tokens, layout, components)
   ├─ hooks/               # useReveal, useScrollSpy, useTilt
   └─ components/          # Nav, Hero, About, Skills, Experience, ...
```

## Editing content

Everything user-visible lives in two files:

- **`src/content.js`** — every string in both `id` and `en`. Keys must exist in **both** languages; in development a missing key logs `[i18n] Missing translation "..."` to the console instead of silently rendering the key.
- **`src/site.js`** — email, phone numbers, WhatsApp link, GitHub handle, CV/photo paths.

Section data that is language-neutral (company names, project tags) lives next to its component:
`Experience.jsx` (`JOBS`), `Projects.jsx` (`PROJECTS`), `Skills.jsx` (`CATEGORIES`).

## Changing the GitHub link

Edit `GITHUB_HANDLE` in `src/site.js`. The link and the visible `github.com/<handle>` text are both derived from it.

## Deployment

### Vercel

1. Import the repository.
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

`node_modules/` and `dist/` are ignored by git — Vercel builds from source.

### GitHub Pages

1. `npm run build`
2. Publish the `dist/` folder, or use an action that uploads `dist` as the Pages artifact.

`vite.config.js` uses `base: './'`, so the build works under a sub-path such as
`https://<user>.github.io/react-portfolio/`.

> If you deploy to a custom domain, update the `canonical`, `og:url` and
> `og:image` URLs in `index.html` (they are hard-coded to the GitHub Pages URL).

## Accessibility & performance notes

- Skip link, visible focus rings, `aria-current` on the active nav item.
- Mobile menu traps focus, closes on `Escape`, and restores focus to the toggle.
- Sections use `aria-labelledby`; decorative icons/numbers are `aria-hidden`.
- `prefers-reduced-motion` disables the particle animation, cursor glow, tilt and typing effect.
- The canvas particle field pauses when the tab is hidden and quantises its line colours to avoid per-frame allocations.
