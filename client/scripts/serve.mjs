import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Local preview that emulates the parts of Netlify this site relies on:
// static files from dist, `_redirects` (301s and 200 rewrites), `_headers`,
// and a branded 404. Intended for checking the production build locally.

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const distDir = path.join(projectRoot, 'dist')
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 5500)

const contentTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}

async function readOptional(file) {
  try {
    return await readFile(file, 'utf8')
  } catch {
    return ''
  }
}

function parseRedirects(text) {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [from, to, status] = line.split(/\s+/)
      return { from, to, status: Number(status || 301) }
    })
}

function parseHeaders(text) {
  const rules = []
  let current = null

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/\s+$/, '')
    if (!line.trim() || line.trim().startsWith('#')) continue

    if (!/^\s/.test(line)) {
      current = { pattern: line.trim(), headers: {} }
      rules.push(current)
      continue
    }

    if (current) {
      const separator = line.indexOf(':')
      if (separator !== -1) {
        const name = line.slice(0, separator).trim()
        const value = line.slice(separator + 1).trim()
        current.headers[name] = value
      }
    }
  }

  return rules
}

// Netlify-style patterns: `*` matches any run of characters, including slashes.
function patternToRegExp(pattern) {
  const escaped = pattern
    .split('*')
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*')
  return new RegExp(`^${escaped}$`)
}

const redirectsText = await readOptional(path.join(distDir, '_redirects'))
const headersText = await readOptional(path.join(distDir, '_headers'))
const redirects = parseRedirects(redirectsText)
const headerRules = parseHeaders(headersText).map((rule) => ({
  ...rule,
  matcher: patternToRegExp(rule.pattern),
}))

function headersFor(requestPath) {
  const merged = {}
  for (const rule of headerRules) {
    if (rule.matcher.test(requestPath)) {
      Object.assign(merged, rule.headers)
    }
  }
  return merged
}

function applyHeaders(response, requestPath) {
  const headers = headersFor(requestPath)
  for (const [name, value] of Object.entries(headers)) {
    response.setHeader(name, value)
  }
}

async function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const safePath = path
    .normalize(decoded)
    .replace(/^(\.\.[/\\])+/, '')
    .replace(/^[/\\]+/, '')
  let filePath = path.join(distDir, safePath)

  if (!filePath.startsWith(distDir)) {
    return null
  }

  try {
    const info = await stat(filePath)
    if (info.isDirectory()) {
      filePath = path.join(filePath, 'index.html')
    }
    const finalInfo = await stat(filePath)
    if (!finalInfo.isFile()) return null
    return filePath
  } catch {
    return null
  }
}

async function sendFile(request, response, filePath, statusCode, requestPath) {
  let data
  try {
    data = await readFile(filePath)
  } catch {
    return sendNotFound(request, response, requestPath)
  }

  applyHeaders(response, requestPath)
  response.statusCode = statusCode
  if (!response.getHeader('Content-Type')) {
    const type = contentTypes[path.extname(filePath).toLowerCase()]
    if (type) response.setHeader('Content-Type', type)
  }
  if (request.method === 'HEAD') {
    response.end()
    return
  }
  response.end(data)
}

async function sendNotFound(request, response, requestPath) {
  const notFoundPath = path.join(distDir, '404.html')
  let data
  try {
    data = await readFile(notFoundPath)
  } catch {
    applyHeaders(response, requestPath)
    response.statusCode = 404
    response.setHeader('Content-Type', 'text/plain; charset=utf-8')
    response.end('Not found')
    return
  }

  applyHeaders(response, requestPath)
  response.statusCode = 404
  response.setHeader('Content-Type', 'text/html; charset=utf-8')
  response.setHeader('X-Robots-Tag', 'noindex')
  if (request.method === 'HEAD') {
    response.end()
    return
  }
  response.end(data)
}

const server = createServer(async (request, response) => {
  try {
    const requestPath = new URL(request.url, `http://${request.headers.host}`).pathname
    const normalized =
      requestPath.endsWith('/') && requestPath !== '/' ? requestPath.slice(0, -1) : requestPath

    const redirect = redirects.find((rule) => rule.from === requestPath || rule.from === normalized)
    if (redirect) {
      if (redirect.status >= 300 && redirect.status < 400) {
        applyHeaders(response, requestPath)
        response.statusCode = redirect.status
        response.setHeader('Location', redirect.to)
        response.end()
        return
      }

      if (redirect.status === 200) {
        const target = await resolveFile(redirect.to)
        if (target) {
          await sendFile(request, response, target, 200, requestPath)
          return
        }
      }
    }

    const filePath = await resolveFile(requestPath)
    if (!filePath) {
      await sendNotFound(request, response, requestPath)
      return
    }

    await sendFile(request, response, filePath, 200, requestPath)
  } catch (error) {
    response.statusCode = 500
    response.setHeader('Content-Type', 'text/plain; charset=utf-8')
    response.end('Internal server error')
    console.error(error)
  }
})

server.listen(port, host, () => {
  console.log(`Serving ${distDir} at http://${host}:${port}`)
})
