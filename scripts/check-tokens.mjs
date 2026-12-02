#!/usr/bin/env node
// Lint de tokens — "Definição de pronto" do handoff: sem hex, px ou primitivas fora dos arquivos de tokens.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const root = process.cwd()

const HEX = /#[0-9a-fA-F]{3,8}\b/
const PX = /\b\d+(?:\.\d+)?px\b/
const PRIMITIVE = /--(?:neutral|violet|lime|green|amber|rose)-\d+/
const ARBITRARY = /(?:^|[\s"'`{(])!?[a-z][\w:-]*-\[[^\]\s]+\]/
const ARBITRARY_RAW = /(?:^|[\s"'`{(])!?[a-z][\w:-]*-\[[^\]\s]*(?:#[0-9a-fA-F]{3,8}|\d+(?:\.\d+)?px)[^\]\s]*\]/

/** Arquivos do site liberados, com o motivo. */
const docsAllowlist = [
  ['src/components/docs/brand/', 'ilustração de marca com as medidas exatas do Figma (não é UI do DS)'],
  ['src/lib/docs/examples.ts', 'exemplos de anti-padrão exibidos como texto'],
  ['src/lib/docs/handoff.ts', 'transcrição literal do frame LLM Handoff do Figma'],
]

const targets = [
  {
    name: 'componentes do pacote',
    dir: 'packages/event-ds/src/components',
    include: (file) => /\.(ts|tsx)$/.test(file) && !/\.test\.(ts|tsx)$/.test(file),
    checks: [
      [HEX, 'cor hex — use um token semântico (bg-brand-default, text-text-primary…)'],
      [PX, 'valor em px — use a escala de espaçamento (p-4, gap-2, min-h-11…)'],
      [PRIMITIVE, 'primitiva — componentes usam somente tokens semânticos (--color-*)'],
      [ARBITRARY, 'valor arbitrário do Tailwind — use os utilitários do tema'],
    ],
  },
  {
    name: 'site de documentação',
    dir: 'src',
    include: (file) =>
      /\.(ts|tsx)$/.test(file) && !docsAllowlist.some(([allowed]) => file.startsWith(allowed)),
    checks: [
      [HEX, 'cor hex — use um token semântico'],
      [ARBITRARY_RAW, 'valor arbitrário com hex/px — use tokens ou a escala'],
      [PRIMITIVE, 'primitiva literal — use tokens semânticos'],
    ],
  },
]

function walk(dir) {
  const absolute = join(root, dir)
  return readdirSync(absolute).flatMap((entry) => {
    const path = join(absolute, entry)
    const rel = relative(root, path).split(sep).join('/')
    return statSync(path).isDirectory() ? walk(rel) : [rel]
  })
}

// Remove comentários preservando as quebras de linha (para manter a numeração).
function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, ' '))
    .replace(/(^|[^:])\/\/[^\n]*/g, (match, prefix) => prefix + ' '.repeat(match.length - prefix.length))
}

const problems = []

for (const target of targets) {
  for (const file of walk(target.dir).filter(target.include)) {
    const lines = stripComments(readFileSync(join(root, file), 'utf8')).split('\n')
    lines.forEach((line, index) => {
      for (const [pattern, message] of target.checks) {
        const match = line.match(pattern)
        if (match) problems.push(`${file}:${index + 1}  ${match[0].trim()}  → ${message}`)
      }
    })
  }
}

if (problems.length > 0) {
  console.error(`✗ Lint de tokens: ${problems.length} problema(s)\n`)
  console.error(problems.join('\n'))
  console.error('\nTokens e valores literais só em packages/event-ds/src/styles/*.css e src/app/globals.css.')
  process.exit(1)
}

console.log('✓ Lint de tokens: nenhum hex, px ou primitiva fora dos arquivos de tokens.')
console.log(`  Exceções do site: ${docsAllowlist.map(([file, reason]) => `${file} (${reason})`).join('; ')}`)
