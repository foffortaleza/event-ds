// Gera os CSS publicados em dist/: tokens.css, theme.css (Tailwind v4) e styles.css (pré-compilado).
import { spawnSync } from 'node:child_process'
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'src/styles')
const dist = join(root, 'dist')

mkdirSync(dist, { recursive: true })

copyFileSync(join(src, 'tokens.css'), join(dist, 'tokens.css'))

// No pacote publicado, as classes dos componentes estão em dist/index.js: o Tailwind do
// projeto consumidor precisa escaneá-lo para gerar os utilitários usados pelos componentes.
const theme = readFileSync(join(src, 'theme.css'), 'utf8')
writeFileSync(join(dist, 'theme.css'), `${theme.trimEnd()}\n\n@source "./index.js";\n`)

const result = spawnSync(
  'pnpm',
  ['exec', 'tailwindcss', '-i', join(src, 'styles.css'), '-o', join(dist, 'styles.css'), '--minify'],
  { cwd: root, stdio: 'inherit' },
)
if (result.status !== 0) {
  process.exit(result.status ?? 1)
}
