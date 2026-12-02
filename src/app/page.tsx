import Link from 'next/link'
import { Badge, buttonVariants, cn } from '@fof-fortaleza/event-ds'

import { Hero } from '@/components/docs/brand/hero'
import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { ThemePreview } from '@/components/docs/theme-preview'
import { site } from '@/lib/docs/site'

/** Figma › Como usar (4:8). */
const principles = [
  {
    title: '01 · Tokens primeiro',
    body: 'Nunca use hex ou px soltos. Cores vêm da coleção Color (semântica), espaços e raios da coleção Dimension. Primitivas são privadas: só servem de alias.',
  },
  {
    title: '02 · Light & Dark',
    body: 'A coleção Color tem os modos Light e Dark. O código troca o tema via [data-theme="dark"] no <html>; componentes não mudam, só as variáveis.',
  },
  {
    title: '03 · Grid de 4px',
    body: 'Todo espaçamento é múltiplo de 4 (space/1 = 4px). Layout: container máx. 1200px, 12 colunas, gutter 24px (desktop) / 16px (mobile).',
  },
  {
    title: '04 · Acessibilidade',
    body: 'Contraste mínimo AA (4.5:1 texto, 3:1 UI). Foco visível sempre: anel 2px border/focus com offset 2px. Alvos de toque ≥ 44px.',
  },
]

const foundations = [
  { href: '/fundamentos/cores/', title: 'Cores', body: 'Primitivas privadas e 27 tokens semânticos com Light e Dark.' },
  { href: '/fundamentos/tipografia/', title: 'Tipografia', body: 'Space Grotesk, Inter e JetBrains Mono em 11 estilos nomeados.' },
  { href: '/fundamentos/espacamento/', title: 'Espaçamento', body: 'Escala de 4px compatível com o Tailwind: p-4 = space/4.' },
  { href: '/fundamentos/raios-e-sombras/', title: 'Raios & sombras', body: 'Seis raios e três sombras. Em Dark, borda no lugar de sombra.' },
]

function ComponentPreview({ name }: { name: 'button' | 'badge' | 'input' | 'session-card' }) {
  // Prévias estáticas (sem elementos interativos dentro do link).
  switch (name) {
    case 'button':
      return (
        <span className="flex flex-wrap gap-3">
          <span className={buttonVariants({ variant: 'primary' })}>Inscreva-se</span>
          <span className={buttonVariants({ variant: 'accent' })}>Ao vivo</span>
        </span>
      )
    case 'badge':
      return (
        <span className="flex flex-wrap gap-2">
          <Badge tone="brand">Workshop</Badge>
          <Badge tone="success">Confirmado</Badge>
          <Badge tone="danger">Esgotado</Badge>
        </span>
      )
    case 'input':
      return (
        <span className="flex w-full max-w-64 flex-col gap-2">
          <span className="text-label-m text-text-primary">E-mail</span>
          <span className="flex h-11 items-center rounded-md border border-border-strong bg-bg-default px-3 text-body-m text-text-muted">
            voce@email.com
          </span>
        </span>
      )
    case 'session-card':
      return (
        <span className="flex w-full max-w-64 flex-col gap-3 rounded-lg border border-border-default bg-surface-card p-4 shadow-md dark:shadow-none">
          <span className="flex items-center justify-between gap-2">
            <Badge tone="brand">Workshop</Badge>
            <span className="text-mono-s text-text-muted">09:30</span>
          </span>
          <span className="text-label-m text-text-primary">Design Ops na prática</span>
        </span>
      )
  }
}

const components = [
  { href: '/componentes/button/', name: 'button', title: 'Button', body: 'Primary, Secondary, Accent e Ghost, com Hover, Focus e Disabled.' },
  { href: '/componentes/badge/', name: 'badge', title: 'Badge', body: 'Selo informativo em seis tons, de Workshop a Esgotado.' },
  { href: '/componentes/input/', name: 'input', title: 'Input', body: 'Campo com label real, helper e estado de erro acessível.' },
  { href: '/componentes/session-card/', name: 'session-card', title: 'Session Card', body: 'Card da agenda: tipo, horário, palestrante e ação.' },
] as const

const cardLink =
  'group flex flex-col gap-4 rounded-lg border border-border-default bg-surface-card p-6 text-text-primary no-underline transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus'

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      <Hero />

      <section aria-label="Como usar">
        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 2xl:grid-cols-4">
          {principles.map((principle) => (
            <li key={principle.title} className="flex flex-col gap-2 rounded-lg bg-bg-subtle p-6">
              <p className="m-0 text-label-m text-text-brand">{principle.title}</p>
              <p className="m-0 text-body-s text-text-secondary">{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <DocSection
        id="comece"
        title="Comece em três passos"
        description="Instale o pacote, importe os tokens no CSS global e use os componentes. Funciona com Next.js, Vite ou qualquer app React com Tailwind CSS v4."
      >
        <div className="grid gap-6 xl:grid-cols-3">
          <CodeBlock lang="bash" title="1 · Instalar" code={`pnpm add ${site.packageName}`} />
          <CodeBlock
            lang="css"
            title="2 · globals.css"
            code={`@import "tailwindcss";\n@import "${site.packageName}/tokens.css";\n@import "${site.packageName}/theme.css";`}
          />
          <CodeBlock
            lang="tsx"
            title="3 · Usar"
            code={`import { Button } from '${site.packageName}'\n\n<Button variant="accent">\n  Garanta seu ingresso\n</Button>`}
          />
        </div>
        <p className="m-0 text-body-s text-text-secondary">
          Detalhes, CSS pré-compilado e registro shadcn em{' '}
          <Link href="/guias/instalacao/" className="text-label-m text-text-brand underline-offset-4 hover:underline">
            Instalação
          </Link>
          .
        </p>
      </DocSection>

      <DocSection id="fundamentos" title="Fundamentos" description="Os valores que os componentes consomem, lidos direto do tokens.css do pacote.">
        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 2xl:grid-cols-4">
          {foundations.map((item) => (
            <li key={item.href} className="flex">
              <Link href={item.href} className={cn(cardLink, 'w-full')}>
                <span className="text-h3">{item.title}</span>
                <span className="text-body-s text-text-secondary">{item.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection id="componentes" title="Componentes" description="Base enxuta, 100% ligada a tokens. Cada página traz anatomia, estados, props, acessibilidade e código.">
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {components.map((item) => (
            <li key={item.href} className="flex">
              <Link href={item.href} className={cn(cardLink, 'w-full')}>
                <span aria-hidden="true" className="flex min-h-36 items-center rounded-md bg-bg-subtle p-6">
                  <ComponentPreview name={item.name} />
                </span>
                <span className="text-h3">{item.title}</span>
                <span className="text-body-s text-text-secondary">{item.body}</span>
              </Link>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection
        id="tema"
        title="Light & Dark"
        description='Os componentes não conhecem o tema: só consomem tokens semânticos. Troque o modo no topo da página ou compare lado a lado.'
      >
        <ThemePreview />
      </DocSection>
    </div>
  )
}
