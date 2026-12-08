# Fruit Store

A single-page, responsive landing page for a fresh-fruit shop, built with React, Vite, Tailwind CSS and framer-motion. It's front-end only: there's no backend, API or environment config.

## Features

- Responsive navbar with a mobile menu
- Light/dark theme switch. The choice is saved in `localStorage`, and the default follows the visitor's system setting.
- Animated hero section, product cards and promo banners. The banners animate as they scroll into view.
- Footer with social links

## Getting started

Requires Node 18 or later.

```bash
npm install
npm run dev       # start the dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
npm run lint      # run ESLint
```

## Project structure

```
index.html                 entry HTML (also applies the saved theme before React loads)
src/main.jsx               React root
src/App.jsx                page layout: NavBar → Hero → Menus → Banners → Footer
src/index.css              Tailwind layers, global body colors, .primary-btn
src/hooks/useTheme.js      light/dark theme state
src/utility/animation.jsx  framer-motion fade variants
src/components/            one folder per component
tailwind.config.js         brand colors, fonts, container, darkMode: "class"
```

## Theming

The brand colors are defined in `tailwind.config.js`:

| Token | Value | Used for |
|---|---|---|
| `primary` | `#de2c4d` | buttons, logo |
| `primary-light` | `#f0647d` | primary-colored text in dark mode |
| `secondary` | `#fb923c` | accents, prices |

Dark mode uses Tailwind's `dark:` variants, with the warm `stone` grays for backgrounds and text.
