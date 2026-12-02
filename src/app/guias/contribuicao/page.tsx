import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { PageHeader } from '@/components/docs/page-header'
import { tokenGaps } from '@/lib/docs/handoff'

export const metadata: Metadata = {
  title: 'Contribuição',
  description: 'Fluxo de contribuição do Event DS: do Figma ao npm.',
}

const steps = [
  { title: '1 · Começa no Figma', body: 'Mudança de token ou componente nasce no arquivo Event DS: variável, estilo ou descrição do componente.' },
  { title: '2 · Branch e código', body: 'Atualize packages/event-ds (tokens.css copiado do frame de handoff, componentes em src/components/ui) e a documentação em src/app.' },
  { title: '3 · Changeset', body: 'Rode pnpm changeset e descreva a mudança: patch (correção), minor (novo componente/variant) ou major (quebra de API).' },
  { title: '4 · Pull request', body: 'O CI roda lint de tokens, typecheck, testes e os builds. A checklist do PR repete a Definição de pronto do handoff.' },
  { title: '5 · Release', body: 'No merge, o Changesets abre o PR "Version Packages". Ao mesclá-lo, o GitHub Actions publica no npm com provenance.' },
  { title: '6 · Docs', body: 'Publique o site pelo botão Publish do Figma Make para atualizar a documentação e o registro shadcn.' },
]

const scripts = [
  { command: 'pnpm dev', description: 'Site de documentação com hot reload (o Make já mantém rodando).' },
  { command: 'pnpm lint:tokens', description: 'Falha se encontrar hex, px arbitrário ou primitivas em componentes.' },
  { command: 'pnpm typecheck', description: 'TypeScript do site e do pacote.' },
  { command: 'pnpm test', description: 'Testes do pacote (Vitest + Testing Library + axe).' },
  { command: 'pnpm build:lib', description: 'Gera dist/ do pacote: JS, tipos, tokens.css, theme.css e styles.css.' },
  { command: 'pnpm build', description: 'Gera o registro shadcn (public/r) e o site estático (out/).' },
  { command: 'pnpm changeset', description: 'Registra a mudança para o próximo release.' },
]

export default function ContribuicaoPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Começar"
        title="Contribuição"
        description="O Figma é a fonte da verdade e o GitHub é onde ela vira código versionado. Toda mudança passa por pull request, CI e changeset."
      />

      <DocSection id="fluxo" title="Fluxo">
        <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-2 2xl:grid-cols-3">
          {steps.map((step) => (
            <li key={step.title} className="flex flex-col gap-2 rounded-lg bg-bg-subtle p-6">
              <p className="m-0 text-label-m text-text-brand">{step.title}</p>
              <p className="m-0 text-body-s text-text-secondary">{step.body}</p>
            </li>
          ))}
        </ol>
      </DocSection>

      <DocSection id="scripts" title="Scripts">
        <div className="overflow-x-auto rounded-lg border border-border-default">
          <table className="w-full min-w-[36rem] border-collapse text-left">
            <caption className="sr-only">Scripts do repositório</caption>
            <thead className="bg-bg-subtle">
              <tr>
                {['Comando', 'O que faz'].map((heading) => (
                  <th key={heading} scope="col" className="px-5 py-2.5 text-label-s text-text-muted">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {scripts.map((script) => (
                <tr key={script.command} className="border-t border-border-default">
                  <th scope="row" className="px-5 py-3">
                    <code className="whitespace-nowrap text-mono-s text-text-brand">{script.command}</code>
                  </th>
                  <td className="px-5 py-3 text-body-s text-text-secondary">{script.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <CodeBlock
          lang="bash"
          title="Novo release"
          code={`git switch -c feat/badge-info\n# … altere o pacote e a documentação …\npnpm lint:tokens && pnpm typecheck && pnpm test\npnpm changeset          # escolha minor e descreva a mudança\ngit commit -am "feat(badge): adiciona tone info"\ngit push -u origin feat/badge-info`}
        />
      </DocSection>

      <DocSection
        id="lacunas"
        title="Lacunas de token"
        description="Regra 7 do handoff: se faltar token, liste a lacuna em vez de inventar valor. Estas são as lacunas atuais — use o template de issue “Lacuna de token” para novas."
      >
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {tokenGaps.map((gap) => (
            <li key={gap.title} className="flex flex-col gap-2 rounded-lg border border-border-default p-6">
              <p className="m-0 text-label-m text-text-primary">{gap.title}</p>
              <p className="m-0 text-body-s text-text-secondary">{gap.body}</p>
            </li>
          ))}
        </ul>
      </DocSection>
    </div>
  )
}
