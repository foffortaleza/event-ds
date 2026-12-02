import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { expectNoAxeViolations } from '../../test/axe'
import { Input } from './input'

afterEach(cleanup)

describe('Input', () => {
  it('associa a label ao campo e o helper via aria-describedby', () => {
    render(<Input label="E-mail" helper="Enviaremos o ingresso para este e-mail." />)
    const input = screen.getByLabelText('E-mail')
    const describedBy = input.getAttribute('aria-describedby')
    expect(describedBy).toBeTruthy()
    expect(document.getElementById(describedBy ?? '')?.textContent).toBe(
      'Enviaremos o ingresso para este e-mail.',
    )
    expect(input.hasAttribute('aria-invalid')).toBe(false)
  })

  it('no erro, substitui o helper, aplica aria-invalid e anuncia a mensagem', () => {
    render(<Input label="E-mail" helper="Ajuda" error="Informe um e-mail válido." />)
    const input = screen.getByLabelText('E-mail')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    const message = document.getElementById(input.getAttribute('aria-describedby') ?? '')
    expect(message?.textContent).toBe('Informe um e-mail válido.')
    expect(message?.className).toContain('text-feedback-danger-fg')
    expect(screen.queryByText('Ajuda')).toBeNull()
  })

  it('preserva aria-describedby recebido e usa o id informado', () => {
    render(<Input id="email" label="E-mail" helper="Ajuda" aria-describedby="dica" />)
    const input = screen.getByLabelText('E-mail')
    expect(input.id).toBe('email')
    expect(input.getAttribute('aria-describedby')).toBe('dica email-message')
  })

  it('desabilitado', () => {
    render(<Input label="E-mail" disabled />)
    expect(screen.getByLabelText('E-mail').hasAttribute('disabled')).toBe(true)
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <div>
        <Input label="Nome" />
        <Input label="E-mail" error="Informe um e-mail válido." />
      </div>,
    )
    await expectNoAxeViolations(container)
  })
})
