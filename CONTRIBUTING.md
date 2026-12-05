# Contributing

Thanks for helping improve the Crestbridge Technologies website. This project is
a small, dependency-light React and Vite site, and changes are expected to keep
it that way.

By participating, you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).

## Prerequisites

- Node.js 26+ (or 24 LTS). The exact version is in `.nvmrc`.
- npm, which ships with Node.js.
- Git.

## Setup

```bash
cd client
npm install
npm run dev
```

Vite prints a local URL at `http://localhost:5500`, with hot reload. Use
`npm run serve` to preview the production build with the same `_headers` and
`_redirects` behaviour as Netlify.

## Scripts

Run these from `client/`:

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server on port 5500 with hot reload |
| `npm run build` | Build, prerender and output to `client/dist` |
| `npm run preview` | Serve the build with `vite preview` |
| `npm run serve` | Serve the build with local Netlify header/redirect emulation |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Run ESLint and apply safe fixes |
| `npm run format` | Format the project with Prettier |
| `npm run format:check` | Check formatting without writing |
| `npm run check:dist` | Validate the production build |
| `npm run check` | Lint, check formatting, build and validate |
| `npm run audit:runtime` | Audit production dependencies |

Before opening a pull request, run:

```bash
npm run check
```

## Workflow

1. Create a focused branch from `main`.
2. Make the smallest change that solves the problem.
3. Run `npm run check` and fix anything it reports.
4. Open a pull request using the template and describe the change and how you
   verified it.

Use clear commit messages. Conventional prefixes such as `feat:`, `fix:`,
`docs:`, `test:`, `ci:` and `chore:` are welcome but not enforced.

## Standards

- **JavaScript and JSX:** ESLint and Prettier are the source of truth. Do not
  hand-format around them.
- **Accessibility:** changes must keep the site keyboard accessible and should
  keep automated checks at zero violations. Preserve the skip link, focus
  handling, labels and reduced-motion behaviour.
- **Performance:** prefer static HTML, plain CSS and existing assets. Avoid
  adding runtime dependencies for presentation concerns.
- **Security:** do not commit secrets. Keep inline scripts and styles out of the
  shipped HTML so the Content-Security-Policy can stay strict. Do not weaken the
  CSP, redirects or form handling without explaining why.
- **Content:** public copy is defined in `client/src/App.jsx` and contact details
  in `client/src/siteConfig.js`. Do not invent testimonials, metrics or client
  names.
- **Images:** keep the 1200x630 share image and provided icon set intact unless
  the change is specifically about branding.

## Reporting bugs and security issues

- Bugs and feature requests: open an issue using the templates.
- Security issues: follow [SECURITY.md](SECURITY.md). Do not open a public issue.

## License

By contributing, you agree that your contributions are licensed under the
[MIT License](LICENSE).
