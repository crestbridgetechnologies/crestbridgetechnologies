<div align="center">

<img src="client/public/logo-light.svg#gh-light-mode-only" alt="Crestbridge Technologies" width="420" />
<img src="client/public/logo-dark.svg#gh-dark-mode-only" alt="Crestbridge Technologies" width="420" />

# Crestbridge Technologies - Website

**Source code for the Crestbridge Technologies company website.**

[![Live site](https://img.shields.io/badge/Live%20site-crestbridgetechnologies.netlify.app-12708A?style=flat-square)](https://crestbridgetechnologies.netlify.app/)
[![Built with](https://img.shields.io/badge/Built%20with-React%20%2B%20Vite-0B2A4A?style=flat-square)](https://vite.dev/)
[![Deployed on](https://img.shields.io/badge/Deployed%20on-Netlify-35BDD3?style=flat-square)](https://www.netlify.com/)
[![CI](https://github.com/crestbridgetechnologies/crestbridgetechnologies/actions/workflows/ci.yml/badge.svg)](https://github.com/crestbridgetechnologies/crestbridgetechnologies/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-35BDD3?style=flat-square)](LICENSE)

</div>

## About the site

This repository contains the single-page marketing site for **Crestbridge Technologies**, a software company based in Owerri, Imo State, Nigeria. The site introduces the company, its services, featured work, process, owner and contact details.

It is a static React application with no backend. All content lives in the source files, so updates are made by editing the components and redeploying.

**Live site:** [crestbridgetechnologies.netlify.app](https://crestbridgetechnologies.netlify.app/)

## Tech stack

- **React 19** - UI components
- **Vite 7** - development server and production build
- **Plain CSS** - all styling lives in `client/src/styles.css`
- **React DOM server** - build-time prerendering, no extra runtime dependencies
- **Netlify** - static hosting, Netlify Forms and deployment
- **ESLint + Prettier** - linting and formatting
- **GitHub Actions** - CI checks and dependency updates

No client-side routing, state management or component libraries are used. The site is intentionally small and dependency-light. The production build prerenders the page to static HTML and hydrates it in the browser, so the content is available without JavaScript.

## Getting started

Requirements: Node.js 26 (or 24 LTS) and npm. The version is pinned in `.nvmrc`; run `nvm use` if you use nvm.

```bash
cd client
npm install
npm run dev
```

Vite prints a local URL at `http://localhost:5500`. Changes hot-reload in the browser. To produce a production build:

```bash
npm run build     # prerenders the page and outputs to client/dist
npm run preview   # serves the production build locally
```

`npm run build` runs three steps: the client build, an SSR build of `src/entry-server.jsx`, and `scripts/prerender.js`, which injects the rendered markup into `dist/index.html`. `npm run build:client` skips prerendering if you only need the client bundle.

### Scripts

Run these from `client/`:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 5500 with hot reload |
| `npm run build` | Build, prerender and output to `client/dist` |
| `npm run build:client` | Build the client bundle only, without prerendering |
| `npm run prerender` | Rebuild the SSR bundle and re-run the prerender step |
| `npm run preview` | Serve the build with `vite preview` |
| `npm run serve` | Serve the build with local Netlify header/redirect emulation on port 5501 |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and apply safe fixes |
| `npm run format` | Format the project with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run check:dist` | Validate the production build |
| `npm run check` | Lint, check formatting, build and validate |
| `npm run audit:runtime` | Audit production dependencies |

### Quality and standards

The repository is set up to make the safe path the default:

- **Linting and formatting.** ESLint 10 (flat config) and Prettier 3 cover `src/`, `scripts/`, `vite.config.js` and the config files. CI fails on lint errors or formatting drift.
- **Build validation.** `scripts/check-dist.mjs` is a dependency-free check that fails the build if prerendered markup, required static files, security headers, redirects or manifest icons are missing, or if inline scripts/styles, source maps or environment files leak into `dist`.
- **Continuous integration.** [`.github/workflows/ci.yml`](.github/workflows/ci.yml) runs lint, format check, build, build validation and a production dependency audit on every push and pull request.
- **Dependency updates.** Dependabot watches npm (`/client`) and GitHub Actions (`/`) weekly.
- **Repository conventions.** `.editorconfig` and `.gitattributes` keep indentation and line endings consistent across editors and platforms.

Run the full local gate before opening a pull request:

```bash
cd client
npm run check
```

## Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report and feature request forms
│   ├── workflows/ci.yml        # Lint, format, build, validate and audit
│   ├── CODEOWNERS
│   ├── dependabot.yml
│   └── pull_request_template.md
├── client/
│   ├── .env                    # VITE_SITE_URL (one-line domain switch)
│   ├── .prettierrc.json        # Formatting rules
│   ├── eslint.config.js        # Flat ESLint config
│   ├── index.html              # Document head, meta tags, JSON-LD and theme bootstrap
│   ├── package.json
│   ├── vite.config.js
│   ├── public/                 # Static assets served at the site root
│   │   ├── __forms.html        # Static skeleton so Netlify detects the contact form
│   │   ├── _headers            # CSP, HSTS, cache and security headers
│   │   ├── _redirects          # Legacy section URLs and the /thanks rewrite
│   │   ├── 404.html            # Branded not-found page
│   │   ├── thanks.html         # Branded confirmation page for no-JS submissions
│   │   ├── status.css          # Shared styles for the 404 and thanks pages
│   │   ├── theme-init.js       # Applies the saved/system theme before first paint
│   │   ├── apple-touch-icon.png
│   │   ├── favicon.ico         # Legacy browser fallback
│   │   ├── favicon.svg         # Theme-swapping SVG favicon
│   │   ├── favicon-white.svg
│   │   ├── icon-192.png
│   │   ├── icon-512.png
│   │   ├── logo-light.svg
│   │   ├── logo-dark.svg
│   │   ├── og-image.png        # 1200x630 social share image
│   │   └── site.webmanifest
│   ├── scripts/
│   │   ├── check-dist.mjs             # Validates the production build
│   │   ├── generate-brand-assets.ps1  # Regenerates the OG share image
│   │   ├── prerender.js               # Injects server-rendered HTML into dist
│   │   └── serve.mjs                  # Local preview that applies _headers/_redirects
│   └── src/
│       ├── main.jsx            # Hydrates the prerendered page (or renders in dev)
│       ├── entry-server.jsx    # Build-time renderToString entry
│       ├── App.jsx             # Page sections and all site content
│       ├── ContactForm.jsx     # Netlify Forms AJAX form
│       ├── SocialProof.jsx     # Hidden until real testimonials/metrics are added
│       ├── siteConfig.js       # Phone, WhatsApp, email and social links
│       └── styles.css          # Layout, theming and responsive styles
├── .editorconfig
├── .gitattributes
├── .gitignore
├── .nvmrc
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
├── netlify.toml                # Committed build and deploy configuration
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
| `testimonials` | Real client quotes; the block stays hidden while empty |
| `metrics` | Real proof numbers; the block stays hidden while empty |

Section headings and paragraphs live inline in the JSX below those arrays. Visual styling is in `client/src/styles.css`, and page metadata (title, description, social tags, JSON-LD) is in `client/index.html`.

To use a real project screenshot instead of a drawn mock-up, add an `image` object to a project:

```js
image: { src: '/work/result-portal.webp', alt: 'Result portal dashboard', width: 1200, height: 750 }
```

Place the image in `client/public/work/`. The card renders it with `loading="lazy"`, explicit `width`/`height` and the supplied `alt` text.

### Contact details

Phone, WhatsApp, email and profile links live in `client/src/siteConfig.js`. The phone number is defined once as `PHONE_NUMBER`; the `tel:` and `wa.me` links are derived from it.

## Theming

The site supports light and dark modes:

- It follows the visitor's system preference by default.
- The header toggle saves the choice in `localStorage` under `crestbridge-theme`.
- An external `client/public/theme-init.js` loads synchronously in the head and applies the theme before the page paints, avoiding a flash of the wrong theme.
- The favicon and `theme-color` meta tag swap with the theme.

## Deployment

Deployment is reproducible from the committed [`netlify.toml`](netlify.toml):

- **Base directory:** `client`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** 26 (`.nvmrc`; CI/Netlify use Node 26)

Netlify reads these values on every deploy, so a fresh clone and a connected site build the same way without relying on dashboard-only settings. Any push to `main` triggers a new deploy, and the same build can be hosted on any static host by running `npm run build` and serving `client/dist`.

### Site URL and custom domain

`client/.env.example` documents `VITE_SITE_URL`, the single value used by the canonical tag, `og:url`, JSON-LD `url`/`logo`/`image`, `robots.txt` and `sitemap.xml`. For a local override, copy it to `client/.env` (gitignored). To move to a custom domain, change that value in the deployment environment (or the local `.env`) and redeploy.

### Netlify Forms

The contact form works two ways:

- **JavaScript enabled:** `client/src/ContactForm.jsx` submits `application/x-www-form-urlencoded` data to `/` with `fetch`, then shows an inline success or error message. The button is disabled while the request is in flight, and the request is aborted after 20 seconds so the form cannot hang.
- **JavaScript disabled:** the form posts natively to `/thanks`, which `_redirects` serves as the branded `client/public/thanks.html` confirmation page.

Form detection is handled by `client/public/__forms.html`, a static skeleton containing every field name, including the hidden `form-name` and the `bot-field` honeypot. Netlify strips the `data-netlify` attribute from deployed HTML, so that attribute lives only on the static skeleton, not on the hydrated React form. This keeps the prerendered markup and the client render identical.

Owner steps in the Netlify UI:

1. Enable form detection for the site **before** the next deploy.
2. Deploy, then confirm `contact` appears under **Forms**.
3. Add an email notification and choose a recipient who is a member of the Netlify team.
4. Submit a test enquiry and confirm it appears under the form's submissions.

### Redirects, headers and 404s

- `client/public/_redirects` sends `/contact`, `/services`, `/work`, `/about`, `/faq` and `/process` to the matching in-page anchors with a `301`, and serves `/thanks` from `thanks.html` with a `200`. There is deliberately no SPA catch-all.
- `client/public/_headers` sets a strict Content-Security-Policy (`script-src 'self'; style-src 'self'`), HSTS, `Cross-Origin-Opener-Policy`, immutable caching for `/assets/*`, week-long caching for root images, the correct manifest content type, and no-index headers for the form skeleton, 404 and confirmation page. There are no inline scripts or styles in the shipped HTML, so the CSP needs no `unsafe-inline` or nonce.
- `client/public/404.html` is a static, branded not-found page. Netlify serves it with a real `404` status for unknown paths.
- `npm run serve` hosts `client/dist` on `http://127.0.0.1:5501` and emulates Netlify's `_headers`, `_redirects` and 404 so the production build can be checked locally.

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
- **Email:** [crestbridgetechnologies@gmail.com](mailto:crestbridgetechnologies@gmail.com)
- **Phone / WhatsApp:** [+234 810 294 9173](tel:+2348102949173)

## Contributing

Small, focused changes are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, the script reference, coding standards and the pull request workflow. By participating you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Security

Please report vulnerabilities privately through GitHub's [security advisories](https://github.com/crestbridgetechnologies/crestbridgetechnologies/security/advisories/new). Do not open a public issue. [SECURITY.md](SECURITY.md) describes scope and what to include.

## Changelog

Notable changes are recorded in [CHANGELOG.md](CHANGELOG.md), following Keep a Changelog and Semantic Versioning.

## License

Released under the [MIT License](LICENSE). Copyright 2026 Crestbridge Technologies.

---

*Connecting Ideas to Innovation.*
