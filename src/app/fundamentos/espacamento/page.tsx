import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'
import { getTokens } from '@/lib/docs/tokens'

export const metadata: Metadata = {
  title: 'Espaçamento',
  description: 'Escala de espaçamento de 4px do Event DS.',
}

export default function EspacamentoPage() {
  const { spacing } = getTokens()

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Fundamentos"
        title="Espaçamento"
        description="Escala base 4px. Use para padding, gap e margens. Nome CSS: var(--space-N), onde N × 4 = px (compatível com a escala do Tailwind)."
      />

      <DocSection id="escala" title="Escala">
        <ul className="m-0 flex list-none items-end gap-5 overflow-x-auto p-0 pb-1">
          {spacing.map((token) => (
            <li key={token.name} className="flex shrink-0 flex-col items-center gap-2">
              <span
                className={token.px === 0 ? 'bg-brand-default opacity-20' : 'bg-brand-default'}
                style={{ width: `var(${token.name})`, height: `var(${token.name})` }}
              />
              <span className="text-label-m text-text-primary">{token.key}</span>
              <span className="text-mono-s text-text-muted">{token.px}px</span>
            </li>
          ))}
        </ul>

        <div className="overflow-x-auto rounded-lg border border-border-default">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">Tokens de espaçamento</caption>
            <thead className="bg-bg-subtle">
              <tr>
                {['Token', 'Valor', 'px', 'Tailwind'].map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-2.5 text-label-s text-text-muted">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {spacing.map((token) => (
                <tr key={token.name} className="border-t border-border-default">
                  <th scope="row" className="px-5 py-3">
                    <code className="text-mono-s text-text-brand">var({token.name})</code>
                  </th>
                  <td className="px-5 py-3 text-mono-s text-text-secondary">{token.value}</td>
                  <td className="px-5 py-3 text-mono-s text-text-secondary">{token.px}</td>
                  <td className="px-5 py-3 text-mono-s text-text-secondary">
                    p-{token.key} · gap-{token.key} · m-{token.key}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="layout"
        title="Layout"
        description="Container máx. 1200px, 12 colunas, gutter 24px (desktop) e 16px (mobile). Padding lateral space/4 no mobile e space/6 a partir de md. Breakpoints: sm 640, md 768, lg 1024, xl 1280."
      >
        <CodeBlock
          code={`<section className="mx-auto max-w-[75rem] px-4 md:px-6">\n  <div className="grid grid-cols-4 gap-4 md:grid-cols-12 md:gap-6">…</div>\n</section>`}
        />
      </DocSection>
    </div>
  )
}
