import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { ComponentDoc } from '@/components/docs/component-doc'
import { AgendaDemo, SessionCardDemo } from '@/components/docs/demos'
import { DocSection } from '@/components/docs/doc-section'
import { GuidelineList } from '@/components/docs/guideline-list'
import { InstallSnippets } from '@/components/docs/install-snippets'
import { PageHeader } from '@/components/docs/page-header'
import { PropsTable } from '@/components/docs/props-table'
import { sessions } from '@/components/docs/sessions'
import { Stage } from '@/components/docs/stage'

export const metadata: Metadata = {
  title: 'Session Card',
  description: 'Card de sessão da agenda do evento.',
}

export default function SessionCardPage() {
  const [featured] = sessions

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Componente"
        title="Session Card"
        description="Card de sessão da agenda: tipo, horário, título, descrição, palestrante e a ação de adicionar à agenda."
      />

      <ComponentDoc
        title="Anatomia"
        paragraphs={[
          'Card de sessão da agenda (palestra/workshop). Composição: Badge (tipo) + horário Mono/S, título Heading/H3 (máx. 2 linhas), descrição Body/S (máx. 3 linhas), palestrante (avatar 40px radius/full + nome Label/M + cargo Body/S) e Button Secondary full-width.',
          'Tokens: surface/card, border/default 1px, radius/lg, padding space/6, gap space/4, Shadow/md (em Dark, apenas borda).',
          'Código: <SessionCard type title description time speaker={{name, role, avatarUrl}} onAddToAgenda />. Elemento <article>; grid 3 colunas ≥1024px, 2 ≥640px, 1 em mobile.',
        ]}
        api="<SessionCard type title description time speaker onAddToAgenda />"
      >
        {featured ? <SessionCardDemo {...featured} className="max-w-96" /> : null}
      </ComponentDoc>

      <DocSection
        id="agenda"
        title="Agenda"
        description="Grid responsivo: 1 coluna no mobile, 2 a partir de 640px, 3 a partir de 1024px. Títulos e descrições longos são truncados em 2 e 3 linhas."
      >
        <Stage>
          <AgendaDemo />
        </Stage>
        <CodeBlock
          code={`'use client'\n\nimport { SessionCard } from '@fof-fortaleza/event-ds'\n\n<div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">\n  {sessoes.map((sessao) => (\n    <SessionCard\n      key={sessao.id}\n      type="Workshop"\n      time="09:30 — 10:15 · Sala 2"\n      title={sessao.titulo}\n      description={sessao.resumo}\n      speaker={{ name: 'Ana Souza', role: 'Head de Design Ops', avatarUrl: sessao.foto }}\n      onAddToAgenda={() => adicionar(sessao.id)}\n    />\n  ))}\n</div>`}
        />
      </DocSection>

      <DocSection id="props" title="Props" description="Aceita também os atributos de <article>.">
        <PropsTable
          caption="Props do SessionCard"
          rows={[
            { name: 'type', type: 'string', description: 'Tipo da sessão, exibido no Badge brand (Workshop, Palestra…).', required: true },
            { name: 'title', type: 'string', description: 'Título, até 2 linhas.', required: true },
            { name: 'description', type: 'string', description: 'Resumo, até 3 linhas.', required: true },
            { name: 'time', type: 'string', description: 'Horário e local (Mono/S).', required: true },
            { name: 'speaker', type: '{ name: string; role: string; avatarUrl?: string }', description: 'Palestrante. Sem avatarUrl, o avatar mostra as iniciais.', required: true },
            { name: 'onAddToAgenda', type: '() => void', description: 'Ação do botão. Sem ela, o botão não aparece.' },
            { name: 'addToAgendaLabel', type: 'string', defaultValue: '"Adicionar à agenda"', description: 'Texto do botão (ex.: estado "Adicionado").' },
          ]}
        />
      </DocSection>

      <DocSection id="acessibilidade" title="Acessibilidade">
        <GuidelineList
          items={[
            'Cada card é um <article> com título <h3>; em uma página de agenda, use um <h2> para o dia ou trilha.',
            'O avatar é decorativo (aria-hidden): o nome do palestrante já está em texto ao lado.',
            'O botão é a única ação do card: não transforme o card inteiro em link junto com o botão.',
            'Ao trocar o texto do botão (Adicionar → Adicionado), o novo rótulo é lido quando o foco está nele.',
          ]}
        />
      </DocSection>

      <DocSection id="instalacao" title="Instalação">
        <InstallSnippets component="session-card" exportName="SessionCard" />
      </DocSection>
    </div>
  )
}
