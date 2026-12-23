import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
const html = readFileSync('dist/index.html', 'utf8')
test('index is pre-rendered and contains the main entry points', () => {
  for (const text of [
    'Jiaqing Zhang',
    'MANGO',
    'MedMe',
    'PokémonGPT',
    'OpenCompany',
    'Tencent',
    'Tbiwu-4AAAAJ',
    'May 2027',
  ])
    assert.ok(html.includes(text), text)
  for (const link of html.matchAll(/href="#([^"]+)"/g))
    assert.ok(html.includes('id="' + link[1] + '"'))
})
test('all static assets exist and the résumé is a PDF', () => {
  for (const link of html.matchAll(/(?:href|src)="\.\/([^"]+)"/g))
    assert.ok(existsSync('dist/' + link[1]), link[1])
  assert.equal(
    readFileSync('dist/Jiaqing-Zhang-Resume.pdf').subarray(0, 5).toString(),
    '%PDF-',
  )
})
test('legacy routes and corrections are preserved', () => {
  for (const route of [
    'pulication',
    'publication',
    'publications',
    'projects',
    'work',
    'contact',
    'projects/Intellegent ICU',
    'projects/PokémonGPT',
  ]) {
    assert.match(
      readFileSync('dist/' + route + '/index.html', 'utf8'),
      /http-equiv="refresh"/,
    )
  }
})
test('first-party assets and no development paths', () => {
  assert.doesNotMatch(html, /<(?:img|script)[^>]*src="https?:/)
  for (const contents of [html, readFileSync('dist/app.js', 'utf8')])
    assert.doesNotMatch(contents, /\/Users\/|\.env\.local|127\.0\.0\.1/)
})

test('Pages deployment includes the static site marker and subpath-safe assets', () => {
  assert.ok(existsSync('dist/.nojekyll'))
  assert.doesNotMatch(html, /(?:src|href)="\/(?!\/)/)
  for (const route of [
    'work',
    'projects',
    'publications',
    'projects/Intellegent ICU',
  ]) {
    const redirect = readFileSync('dist/' + route + '/index.html', 'utf8')
    const href = redirect.match(/href="([^"]+)"/)[1]
    const target = new URL(
      href,
      'https://danielqingz.github.io/jiaqing-zhang/' + route + '/',
    )
    assert.equal(target.pathname, '/jiaqing-zhang/')
    assert.ok(target.hash)
  }
})
