import { build } from 'esbuild'
import { mkdir, writeFile, cp, readFile, unlink } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { ecg, spectrum } from './art.mjs'

const flags = {
  bundle: true,
  write: false,
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
}
export async function generate() {
  const [client, server] = await Promise.all([
    build({
      ...flags,
      entryPoints: ['src/client.tsx'],
      minify: true,
      target: 'es2020',
      legalComments: 'inline',
    }),
    build({
      ...flags,
      stdin: {
        contents:
          'import App from "./src/App"; import {renderToString} from "react-dom/server";export const html=renderToString(<App/>);',
        loader: 'tsx',
        resolveDir: process.cwd(),
      },
      platform: 'node',
      format: 'cjs',
      packages: 'external',
    }),
  ])
  process.env.NODE_ENV = 'production'
  const filename = './.render-' + process.pid + '-' + Date.now() + '.cjs'
  await mkdir('dist', { recursive: true })
  await writeFile(filename, server.outputFiles[0].contents)
  const { default: rendered } = await import(
    pathToFileURL(filename).href + '?' + Date.now()
  )
  await unlink(filename)
  const page = `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Jiaqing Zhang — AI Researcher &amp; Engineer</title>
<meta name="description" content="Jiaqing Zhang is a PhD candidate at the University of Florida working on multimodal AI for critical care and open-source software for AI teams.">
<link rel="icon" href="./jz.svg" type="image/svg+xml">
<link rel="canonical" href="https://jiaqing-zhang.com/">
<meta property="og:title" content="Jiaqing Zhang — AI Researcher &amp; Engineer">
<meta property="og:image" content="https://jiaqing-zhang.com/lab.webp">
<meta property="og:description" content="Research in critical care AI, open-source projects and publications.">
<link rel="preload" href="./lab.webp" as="image">
<link rel="stylesheet" href="./style.css">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('jz-theme')||'dark'}catch{}</script>
</head><body><div id="root">${rendered.html}</div><script defer src="./app.js"></script></body></html>`
  await cp('public', 'dist', { recursive: true })
  const files = {
    'index.html': page,
    'app.js': client.outputFiles[0].contents,
    'style.css': await readFile('src/style.css'),
    'mango.svg': ecg(),
    'melon.svg': spectrum(),
    'robots.txt': 'User-agent: *\nAllow: /\n',
  }
  await Promise.all(
    Object.entries(files).map(([file, content]) =>
      writeFile('dist/' + file, content),
    ),
  )
  const aliases = {
    'work/UF Intelligent Critical Care Center (IC3)': 'experience',
    'work/Tencent AI Lab': 'experience',
    'work/IBM': 'experience',
    'work/UF J. Crayton Pruitt Family Department of Biomedical Engineering': 'experience',
    'work/UF Herbert Wertheim College of Engineering': 'experience',
    publication: 'archive',
    publications: 'archive',
    pulication: 'archive',
    work: 'experience',
    projects: 'work-all',
    contact: 'contact',
    'projects/Intellegent ICU': 'mango',
    'projects/Intelligent ICU': 'mango',
    'projects/PokémonGPT': 'pokemon',
    'projects/Life and daily service web application': 'circle',
  }
  for (const [route, id] of Object.entries(aliases)) {
    const path = '../'.repeat(route.split('/').length) + '#' + id
    await mkdir('dist/' + route, { recursive: true })
    await writeFile(
      'dist/' + route + '/index.html',
      `<!doctype html><meta charset="utf-8"><title>Jiaqing Zhang</title><meta http-equiv="refresh" content="0;url=${path}"><a href="${path}">Jiaqing Zhang</a>`,
    )
  }
  await writeFile(
    'dist/404.html',
    '<!doctype html><meta charset="utf-8"><title>Jiaqing Zhang</title><script>if(location.pathname.startsWith("/work/"))location.replace("/#experience")</script><a href="/">Jiaqing Zhang — Home</a>',
  )
  console.log('Built dist/')
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) await generate()
