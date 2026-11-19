// Vite client build'dan keyin ishlaydi: dist/index.html ichidagi bo'sh
// <div id="root"> ni SSR qilingan HTML bilan to'ldiradi.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const { html, styles } = await render()

const indexPath = path.join(dist, 'index.html')
const template = await readFile(indexPath, 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('prerender: <div id="root"></div> topilmadi')
}
const out = template
  .replace('</head>', `${styles}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${html}</div>`)

await writeFile(indexPath, out)
await rm(ssrDir, { recursive: true, force: true })
console.log(`prerender: dist/index.html (${(out.length / 1024).toFixed(1)} KB)`)
