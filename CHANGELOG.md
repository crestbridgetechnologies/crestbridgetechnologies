# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.1.0] - 2026-12-04

### Added

- Prerendered production build with client hydration, so content is available
  without JavaScript.
- A single `VITE_SITE_URL` value that feeds the canonical URL, social metadata,
  JSON-LD, `robots.txt` and `sitemap.xml`.
- Netlify Forms support with a static detection skeleton, an accessible AJAX
  submission path, and a JavaScript-off fallback to a branded confirmation page.
- Branded 404 and confirmation pages with shared, externalised styles.
- A complete favicon, icon, web manifest and 1200x630 social share image set.
- Strict Content-Security-Policy, HSTS, COOP, cache headers and no-index rules.
- A local preview server that emulates Netlify `_headers`, `_redirects` and 404s.
- ESLint and Prettier configuration, a dependency-free build validator, CI,
  Dependabot and repository policy documents.

### Changed

- Replaced the static `robots.txt` and `sitemap.xml` with generated files.
- Moved the theme bootstrap and status-page styles out of inline HTML so the CSP
  does not need `unsafe-inline`.
- Documented the forms, headers, redirects and deployment setup.

### Security

- Added a strict CSP without `unsafe-inline` or `unsafe-eval`.
- Added HSTS and `Cross-Origin-Opener-Policy`.
- Disabled source maps and environment files in the published build.
