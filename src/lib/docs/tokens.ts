import { readFileSync } from 'node:fs'
import path from 'node:path'
import { cache } from 'react'

import { semanticUsage } from './semantic-usage'

/** Única fonte dos valores exibidos nos fundamentos: o tokens.css do pacote. */
export const TOKENS_FILE = 'packages/event-ds/src/styles/tokens.css'

type Declaration = { name: string; value: string }

export type ResolvedValue = {
  /** Variável referenciada, ex.: --neutral-0 (vazio quando o valor é literal). */
  alias: string
  /** Valor final, ex.: #FFFFFF. */
  value: string
}

export type PrimitiveRamp = {
  family: string
  steps: Array<{ name: string; step: string; value: string }>
}

export type SemanticToken = {
  name: string
  figma: string
  usage: string
  light: ResolvedValue
  dark: ResolvedValue
}

export type DimensionToken = { name: string; key: string; value: string; px: number }

const PRIMITIVE_FAMILIES = ['neutral', 'violet', 'lime', 'green', 'amber', 'rose']

function parseBlock(css: string, selector: string): Declaration[] {
  const start = css.indexOf(`${selector} {`)
  if (start === -1) throw new Error(`Bloco "${selector}" não encontrado em ${TOKENS_FILE}`)
  const end = css.indexOf('}', start)
  const body = css.slice(start + selector.length + 2, end)
  return [...body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)].map((match) => ({
    name: match[1] ?? '',
    value: (match[2] ?? '').trim(),
  }))
}

/** Lê o tokens.css no build (export estático: não há leitura em runtime). */
export function readTokensCss() {
  return readFileSync(path.join(/*turbopackIgnore: true*/ process.cwd(), TOKENS_FILE), 'utf8')
}

function toPx(value: string) {
  if (value.endsWith('rem')) return Math.round(Number.parseFloat(value) * 16)
  return Math.round(Number.parseFloat(value))
}

export const getTokens = cache(() => {
  const css = readTokensCss()
  const root = parseBlock(css, ':root')
  const dark = parseBlock(css, '[data-theme="dark"]')
  const rootValues = new Map(root.map((d) => [d.name, d.value]))
  const darkValues = new Map(dark.map((d) => [d.name, d.value]))

  const resolve = (value: string): ResolvedValue => {
    const alias = value.match(/^var\((--[\w-]+)\)$/)?.[1]
    if (!alias) return { alias: '', value }
    return { alias, value: rootValues.get(alias) ?? value }
  }

  const primitives: PrimitiveRamp[] = PRIMITIVE_FAMILIES.map((family) => ({
    family,
    steps: root
      .filter((d) => d.name.startsWith(`--${family}-`))
      .map((d) => ({ name: d.name, step: d.name.slice(family.length + 3), value: d.value })),
  }))

  const colorDeclarations = root.filter((d) => d.name.startsWith('--color-'))

  const semantic: SemanticToken[] = colorDeclarations.map((d) => ({
    name: d.name,
    figma: semanticUsage[d.name]?.figma ?? d.name.replace('--color-', ''),
    usage: semanticUsage[d.name]?.usage ?? '',
    light: resolve(d.value),
    dark: resolve(darkValues.get(d.name) ?? d.value),
  }))

  const dimension = (prefix: string): DimensionToken[] =>
    root
      .filter((d) => d.name.startsWith(prefix))
      .map((d) => ({ name: d.name, key: d.name.slice(prefix.length), value: d.value, px: toPx(d.value) }))

  const fonts = root.filter((d) => d.name.startsWith('--font-'))

  /** Valores semânticos do modo Light, para recriar um escopo claro dentro de uma página escura. */
  const lightScope = Object.fromEntries(colorDeclarations.map((d) => [d.name, d.value]))

  return {
    primitives,
    semantic,
    spacing: dimension('--space-'),
    radius: dimension('--radius-'),
    borderWidth: dimension('--border-width-'),
    fonts,
    lightScope,
  }
})
