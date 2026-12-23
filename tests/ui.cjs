// Optional component tests using jsdom. No network or browser needed.
const { JSDOM } = require('jsdom')
const fs = require('node:fs')
const assert = require('node:assert/strict')
const { test } = require('node:test')
const dom = new JSDOM(fs.readFileSync('./dist/index.html', 'utf8'), {
  url: 'https://example.test/',
  runScripts: 'outside-only',
  pretendToBeVisual: true,
})
const w = dom.window,
  d = w.document
w.HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
w.HTMLDialogElement.prototype.close = function () {
  this.open = false
}
w.HTMLElement.prototype.scrollIntoView = () => {}
const errors = []
w.console.error = (...args) => errors.push(String(args[0]))
w.addEventListener('error', (e) => errors.push(e.message))
w.eval(fs.readFileSync('./dist/app.js', 'utf8'))
const get = (s) => d.querySelector(s),
  count = (s) => d.querySelectorAll(s).length
const tick = () => new Promise((r) => setTimeout(r, 16))
const click = async (s) => {
  assert.ok(get(s), s)
  get(s).click()
  await tick()
}
test('hydrates and filters projects', async () => {
  await tick()
  await tick()
  assert.equal(count('.card'), 3)
  await click('#work .more')
  assert.equal(count('.card'), 7)
  await click('.tabs button:nth-child(2)')
  assert.equal(count('.card'), 3)
  assert.equal(count('.card .company'), 0)
  await click('.tabs button:nth-child(3)')
  assert.equal(count('.card .company'), 1)
  assert.equal(count('.card .medme'), 1)
  assert.equal(count('.card .melon'), 0)
  await click('.tabs button:first-child')
})
test('lab shortcuts and both interactive models', async () => {
  await click('.explore')
  assert.ok(get('.lab.reveal'))
  await click('.s-company')
  assert.ok(get('dialog a').href.endsWith('OpenCompany'))
  await click('.close')
  await click('.s-mango')
  assert.equal(count('.fusion [aria-pressed=true]'), 3)
  await click('.sources button:last-child')
  assert.equal(count('.fusion [aria-pressed=true]'), 4)
  for (let i = 1; i <= 4; i++)
    await click('.sources button:nth-child(' + i + ')')
  assert.match(get('.fusion [role=status]').textContent, /Select at least/)
  await click('.close')
  await click('#work .more')
  await click('.card:has(.melon)')
  assert.ok(get('.spectrum'))
  const input = get('.spectrum input')
  Object.getOwnPropertyDescriptor(
    w.HTMLInputElement.prototype,
    'value',
  ).set.call(input, '7')
  input.dispatchEvent(new w.Event('input', { bubbles: true }))
  await tick()
  assert.equal(get('.frequency b').textContent, '7 Hz')
  await click('.close')
  assert.equal(count('dialog'), 0)
  await click('.s-pokemon')
  assert.equal(get('#project-name').textContent, 'PokémonGPT')
  await click('.close')
})
test('paper archive, year filter and search', async () => {
  await click('.s-publications')
  assert.equal(count('.paper'), 13)
  const input = get('.filters input')
  Object.getOwnPropertyDescriptor(
    w.HTMLInputElement.prototype,
    'value',
  ).set.call(input, 'melon')
  input.dispatchEvent(new w.Event('input', { bubbles: true }))
  await tick()
  assert.equal(count('.paper'), 1)
  const select = get('select')
  select.value = '2023'
  select.dispatchEvent(new w.Event('change', { bubbles: true }))
  await tick()
  assert.equal(count('.paper'), 0)
  await click('#publications p button')
  assert.equal(count('.paper'), 13)
  await click('#publications .more')
  assert.equal(count('.paper'), 3)
})
test('menu, language and theme controls', async () => {
  await click('.menu')
  assert.ok(get('nav.open'))
  await click('nav a')
  assert.ok(!get('nav.open'))
  await click('.utils button')
  assert.equal(d.documentElement.lang, 'zh-CN')
  await click('.utils button:nth-child(2)')
  assert.equal(d.documentElement.dataset.theme, 'light')
  assert.equal(w.localStorage.getItem('jz-theme'), 'light')
  assert.deepEqual(errors, [])
  dom.window.close()
})
