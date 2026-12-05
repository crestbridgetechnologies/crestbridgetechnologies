import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const fallbackSiteUrl = 'https://crestbridgetechnologies.netlify.app'

function normaliseSiteUrl(value) {
  return (value || fallbackSiteUrl).replace(/\/+$/, '')
}

function siteFilesPlugin(siteUrl) {
  const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`

  return {
    name: 'crestbridge-site-files',
    configureServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url === '/robots.txt') {
          response.setHeader('Content-Type', 'text/plain; charset=utf-8')
          response.end(robots)
          return
        }

        if (request.url === '/sitemap.xml') {
          response.setHeader('Content-Type', 'application/xml; charset=utf-8')
          response.end(sitemap)
          return
        }

        next()
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = normaliseSiteUrl(env.VITE_SITE_URL)

  return {
    server: {
      port: 5500,
      strictPort: true,
    },
    plugins: [
      react(),
      {
        name: 'crestbridge-html-site-url',
        transformIndexHtml(html) {
          return html.replaceAll('__SITE_URL__', siteUrl)
        },
      },
      siteFilesPlugin(siteUrl),
    ],
  }
})
