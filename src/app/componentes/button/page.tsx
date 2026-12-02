import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@fof-fortaleza/event-ds'

import { CodeBlock } from '@/components/docs/code-block'
import { ComponentDoc } from '@/components/docs/component-doc'
import { DocSection } from '@/components/docs/doc-section'
import { GuidelineList } from '@/components/docs/guideline-list'
import { InstallSnippets } from '@/components/docs/install-snippets'
import { ButtonMatrix } from '@/components/docs/matrices'
import { PageHeader } from '@/components/docs/page-header'
import { PropsTable } from '@/components/docs/props-table'
import { Stage } from '@/components/docs/stage'

export const metadata: Metadata = {
  title: 'Button',
  description: 'Botão de ação do Event DS: Primary, Secondary, Accent e Ghost.',
}

export default function ButtonPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Componente"
        title="Button"
        description="Botão de ação. Usa <button> nativo e vira <a> (ou <Link>) com asChild quando a ação navega."
      />

      <ComponentDoc
        title="Anatomia e estados"
        paragraphs={[
          'Botão de ação. Altura 44px, padding space/5 × space/3, radius/md, texto Label/M.',
          'Variant: Primary (1 por tela, ação principal), Secondary (ações de apoio), Accent (CTA de destaque do evento, ex.: "Garanta seu ingresso"), Ghost (ações terciárias/links).',
          'State: Default, Hover, Focus (anel 2px border/focus, offset 2px), Disabled (bg/muted + text/muted, cursor not-allowed, aria-disabled).',
          'Código: <Button variant="primary|secondary|accent|ghost" disabled>. Usar <button> nativo; <a> quando navega.',
        ]}
        api={'<Button variant="primary|secondary|accent|ghost" disabled />'}
      >
        <ButtonMatrix />
      </ComponentDoc>

      <DocSection id="exemplos" title="Exemplos" description="Uma ação Primary por tela. Accent é reservado para o CTA do evento.">
        <Stage className="flex flex-wrap items-center gap-4">
          <Button>Inscreva-se</Button>
          <Button variant="accent">Garanta seu ingresso</Button>
          <Button variant="secondary">Ver programação</Button>
          <Button variant="ghost">Saiba mais</Button>
          <Button asChild variant="secondary">
            <Link href="/componentes/session-card/">Ver agenda (link)</Link>
          </Button>
        </Stage>
        <CodeBlock
          code={`import Link from 'next/link'\nimport { Button } from '@fof-fortaleza/event-ds'\n\n<Button>Inscreva-se</Button>\n<Button variant="accent">Garanta seu ingresso</Button>\n<Button variant="secondary">Ver programação</Button>\n<Button variant="ghost">Saiba mais</Button>\n\n{/* Navegação: o filho vira o elemento renderizado */}\n<Button asChild variant="secondary">\n  <Link href="/agenda">Ver agenda</Link>\n</Button>`}
        />
      </DocSection>

      <DocSection id="props" title="Props" description="Aceita também todos os atributos de <button> (onClick, form, name…).">
        <PropsTable
          caption="Props do Button"
          rows={[
            { name: 'variant', type: '"primary" | "secondary" | "accent" | "ghost"', defaultValue: '"primary"', description: 'Hierarquia visual da ação.' },
            { name: 'asChild', type: 'boolean', defaultValue: 'false', description: 'Renderiza o filho (ex.: <a>, <Link>) com os estilos do botão. Use quando a ação navega.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Desabilita e aplica aria-disabled. Com asChild, remove do Tab e bloqueia o ponteiro.' },
            { name: 'type', type: '"button" | "submit" | "reset"', defaultValue: '"button"', description: 'Padrão "button" para não enviar formulários por acidente.' },
            { name: 'className', type: 'string', description: 'Classes extras, mescladas com tailwind-merge (ex.: w-full).' },
          ]}
        />
      </DocSection>

      <DocSection id="acessibilidade" title="Acessibilidade">
        <GuidelineList
          items={[
            'Foco visível sempre: outline 2px var(--color-border-focus) com offset 2px, só no foco por teclado (:focus-visible).',
            'Altura mínima de 44px em todos os variants (alvo de toque).',
            'Use <button> para ações e <a>/<Link> (asChild) para navegação — nunca um <div> clicável.',
            'Disabled aplica disabled nativo e aria-disabled="true". Prefira explicar por que a ação está indisponível.',
            'Texto do botão descreve a ação ("Garanta seu ingresso"), não "Clique aqui".',
          ]}
        />
      </DocSection>

      <DocSection id="instalacao" title="Instalação">
        <InstallSnippets component="button" exportName="Button" />
      </DocSection>
    </div>
  )
}
