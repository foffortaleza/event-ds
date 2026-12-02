import type { Metadata } from 'next'
import { SessionCard } from '@fof-fortaleza/event-ds'

import { SessionCardDemo } from '@/components/docs/demos'
import { DocSection } from '@/components/docs/doc-section'
import { BadgeMatrix, ButtonMatrix, InputMatrix } from '@/components/docs/matrices'
import { PageHeader } from '@/components/docs/page-header'
import { sessions } from '@/components/docs/sessions'
import { ThemeFrame } from '@/components/docs/theme-frame'

export const metadata: Metadata = {
  title: 'QA visual · Light × Dark',
  description: 'Todos os componentes do Event DS em todos os estados, em Light e Dark.',
}

const themes = [
  { theme: 'light', label: 'Light' },
  { theme: 'dark', label: 'Dark' },
] as const

function Pair({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className={wide ? 'grid gap-6' : 'grid gap-6 2xl:grid-cols-2'}>
      {themes.map(({ theme, label }) => (
        <ThemeFrame key={theme} theme={theme} label={label}>
          {children}
        </ThemeFrame>
      ))}
    </div>
  )
}

export default function DesignSystemQAPage() {
  const [session, longSession] = [sessions[0], sessions[2]]

  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="QA"
        title="Light × Dark"
        description="Todos os componentes em todos os estados, nos dois modos, para revisão visual (item 6 do prompt de handoff). Hover e Focus são forçados com data-force-state — só nesta documentação."
      />

      <DocSection id="button" title="Button" description="4 variants × Default, Hover, Focus, Disabled.">
        <Pair wide>
          <ButtonMatrix />
        </Pair>
      </DocSection>

      <DocSection id="badge" title="Badge" description="6 tones.">
        <Pair>
          <BadgeMatrix showTone />
        </Pair>
      </DocSection>

      <DocSection id="input" title="Input" description="Default, Focus, Error, Disabled.">
        <Pair>
          <InputMatrix showState />
        </Pair>
      </DocSection>

      <DocSection
        id="session-card"
        title="Session Card"
        description="Com ação, sem ação e com conteúdo longo truncado. Em Dark, a sombra dá lugar à borda."
      >
        <Pair wide>
          {session && longSession ? (
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              <SessionCardDemo {...session} />
              <SessionCard {...session} />
              <SessionCardDemo
                {...longSession}
                title="Design Systems na era da inteligência artificial: documentação, handoff e governança quando parte do código é escrita por modelos"
                description="Uma conversa franca sobre o que muda quando a LLM lê o Figma: quais decisões continuam humanas, como revisar componentes gerados, como medir qualidade e o que acontece com o handoff quando o contrato passa a ser o próprio arquivo de tokens."
              />
            </div>
          ) : null}
        </Pair>
      </DocSection>
    </div>
  )
}
