import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'
import { getTokens } from '@/lib/docs/tokens'

export const metadata: Metadata = {
  title: 'Raios & sombras',
  description: 'Raios de borda e sombras do Event DS.',
}

/** Figma › Radius & Shadows (5:139). Sombras são effect styles (lacuna no tokens.css). */
const shadows = [
  { name: 'Shadow/sm', className: 'shadow-sm', spec: 'shadow-sm · 0 1px 2px rgb(10 10 15 / 8%) · inputs, badges' },
  {
    name: 'Shadow/md',
    className: 'shadow-md',
    spec: 'shadow-md · 0 4px 12px -2px rgb(10 10 15 / 8%), 0 2px 4px -1px rgb(10 10 15 / 6%) · cards',
  },
  { name: 'Shadow/lg', className: 'shadow-lg', spec: 'shadow-lg · 0 16px 32px -8px rgb(10 10 15 / 12%) · modais, popovers' },
]

export default function RaiosESombrasPage() {
  const { radius } = getTokens()

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Fundamentos"
        title="Raios & sombras"
        description="Raio: var(--radius-*). Botões e inputs usam md (8px), cards lg (12px), blocos grandes xl (20px), pills e avatares full. Sombras são effect styles — use com moderação; em Dark, prefira borda a sombra."
      />

      <DocSection id="raios" title="Raios">
        <ul className="m-0 flex list-none flex-wrap gap-6 p-0">
          {radius.map((token) => (
            <li key={token.name} className="flex flex-col gap-2">
              <span
                className="h-20 w-30 border-2 border-brand-default bg-brand-subtle"
                style={{ borderRadius: `var(${token.name})` }}
              />
              <span className="text-label-m text-text-primary">radius/{token.key}</span>
              <span className="text-mono-s text-text-muted">
                {token.value} · var({token.name})
              </span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="sombras"
        title="Sombras"
        description="Em Dark, os cards trocam a sombra pela borda border/default (o Session Card usa dark:shadow-none)."
      >
        <div className="grid gap-8 rounded-lg bg-bg-subtle p-6 md:grid-cols-3 md:p-8">
          {shadows.map((shadow) => (
            <div
              key={shadow.name}
              className={`flex flex-col gap-1.5 rounded-lg bg-surface-card p-6 dark:border dark:border-border-default ${shadow.className}`}
            >
              <span className="text-label-m text-text-primary">{shadow.name}</span>
              <span className="text-mono-s text-text-muted">{shadow.spec}</span>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection id="uso" title="No código">
        <CodeBlock
          code={`<button className="rounded-md">…</button>\n<article className="rounded-lg shadow-md dark:shadow-none border border-border-default">…</article>\n<span className="rounded-full">AO VIVO</span>`}
        />
      </DocSection>
    </div>
  )
}
