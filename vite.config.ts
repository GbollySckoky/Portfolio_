import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'
import { pages, pageTags, siteUrl, type Page } from './src/seo'

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

const renderPage = (html: string, page: Page) => {
  const replaceOnce = (source: string, pattern: RegExp, value: string) => {
    if (!pattern.test(source)) throw new Error(`index.html has no tag matching ${pattern}`)
    return source.replace(pattern, (_match, before: string, after: string) => before + escapeHtml(value) + after)
  }

  return pageTags(page).reduce((result, [selector, attribute, value]) => {
    // 'meta[name="title"]' matches '<meta name="title" content="…"'
    const tag = selector.replace('[', ' ').replace(']', '')
    return replaceOnce(result, new RegExp(`(<${tag} ${attribute}=")[^"]*(")`), value)
  }, replaceOnce(html, /(<title>)[^<]*(<\/title>)/, page.title))
}

// Writes an HTML file per page (Netlify serves projects.html at /projects) and sitemap.xml.
const seoPages = (): Plugin => ({
  name: 'seo-pages',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const index = bundle['index.html']
    if (index?.type !== 'asset') throw new Error('index.html is missing from the build')
    const html = String(index.source)

    for (const page of pages) {
      if (page.path === '/') index.source = renderPage(html, page)
      else this.emitFile({ type: 'asset', fileName: `${page.path.slice(1)}.html`, source: renderPage(html, page) })
    }

    const urls = pages.map((page) => `  <url><loc>${siteUrl}${page.path}</loc></url>`).join('\n')
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    seoPages(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
