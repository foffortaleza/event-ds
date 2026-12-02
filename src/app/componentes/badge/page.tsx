import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { ComponentDoc } from '@/components/docs/component-doc'
import { DocSection } from '@/components/docs/doc-section'
import { GuidelineList } from '@/components/docs/guideline-list'
import { InstallSnippets } from '@/components/docs/install-snippets'
import { BadgeMatrix, badgeExamples } from '@/components/docs/matrices'
import { PageHeader } from '@/components/docs/page-header'
import { PropsTable } from '@/components/docs/props-table'

export const metadata: Metadata = {
  title: 'Badge',
  description: 'Selo informativo do Event DS em seis tons.',
}

export default function BadgePage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Componente"
        title="Badge"
        description="Selo informativo, não clicável. Classifica sessões e comunica status de inscrição."
      />

      <ComponentDoc
        title="Anatomia e tons"
        paragraphs={[
          'Selo informativo (não clicável). Label/S em CAIXA ALTA, padding space/3 × space/1, radius/full.',
          'Tone: Brand (tipo de sessão), Accent (AO VIVO / destaque), Neutral (formato, ex.: Online), Success (confirmado), Warning (últimas vagas), Danger (esgotado).',
          'Código: <Badge tone="brand|accent|neutral|success|warning|danger">. Elemento <span>. O texto vai em children.',
        ]}
        api={'<Badge tone="brand|accent|neutral|success|warning|danger" />'}
      >
        <BadgeMatrix showTone />
      </ComponentDoc>

      <DocSection id="tons" title="Quando usar cada tom">
        <div className="overflow-x-auto rounded-lg border border-border-default">
          <table className="w-full min-w-[32rem] border-collapse text-left">
            <caption className="sr-only">Tons do Badge</caption>
            <thead className="bg-bg-subtle">
              <tr>
                {['tone', 'Exemplo', 'Uso'].map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-2.5 text-label-s text-text-muted">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {badgeExamples.map((example) => (
                <tr key={example.tone} className="border-t border-border-default">
                  <th scope="row" className="px-5 py-3">
                    <code className="text-mono-s text-text-brand">{example.tone}</code>
                  </th>
                  <td className="px-5 py-3 text-body-s text-text-primary">{example.label}</td>
                  <td className="px-5 py-3 text-body-s text-text-secondary">{example.usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock
          code={`import { Badge } from '@fof-fortaleza/event-ds'\n\n<Badge tone="brand">Workshop</Badge>\n<Badge tone="accent">Ao vivo</Badge>\n<Badge tone="warning">Últimas vagas</Badge>`}
        />
      </DocSection>

      <DocSection id="props" title="Props" description="Aceita também todos os atributos de <span>.">
        <PropsTable
          caption="Props do Badge"
          rows={[
            { name: 'tone', type: '"brand" | "accent" | "neutral" | "success" | "warning" | "danger"', defaultValue: '"brand"', description: 'Significado do selo.' },
            { name: 'children', type: 'ReactNode', description: 'Texto curto. Exibido em caixa alta via CSS — escreva em caixa normal.', required: true },
            { name: 'className', type: 'string', description: 'Classes extras, mescladas com tailwind-merge.' },
          ]}
        />
      </DocSection>

      <DocSection id="acessibilidade" title="Acessibilidade">
        <GuidelineList
          items={[
            'Badge não é interativo: não coloque onClick nem use como botão ou filtro.',
            'A cor nunca é a única informação — o texto ("Esgotado") carrega o significado.',
            'Escreva em caixa normal: o uppercase é visual (text-transform), leitores de tela leem a palavra normalmente.',
          ]}
        />
      </DocSection>

      <DocSection id="instalacao" title="Instalação">
        <InstallSnippets component="badge" exportName="Badge" />
      </DocSection>
    </div>
  )
}
