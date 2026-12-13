// Bundles the icons used in src/ so the site works offline (no Iconify API calls).
// Runs automatically before `npm run dev` and `npm run build`.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { getIcons } from '@iconify/utils'

const files = []
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f)
  statSync(p).isDirectory() ? walk(p) : /\.(tsx?|jsx?)$/.test(f) && files.push(p)
})
walk('src')
const names = new Set()
for (const f of files)
  for (const m of readFileSync(f, 'utf8').matchAll(/['"]((?:solar|tabler):[a-z0-9-]+)['"]/g)) names.add(m[1])

const out = []
for (const prefix of ['solar', 'tabler']) {
  const set = JSON.parse(readFileSync(`node_modules/@iconify-json/${prefix}/icons.json`, 'utf8'))
  const wanted = [...names].filter((n) => n.startsWith(prefix + ':')).map((n) => n.split(':')[1])
  const sub = getIcons(set, wanted)
  if (sub) out.push(sub)
}
writeFileSync('src/app/utils/icon-bundle.json', JSON.stringify(out))
console.log(`Bundled ${names.size} icons`)
