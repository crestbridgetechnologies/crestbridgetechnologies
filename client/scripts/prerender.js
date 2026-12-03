import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const projectRoot = process.cwd()
const indexPath = path.join(projectRoot, 'dist', 'index.html')
const serverEntry = path.join(projectRoot, 'dist-ssr', 'entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()
const indexHtml = await readFile(indexPath, 'utf8')
const rootMarker = '<div id="root"></div>'

if (!indexHtml.includes(rootMarker)) {
  throw new Error(`Prerender failed: could not find ${rootMarker} in dist/index.html`)
}

// Use a function replacer so "$" sequences in the rendered markup are not treated
// as replacement patterns.
const prerenderedHtml = indexHtml.replace(rootMarker, () => `<div id="root">${appHtml}</div>`)

await writeFile(indexPath, prerenderedHtml, 'utf8')
console.log(`Prerendered ${appHtml.length.toLocaleString()} characters into dist/index.html`)
