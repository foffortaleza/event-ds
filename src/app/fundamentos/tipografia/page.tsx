import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'

export const metadata: Metadata = {
  title: 'Tipografia',
  description: 'Famílias e escala tipográfica do Event DS.',
}

const families = [
  {
    name: 'Space Grotesk',
    meta: 'Display & Headings · var(--font-display)',
    style: { fontFamily: 'var(--font-display)', fontWeight: 700 },
  },
  {
    name: 'Inter',
    meta: 'Body & Labels · var(--font-sans)',
    style: { fontFamily: 'var(--font-sans)', fontWeight: 600 },
  },
  {
    name: 'JetBrains Mono',
    meta: 'Dados, horários · var(--font-mono)',
    style: { fontFamily: 'var(--font-mono)', fontWeight: 500 },
  },
]

const heading = 'Construindo o futuro do design'
const body = 'Três dias de palestras, workshops e networking com quem faz design acontecer.'

/** Figma › Typography › Type scale (5:19). */
const scale = [
  { name: 'Display/XL', spec: 'Space Grotesk Bold · 64/68px · -2%', className: 'text-display-xl', sample: heading },
  { name: 'Display/L', spec: 'Space Grotesk Bold · 48/52px · -2%', className: 'text-display-l', sample: heading },
  { name: 'Heading/H1', spec: 'Space Grotesk Bold · 36/44px · -1%', className: 'text-h1', sample: heading },
  { name: 'Heading/H2', spec: 'Space Grotesk Medium · 28/36px · -1%', className: 'text-h2', sample: heading },
  { name: 'Heading/H3', spec: 'Space Grotesk Medium · 22/28px · 0%', className: 'text-h3', sample: heading },
  { name: 'Body/L', spec: 'Inter Regular · 18/28px · 0%', className: 'text-body-l', sample: body },
  { name: 'Body/M', spec: 'Inter Regular · 16/24px · 0%', className: 'text-body-m', sample: body },
  { name: 'Body/S', spec: 'Inter Regular · 14/20px · 0%', className: 'text-body-s', sample: body },
  { name: 'Label/M', spec: 'Inter Semi Bold · 14/20px · 0%', className: 'text-label-m', sample: 'Inscreva-se agora' },
  { name: 'Label/S', spec: 'Inter Semi Bold · 12/16px · 4%', className: 'text-label-s', sample: 'Inscreva-se agora' },
  { name: 'Mono/S', spec: 'JetBrains Mono Medium · 13/20px · 0%', className: 'text-mono-s', sample: '09:30 — Sala 2 · #UX2026' },
]

export default function TipografiaPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Fundamentos"
        title="Tipografia"
        description="Space Grotesk para títulos (personalidade do evento), Inter para leitura, JetBrains Mono para horários e códigos. Use sempre o estilo nomeado — o nome indica a classe utilitária esperada no código."
      />

      <DocSection id="familias" title="Famílias">
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {families.map((family) => (
            <li key={family.name} className="flex flex-col gap-1 rounded-lg bg-bg-subtle p-6">
              <span aria-hidden="true" className="text-display-l text-text-primary" style={family.style}>
                Aa
              </span>
              <span className="text-label-m text-text-primary">{family.name}</span>
              <span className="text-mono-s text-text-muted">{family.meta}</span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="escala"
        title="Escala"
        description="Onze estilos nomeados. Cada um é uma classe utilitária que define família, peso, tamanho, altura de linha e espaçamento — não combine com classes de tamanho soltas."
      >
        <div className="flex flex-col">
          {scale.map((style) => (
            <div
              key={style.name}
              className="flex flex-col items-start gap-3 border-b border-border-default py-4 md:flex-row md:items-center md:gap-6"
            >
              <div className="flex w-80 max-w-full shrink-0 flex-col gap-0.5">
                <span className="text-label-m text-text-primary">{style.name}</span>
                <span className="text-mono-s text-text-muted">{style.spec}</span>
                <code className="text-mono-s text-text-brand">{style.className}</code>
              </div>
              <p className={`m-0 min-w-0 flex-1 text-text-primary ${style.className}`}>{style.sample}</p>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="uso"
        title="No código"
        description="Display/XL vira Display/L abaixo de md. Títulos de página usam text-h1; seções, text-h2; cards, text-h3."
      >
        <CodeBlock
          code={`<h1 className="text-display-l md:text-display-xl">Event DS</h1>\n<h2 className="text-h2">Programação</h2>\n<p className="text-body-m text-text-secondary">Três dias de palestras…</p>\n<span className="text-mono-s text-text-muted">09:30 — Sala 2</span>`}
        />
      </DocSection>
    </div>
  )
}
