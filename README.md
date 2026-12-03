<div align="center">

<img src="client/public/logo-light.svg#gh-light-mode-only" alt="Crestbridge Technologies" width="420" />
<img src="client/public/logo-dark.svg#gh-dark-mode-only" alt="Crestbridge Technologies" width="420" />

# Crestbridge Technologies - Website

**Source code for the Crestbridge Technologies company website.**

[![Live site](https://img.shields.io/badge/Live%20site-crestbridgetechnologies.netlify.app-12708A?style=flat-square)](https://crestbridgetechnologies.netlify.app/)
[![Built with](https://img.shields.io/badge/Built%20with-React%20%2B%20Vite-0B2A4A?style=flat-square)](https://vite.dev/)
[![Deployed on](https://img.shields.io/badge/Deployed%20on-Netlify-35BDD3?style=flat-square)](https://www.netlify.com/)

</div>

## About the site

This repository contains the single-page marketing site for **Crestbridge Technologies**, a software company based in Owerri, Imo State, Nigeria. The site introduces the company, its services, featured work, process, owner and contact details.

It is a static React application with no backend. All content lives in the source files, so updates are made by editing the components and redeploying.

**Live site:** [crestbridgetechnologies.netlify.app](https://crestbridgetechnologies.netlify.app/)

## Tech stack

- **React 19** - UI components
- **Vite 7** - development server and production build
- **Plain CSS** - all styling lives in `client/src/styles.css`
- **Netlify** - static hosting and deployment

No routing, state management or component libraries are used. The site is intentionally small and dependency-light.

## Getting started

Requirements: Node.js 20+ and npm.

```bash
cd client
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). To produce a production build:

```bash
npm run build     # outputs to client/dist
npm run preview   # serves the production build locally
```

## Project structure

```text
.
├── client/
│   ├── index.html          # Document head, meta tags, theme bootstrap, JSON-LD
│   ├── public/             # Static assets served at the site root
│   │   ├── favicon.svg
│   │   ├── favicon-white.svg
│   │   ├── logo-light.svg
│   │   ├── logo-dark.svg
│   │   ├── robots.txt
│   │   └── sitemap.xml
│   ├── src/
│   │   ├── main.jsx        # React entry point
│   │   ├── App.jsx         # Page sections and all site content
│   │   └── styles.css      # Layout, theming and responsive styles
│   ├── package.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Editing content

Most copy is defined in arrays near the top of `client/src/App.jsx`:

| Array | Controls |
| --- | --- |
| `services` | The "What we do" cards |
| `proofPoints` | The key-facts strip under the hero |
| `projects` | The "Featured work" cards |
| `processSteps` | The "How we work" steps |
| `faqs` | The FAQ accordion |

Section headings and paragraphs live inline in the JSX below those arrays. Visual styling is in `client/src/styles.css`, and page metadata (title, description, social tags, JSON-LD) is in `client/index.html`.

## Theming

The site supports light and dark modes:

- It follows the visitor's system preference by default.
- The header toggle saves the choice in `localStorage` under `crestbridge-theme`.
- An inline script in `client/index.html` applies the theme before React loads to avoid a flash of the wrong theme.
- The favicon and `theme-color` meta tag swap with the theme.

## Deployment

Netlify is configured through the Netlify UI (there is no `netlify.toml`):

- **Base directory:** `client`
- **Build command:** `npm run build`
- **Publish directory:** `dist`

Any push to `main` triggers a new deploy. The same build can be hosted on any static host by running `npm run build` and serving `client/dist`.

## Branding

The logo is available in two variations in `client/public/`:

- `logo-light.svg` for light backgrounds
- `logo-dark.svg` for dark backgrounds

| Colour | Hex code |
| --- | --- |
| Deep Navy | `#0B2A4A` |
| Deep Teal | `#12708A` |
| Ocean Teal | `#1CA0BA` |
| Bright Cyan | `#35BDD3` |
| Light Aqua | `#7EE0E6` |

The organisation profile README is maintained separately in the [`crestbridgetechnologies/.github`](https://github.com/crestbridgetechnologies/.github) repository.

## Links

- [Live website](https://crestbridgetechnologies.netlify.app/)
- [Crestbridge Technologies on GitHub](https://github.com/crestbridgetechnologies)
- [Owner portfolio](https://gerald-mathew.me)
- **Contact:** [crestbridgetechnologies@gmail.com](mailto:crestbridgetechnologies@gmail.com)

---

*Connecting Ideas to Innovation.*
