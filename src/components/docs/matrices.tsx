import { Badge, Button, Input, type BadgeProps, type ButtonProps } from '@fof-fortaleza/event-ds'

type ButtonVariant = NonNullable<ButtonProps['variant']>
type BadgeTone = NonNullable<BadgeProps['tone']>

const buttonVariants: ButtonVariant[] = ['primary', 'secondary', 'accent', 'ghost']

const buttonStates = [
  { key: 'default', label: 'Default' },
  { key: 'hover', label: 'Hover' },
  { key: 'focus', label: 'Focus' },
  { key: 'disabled', label: 'Disabled' },
] as const

/** Button: 4 variants × 4 estados (Figma 6:34). Hover e Focus são forçados com data-force-state. */
export function ButtonMatrix({ label = 'Inscreva-se' }: { label?: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="-mx-3 border-separate border-spacing-x-3 border-spacing-y-3">
        <caption className="sr-only">Variantes e estados do Button</caption>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Variant</span>
            </th>
            {buttonStates.map((state) => (
              <th key={state.key} scope="col" className="text-left text-label-s text-text-muted">
                {state.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {buttonVariants.map((variant) => (
            <tr key={variant}>
              <th scope="row" className="pr-3 text-left text-mono-s text-text-muted">
                {variant}
              </th>
              {buttonStates.map((state) => (
                <td key={state.key}>
                  <Button
                    variant={variant}
                    disabled={state.key === 'disabled'}
                    data-force-state={
                      state.key === 'hover' || state.key === 'focus' ? state.key : undefined
                    }
                  >
                    {label}
                  </Button>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export const badgeExamples: Array<{ tone: BadgeTone; label: string; usage: string }> = [
  { tone: 'brand', label: 'Workshop', usage: 'Tipo de sessão' },
  { tone: 'accent', label: 'Ao vivo', usage: 'Ao vivo / destaque' },
  { tone: 'neutral', label: 'Online', usage: 'Formato' },
  { tone: 'success', label: 'Confirmado', usage: 'Confirmado' },
  { tone: 'warning', label: 'Últimas vagas', usage: 'Últimas vagas' },
  { tone: 'danger', label: 'Esgotado', usage: 'Esgotado' },
]

/** Badge: 6 tones (Figma 6:47). */
export function BadgeMatrix({ showTone = false }: { showTone?: boolean }) {
  return (
    <ul className="m-0 flex list-none flex-wrap items-start gap-4 p-0">
      {badgeExamples.map((example) => (
        <li key={example.tone} className="flex flex-col items-start gap-2">
          <Badge tone={example.tone}>{example.label}</Badge>
          {showTone ? <span className="text-mono-s text-text-muted">{example.tone}</span> : null}
        </li>
      ))}
    </ul>
  )
}

/** Input: Default, Focus, Error, Disabled (Figma 6:68). */
export function InputMatrix({ showState = false }: { showState?: boolean }) {
  const helper = 'Enviaremos o ingresso para este e-mail.'
  const states = [
    { key: 'default', node: <Input label="E-mail" type="email" placeholder="voce@email.com" helper={helper} /> },
    {
      key: 'focus',
      node: (
        <Input
          label="E-mail"
          type="email"
          defaultValue="voce@email.com"
          helper={helper}
          data-force-state="focus"
        />
      ),
    },
    {
      key: 'error',
      node: (
        <Input label="E-mail" type="email" placeholder="voce@email.com" error="Informe um e-mail válido." />
      ),
    },
    {
      key: 'disabled',
      node: <Input label="E-mail" type="email" placeholder="voce@email.com" helper={helper} disabled />,
    },
  ]

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {states.map((state) => (
        <div key={state.key} className="flex w-full max-w-80 flex-col gap-3">
          {showState ? <span className="text-mono-s text-text-muted">{state.key}</span> : null}
          {state.node}
        </div>
      ))}
    </div>
  )
}
