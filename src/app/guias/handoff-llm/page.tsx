import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'
import { handoffPrompt, handoffRules, handoffTypography } from '@/lib/docs/handoff'
import { readTokensCss } from '@/lib/docs/tokens'

export const metadata: Metadata = {
  title: 'Handoff para LLM',
  description: 'Contrato de implementação do Event DS para LLMs: regras, prompt e tokens.',
}

export default function HandoffPage() {
  const tokensCss = readTokensCss()

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Começar"
        title="Handoff para LLM"
        description="Contrato de implementação. Copie o prompt e o CSS abaixo para a LLM que vai gerar o código, ou deixe que ela leia o frame via Figma MCP (get_variable_defs / get_design_context)."
      />

      <DocSection id="regras" title="Regras">
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2 2xl:grid-cols-4">
          {handoffRules.map((rule) => (
            <li key={rule.title} className="flex flex-col gap-2 rounded-lg bg-bg-subtle p-6">
              <p className="m-0 text-label-m text-text-brand">{rule.title}</p>
              <p className="m-0 text-body-s text-text-secondary">{rule.body}</p>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="prompt"
        title="Prompt de implementação"
        description="Este repositório é a execução deste prompt: tokens em packages/event-ds/src/styles, componentes em src/components/ui e a página /design-system."
      >
        <div className="grid gap-6 2xl:grid-cols-2">
          <CodeBlock lang="bash" title="Prompt de implementação" code={handoffPrompt} />
          <CodeBlock lang="css" title="Typography · CSS" code={handoffTypography} />
        </div>
      </DocSection>

      <DocSection
        id="tokens"
        title="tokens.css"
        description="Gerado das variáveis do Figma e publicado em @fof-fortaleza/event-ds/tokens.css. Este bloco é lido do arquivo do pacote no build."
      >
        <CodeBlock lang="css" title="Tokens · tokens.css" code={tokensCss} />
      </DocSection>
    </div>
  )
}
