import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { ComponentDoc } from '@/components/docs/component-doc'
import { SignupDemo } from '@/components/docs/demos'
import { DocSection } from '@/components/docs/doc-section'
import { GuidelineList } from '@/components/docs/guideline-list'
import { InstallSnippets } from '@/components/docs/install-snippets'
import { InputMatrix } from '@/components/docs/matrices'
import { PageHeader } from '@/components/docs/page-header'
import { PropsTable } from '@/components/docs/props-table'
import { Stage } from '@/components/docs/stage'

export const metadata: Metadata = {
  title: 'Input',
  description: 'Campo de texto do Event DS com label, helper e erro acessível.',
}

export default function InputPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Componente"
        title="Input"
        description="Campo de texto com label real, texto de apoio e estado de erro anunciado para tecnologias assistivas."
      />

      <ComponentDoc
        title="Anatomia e estados"
        paragraphs={[
          'Campo de texto com label e helper. Label/M, campo 44px, padding-x space/3, radius/md, borda border/strong 1px.',
          'State: Default, Focus (borda 2px border/focus), Error (borda feedback/danger/border + helper em feedback/danger/fg, aria-invalid + aria-describedby), Disabled (bg/muted).',
          'Código: <Input label="" helper="" error="" disabled>. Sempre <label for>; placeholder nunca substitui label.',
        ]}
        api={'<Input label helper error disabled />'}
      >
        <InputMatrix showState />
      </ComponentDoc>

      <DocSection
        id="exemplo"
        title="Exemplo interativo"
        description="Envie vazio ou com um e-mail inválido para ver o estado Error. A mensagem substitui o helper e fica ligada ao campo por aria-describedby."
      >
        <Stage>
          <SignupDemo />
        </Stage>
        <CodeBlock
          code={`'use client'\n\nimport { useState } from 'react'\nimport { Button, Input } from '@fof-fortaleza/event-ds'\n\nexport function Inscricao() {\n  const [error, setError] = useState<string>()\n\n  return (\n    <form noValidate onSubmit={(event) => {\n      event.preventDefault()\n      const email = new FormData(event.currentTarget).get('email')\n      setError(String(email).includes('@') ? undefined : 'Informe um e-mail válido.')\n    }}>\n      <Input\n        label="E-mail"\n        name="email"\n        type="email"\n        placeholder="voce@email.com"\n        helper="Enviaremos o ingresso para este e-mail."\n        error={error}\n      />\n      <Button type="submit" variant="accent">Garanta seu ingresso</Button>\n    </form>\n  )\n}`}
        />
      </DocSection>

      <DocSection id="props" title="Props" description="Aceita também todos os atributos de <input> (name, type, value, onChange…). className vai para o <input>.">
        <PropsTable
          caption="Props do Input"
          rows={[
            { name: 'label', type: 'string', description: 'Rótulo visível, ligado ao campo por htmlFor.', required: true },
            { name: 'helper', type: 'string', description: 'Texto de apoio abaixo do campo.' },
            { name: 'error', type: 'string', description: 'Mensagem de erro. Substitui o helper e aplica aria-invalid.' },
            { name: 'disabled', type: 'boolean', defaultValue: 'false', description: 'Desabilita o campo (bg/muted, texto muted).' },
            { name: 'id', type: 'string', defaultValue: 'useId()', description: 'Gerado automaticamente quando omitido.' },
            { name: 'containerClassName', type: 'string', description: 'Classes do wrapper (label + campo + mensagem).' },
          ]}
        />
      </DocSection>

      <DocSection id="acessibilidade" title="Acessibilidade">
        <GuidelineList
          items={[
            'Label sempre visível e associada (<label for>). O placeholder é só um exemplo de formato.',
            'Erro: aria-invalid="true" e aria-describedby apontando para a mensagem — leitores de tela anunciam o problema ao focar o campo.',
            'Foco: borda de 2px em border/focus, sem deslocar o layout.',
            'Fonte de 16px no campo evita o zoom automático no iOS.',
            'Use type e autoComplete corretos (email, tel, name) para facilitar o preenchimento.',
          ]}
        />
      </DocSection>

      <DocSection id="instalacao" title="Instalação">
        <InstallSnippets component="input" exportName="Input" />
      </DocSection>
    </div>
  )
}
