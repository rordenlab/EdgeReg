// Concatenate the @niivue packages' license notices into the build output.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'

const root = 'node_modules/@niivue'
const notices = readdirSync(root).sort().flatMap((pkg) =>
  readdirSync(`${root}/${pkg}`)
    .filter((f) => /^(LICENSE|NOTICES)/.test(f))
    .sort()
    .map((f) => `==> ${pkg}/${f} <==\n${readFileSync(`${root}/${pkg}/${f}`, 'utf8')}`),
)
writeFileSync('dist/THIRD_PARTY_LICENSES.txt', notices.join('\n'))
