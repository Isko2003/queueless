// Fails when the JavaScript needed for the first load grows beyond the budget.
import { readFileSync } from 'node:fs'
import { gzipSync } from 'node:zlib'

const BUDGET_KB = 190

function getInitialAssets(html) {
  const assets = new Set()
  const pattern =
    /<(?:script|link)\b(?=[^>]*\b(?:type="module"|rel="modulepreload"))[^>]*?\b(?:src|href)="(\/assets\/[^"]+\.js)"/g

  for (const match of html.matchAll(pattern)) {
    assets.add(match[1])
  }

  return [...assets]
}

const assets = getInitialAssets(readFileSync('dist/index.html', 'utf8'))
if (!assets?.length) throw new Error('No initial scripts found in dist/index.html')

let total = 0
for (const path of assets) {
  const kb = gzipSync(readFileSync(`dist${path}`)).length / 1000
  total += kb
  console.log(`${kb.toFixed(1)} kB  ${path}`)
}
console.log(`Initial JavaScript: ${total.toFixed(1)} of ${BUDGET_KB} kB (gzip)`)
if (total > BUDGET_KB) process.exit(1)
