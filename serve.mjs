import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { watch } from 'node:fs'
import { resolve, extname, sep } from 'node:path'
import { generate } from './build.mjs'
const root = resolve('dist')
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
}
if (process.argv.includes('--watch')) {
  let timer
  for (const dir of ['src', 'public'])
    watch(dir, { recursive: true }, () => {
      clearTimeout(timer)
      timer = setTimeout(() => generate().catch(console.error), 150)
    })
}
const port = Number(process.env.PORT || 4317)
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost')
    let file = resolve(root, '.' + decodeURIComponent(url.pathname))
    if (file !== root && !file.startsWith(root + sep)) throw Error()
    if ((await stat(file)).isDirectory()) {
      if (!url.pathname.endsWith('/')) {
        res.writeHead(301, { Location: url.pathname + '/' })
        return res.end()
      }
      file = resolve(file, 'index.html')
    }
    const data = await readFile(file)
    res.setHeader('Content-Type', mime[extname(file)] || 'text/plain')
    res.end(data)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/html' })
    res.end(await readFile(root + '/404.html'))
  }
}).listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + port))
