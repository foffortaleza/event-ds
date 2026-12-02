import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'
import { antiPatternColors } from '@/lib/docs/examples'
import { getTokens, type ResolvedValue } from '@/lib/docs/tokens'

export const metadata: Metadata = {
  title: 'Cores',
  description: 'Primitivas e tokens semânticos do Event DS, com valores em Light e Dark.',
}

function ModeSwatch({ value, mode }: { value: ResolvedValue; mode: string }) {
  const label = `${mode}: ${value.alias || value.value} (${value.value})`
  return (
    <span className="flex">
      <span
        title={label}
        className="h-6 w-20 rounded-sm border border-text-primary/8"
        style={{ backgroundColor: value.alias ? `var(${value.alias})` : value.value }}
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}

export default function CoresPage() {
  const { primitives, semantic } = getTokens()

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Fundamentos"
        title="Cores"
        description="Duas camadas: primitivas (paleta base, privadas) e tokens semânticos, que são o que os componentes usam. Tudo nesta página é lido do tokens.css do pacote."
      />

      <DocSection
        id="primitivas"
        title="Cores · Primitivas"
        description="Paleta base. Não aplique diretamente em componentes — use os tokens semânticos abaixo. Code: var(--{família}-{passo})."
      >
        <div className="flex flex-col gap-8">
          {primitives.map((ramp) => (
            <div key={ramp.family} className="flex min-w-0 flex-col gap-3 md:flex-row md:gap-2">
              <p className="m-0 w-25 shrink-0 text-label-m text-text-primary">{ramp.family}</p>
              <ul className="m-0 flex min-w-0 list-none gap-2 overflow-x-auto p-0 pb-1">
                {ramp.steps.map((step) => (
                  <li key={step.name} className="flex shrink-0 flex-col gap-1.5">
                    <span
                      className="h-14 w-24 rounded-md border border-text-primary/8"
                      style={{ backgroundColor: `var(${step.name})` }}
                    />
                    <span className="text-label-s text-text-primary">{step.step}</span>
                    <span className="text-mono-s text-text-muted">{step.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </DocSection>

      <DocSection
        id="semanticos"
        title="Cores · Tokens semânticos"
        description="Use sempre estes tokens. Cada linha mostra o valor resolvido em Light e Dark e o nome CSS para o código."
      >
        <div className="overflow-x-auto rounded-lg border border-border-default">
          <table className="w-full min-w-[60rem] border-collapse text-left">
            <caption className="sr-only">Tokens semânticos de cor</caption>
            <thead className="bg-bg-subtle">
              <tr>
                {['Token', 'Light', 'Dark', 'CSS', 'Uso'].map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-2.5 text-label-s text-text-muted">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {semantic.map((token) => (
                <tr key={token.name} className="border-t border-border-default">
                  <th scope="row" className="px-5 py-4 text-label-m text-text-primary">
                    {token.figma}
                  </th>
                  <td className="px-5 py-4">
                    <ModeSwatch value={token.light} mode="Light" />
                  </td>
                  <td className="px-5 py-4">
                    <ModeSwatch value={token.dark} mode="Dark" />
                  </td>
                  <td className="px-5 py-4">
                    <code className="text-mono-s text-text-brand">var({token.name})</code>
                  </td>
                  <td className="px-5 py-4 text-body-s text-text-secondary">{token.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DocSection>

      <DocSection
        id="no-codigo"
        title="No código"
        description='Figma "color/bg/default" → CSS var(--color-bg-default) → Tailwind bg-bg-default. O prefixo se repete porque o namespace do Tailwind (bg-) vem antes do nome do token.'
      >
        <div className="grid gap-6 xl:grid-cols-2">
          <CodeBlock
            title="Faça · tokens semânticos"
            code={`<article className="bg-surface-card text-text-primary border border-border-default">\n  <p className="text-text-secondary">…</p>\n</article>\n\n/* CSS puro */\n.hero { background: var(--color-bg-inverse); }`}
          />
          <CodeBlock title="Não faça · hex, primitivas, arbitrários" code={antiPatternColors} />
        </div>
      </DocSection>
    </div>
  )
}
