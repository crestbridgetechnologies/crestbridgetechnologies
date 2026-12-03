import { existsSync } from 'node:fs'
import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'

// Dependency-free validation of the production build. Runs in CI and via
// `npm run check:dist`, guarding the guarantees the site depends on: prerendered
// content, no inline scripts/styles (strict CSP), complete static files, and
// working internal references.

const DIST = path.resolve('dist')
const failures = []
const required = [
  'index.html',
  '404.html',
  'thanks.html',
  '__forms.html',
  'site.webmanifest',
  '_headers',
  '_redirects',
  'theme-init.js',
  'status.css',
  'favicon.ico',
  'favicon.svg',
  'favicon-white.svg',
  'apple-touch-icon.png',
  'icon-192.png',
  'icon-512.png',
  'og-image.png',
  'logo-light.svg',
  'logo-dark.svg',
  'robots.txt',
  'sitemap.xml',
]

function fail(message) {
  failures.push(message)
}

function assert(condition, message) {
  if (!condition) fail(message)
}

async function readDist(relative) {
  return readFile(path.join(DIST, relative), 'utf8')
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await walk(full)))
    } else {
      files.push(path.relative(DIST, full).replaceAll('\\', '/'))
    }
  }
  return files
}

assert(existsSync(DIST), 'dist/ does not exist. Run `npm run build` first.')

if (existsSync(DIST)) {
  for (const file of required) {
    assert(existsSync(path.join(DIST, file)), `Missing required build file: ${file}`)
  }

  const allFiles = await walk(DIST)
  for (const file of allFiles) {
    if (file.endsWith('.map')) fail(`Source map shipped: ${file}`)
    if (/(^|\/)\.env/.test(file)) fail(`Environment file shipped: ${file}`)
  }

  const htmlPages = ['index.html', '404.html', 'thanks.html', '__forms.html']
  for (const page of htmlPages) {
    if (!existsSync(path.join(DIST, page))) continue
    const html = await readDist(page)

    for (const match of html.matchAll(/<script\b[^>]*>/gi)) {
      const tag = match[0]
      const hasSrc = /\bsrc\s*=/.test(tag)
      const isJsonLd = /\btype\s*=\s*"application\/ld\+json"/i.test(tag)
      assert(hasSrc || isJsonLd, `${page}: executable inline <script> found`)
    }

    assert(!/<style\b/i.test(html), `${page}: inline <style> element found`)
    assert(!/\sstyle\s*=/i.test(html), `${page}: inline style attribute found`)

    for (const match of html.matchAll(/(?:href|src)\s*=\s*"([^"]+)"/gi)) {
      const ref = match[1]
      if (/^(?:https?:|mailto:|tel:|data:|#|\/\/)/i.test(ref)) continue
      const clean = ref.split('#')[0].split('?')[0]
      if (!clean || clean === '/' || clean.includes('__SITE_URL__')) continue
      const target = clean.startsWith('/')
        ? path.join(DIST, clean.slice(1))
        : path.join(path.dirname(path.join(DIST, page)), clean)
      assert(existsSync(target), `${page}: broken internal reference ${ref}`)
    }
  }

  if (existsSync(path.join(DIST, 'index.html'))) {
    const index = await readDist('index.html')
    assert(!index.includes('__SITE_URL__'), 'index.html: unresolved __SITE_URL__ placeholder')
    assert(
      !index.includes('<div id="root"></div>'),
      'index.html: empty root, prerendered markup is missing',
    )
    const h1Count = (index.match(/<h1\b/gi) || []).length
    assert(h1Count === 1, `index.html: expected exactly one <h1>, found ${h1Count}`)
    assert(
      /<link rel="canonical" href="https:\/\//.test(index),
      'index.html: canonical URL is missing or not absolute',
    )
  }

  if (existsSync(path.join(DIST, '_headers'))) {
    const headers = await readDist('_headers')
    assert(/Content-Security-Policy:/i.test(headers), '_headers: Content-Security-Policy missing')
    assert(/script-src 'self'/.test(headers), '_headers: CSP script-src is not self-only')
    assert(/style-src 'self'/.test(headers), '_headers: CSP style-src is not self-only')
    assert(
      !/unsafe-inline|unsafe-eval/.test(headers),
      '_headers: CSP allows unsafe-inline or unsafe-eval',
    )
    assert(
      /Strict-Transport-Security:/i.test(headers),
      '_headers: Strict-Transport-Security missing',
    )
    assert(
      /Cross-Origin-Opener-Policy:\s*same-origin/i.test(headers),
      '_headers: Cross-Origin-Opener-Policy missing',
    )
  }

  if (existsSync(path.join(DIST, '_redirects'))) {
    const redirects = await readDist('_redirects')
    assert(
      /^\/thanks\s+\/thanks\.html\s+200$/m.test(redirects),
      '_redirects: /thanks rewrite missing',
    )
  }

  if (existsSync(path.join(DIST, 'robots.txt'))) {
    const robots = await readDist('robots.txt')
    assert(!robots.includes('__SITE_URL__'), 'robots.txt: unresolved __SITE_URL__ placeholder')
    assert(/Sitemap:\s*https:\/\//.test(robots), 'robots.txt: absolute Sitemap directive missing')
  }

  if (existsSync(path.join(DIST, 'sitemap.xml'))) {
    const sitemap = await readDist('sitemap.xml')
    assert(sitemap.includes('<urlset'), 'sitemap.xml: <urlset> missing')
    assert(!sitemap.includes('__SITE_URL__'), 'sitemap.xml: unresolved __SITE_URL__ placeholder')
  }

  if (existsSync(path.join(DIST, 'site.webmanifest'))) {
    try {
      const manifest = JSON.parse(await readDist('site.webmanifest'))
      assert(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'Manifest has no icons')
      for (const icon of manifest.icons ?? []) {
        const src = String(icon.src ?? '').replace(/^\//, '')
        assert(
          Boolean(src) && existsSync(path.join(DIST, src)),
          `Manifest icon missing: ${icon.src}`,
        )
      }
    } catch (error) {
      fail(`site.webmanifest is not valid JSON: ${error.message}`)
    }
  }
}

if (failures.length > 0) {
  console.error('Build validation failed:')
  for (const failure of failures) console.error(`  - ${failure}`)
  process.exit(1)
}

console.log('Build validation passed.')
