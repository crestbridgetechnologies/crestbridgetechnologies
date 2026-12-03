# Security Policy

## Supported versions

Only the current release on `main` is supported. Fixes are not backported to
older commits.

| Version | Supported |
| ------- | --------- |
| `main`  | Yes       |

## Reporting a vulnerability

Please report vulnerabilities privately rather than opening a public issue.

1. Open <https://github.com/crestbridgetechnologies/crestbridgetechnologies/security/advisories/new>.
2. Describe the issue, the steps to reproduce it, and the impact you believe it has.
3. You will get an acknowledgement within a few days.

Please do not test against the production site or any deployment you do not
operate. Do not attempt denial-of-service testing, spam the contact form, or
access data that does not belong to you. Give a reasonable amount of time for a
fix before disclosing anything publicly.

## Scope

This repository contains the static marketing website for Crestbridge
Technologies. It has no application backend: the contact form is handled by
Netlify Forms, and the site is deployed as static files.

Reports that only apply to a deployment someone else operates, rather than to
the code in this repository, may be out of scope. Reports about the hosting
provider itself should go to that provider.

Security-relevant areas of this repository include:

- `client/public/_headers` — Content-Security-Policy and other response headers
- `client/public/_redirects` — redirect and rewrite rules
- `client/src/ContactForm.jsx` — form submission handling
- `client/index.html` — metadata, structured data and theme bootstrap

## Security-relevant dependencies

If a report concerns a transitive dependency, please say which one and how it is
reachable from this code. `npm run audit:runtime` checks the production
dependency tree, and Dependabot keeps dependencies current.
