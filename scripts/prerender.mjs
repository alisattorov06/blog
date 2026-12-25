// Puts the rendered page into dist/index.html so crawlers read the content without running JavaScript.
import { readFileSync, writeFileSync } from 'node:fs'
import { render } from '../dist-ssr/entry-server.js'

const file = 'dist/index.html'
const slot = '<div id="root"></div>'
const html = readFileSync(file, 'utf8')
const body = render()
if (!html.includes(slot) || !body.includes('<h1')) throw new Error('prerender: root slot or h1 is missing')
writeFileSync(file, html.replace(slot, () => `<div id="root">${body}</div>`))
console.log(`prerendered ${file}: ${(body.length / 1024).toFixed(0)} kB of markup`)
