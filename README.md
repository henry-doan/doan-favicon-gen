# Doan Favicon Generator

Drop in **one image** and get **every favicon and app-icon size** you need — browser-tab
icons, iOS/iPad home-screen icons, Android Chrome, and PWA splash sizes — generated and
downloaded **entirely in your browser**. Nothing is ever uploaded; all resizing happens
client-side on an HTML canvas.

Includes **light and dark themes** (remembered across visits).

---

## What it does

- **Upload** an image by drag-and-drop or file picker (PNG, JPG, SVG, WebP; square works best).
- **Pick the sizes** you want from the standard set (16 → 512), each labelled with where it's
  used. Quick **All / None** toggles included.
- **Generate** crisp PNGs at every selected size, rendered on a `<canvas>`.
- **Preview** each result over a transparency checkerboard.
- **Download** icons individually, or **Download all** at once.

Default selection covers the everyday essentials: 16, 32, 48, 180, 192, and 512.

---

## How it works (the pipeline)

```
 image file
   │  URL.createObjectURL + <img>.onload
   ▼
 imgEl (decoded Image)
   │  generateFavicons()        src/lib/favicon.js
   ▼  draws onto a <canvas> at each size, then canvas.toDataURL("image/png")
 [{ size, dataUrl }, …]
   │
   ▼
 PreviewList                    src/components/PreviewList.jsx   shows + downloads
```

The actual image work is two tiny pure-ish helpers in `src/lib/favicon.js`
(`generateCanvas`, `generateFavicons`); everything else is UI. There is no server and no
external image service — `toDataURL` produces the PNG bytes right in the page.

---

## Getting started

Requires Node 18+ and [Yarn](https://yarnpkg.com/).

```bash
yarn install      # install dependencies
yarn dev          # dev server (Vite) at http://localhost:5173
yarn build        # production build into dist/
yarn preview      # serve the production build locally
```

A **fully front-end** app — `yarn build` emits a static `dist/` you can host on any static
host (Netlify, Vercel, GitHub Pages, S3, …).

---

## Project structure — where things are

```
doan-favicon-gen/
├── index.html                 # Vite entry; loads fonts + /src/main.jsx
├── package.json               # deps + yarn scripts
├── vite.config.js             # Vite + React plugin
├── tailwind.config.js         # Tailwind (class dark mode + theme-variable colors)
├── postcss.config.js          # Tailwind/autoprefixer pipeline
└── src/
    ├── main.jsx               # React root render
    ├── App.jsx                # state (image, sizes, previews) + composition
    ├── index.css              # Tailwind layers, theme tokens, component & checker classes
    │
    ├── lib/
    │   ├── sizes.js           # SIZES, SIZE_LABELS, DEFAULT_SIZES
    │   └── favicon.js         # generateCanvas / generateFavicons (canvas resize)
    │
    ├── hooks/
    │   └── useTheme.js         # light/dark state, persisted to localStorage
    │
    └── components/
        ├── Header.jsx          # brand, "Download all", theme toggle
        ├── ThemeToggle.jsx     # sun/moon button
        ├── DropZone.jsx        # drag-and-drop / file picker
        ├── SizeSelector.jsx    # size checkboxes + All/None
        └── PreviewList.jsx     # generated icons over a checkerboard + download
```

---

## Theming

Colors are CSS custom properties in `src/index.css` — one set under `:root` (light), one
under `.dark` (dark). `tailwind.config.js` maps them to semantic Tailwind colors (`bg`,
`panel`, `ink`, `accent`, `ok`, `info`, …), so classes like `bg-panel` and `text-dim` follow
the active theme automatically. `useTheme` toggles the `.dark` class on `<html>` and remembers
the choice. Retheme by editing the variables — no component changes needed.

---

## Notes & ideas

- Code style: every function is a `const` arrow function with explicit semicolons.
- Built with **Vite + React 18 + Tailwind CSS**, managed with **Yarn**.
- "Download all" currently triggers one download per icon. A nice future enhancement is to
  bundle them into a single `.zip` (e.g. with `jszip`) and emit a ready-made
  `favicon.ico` + `<link>` snippet.
