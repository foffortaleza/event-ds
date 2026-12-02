import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { expectNoAxeViolations } from '../../test/axe'
import { Button } from './button'

afterEach(cleanup)

describe('Button', () => {
  it('renderiza <button type="button"> com o variant primary por padrão', () => {
    render(<Button>Inscreva-se</Button>)
    const button = screen.getByRole('button', { name: 'Inscreva-se' })
    expect(button.tagName).toBe('BUTTON')
    expect(button.getAttribute('type')).toBe('button')
    expect(button.className).toContain('bg-brand-default')
    expect(button.className).toContain('min-h-11')
  })

  it.each([
    ['secondary', 'border-border-strong'],
    ['accent', 'bg-accent-default'],
    ['ghost', 'text-text-brand'],
  ] as const)('aplica o variant %s', (variant, expectedClass) => {
    render(<Button variant={variant}>Ação</Button>)
    expect(screen.getByRole('button').className).toContain(expectedClass)
  })

  it('chama onClick e não chama quando desabilitado', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    const { rerender } = render(<Button onClick={onClick}>Enviar</Button>)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)

    rerender(
      <Button onClick={onClick} disabled>
        Enviar
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button.hasAttribute('disabled')).toBe(true)
    expect(button.getAttribute('aria-disabled')).toBe('true')
    await user.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('com asChild renderiza o filho (link) com os estilos do botão', () => {
    render(
      <Button asChild variant="secondary">
        <a href="/agenda">Ver agenda</a>
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Ver agenda' })
    expect(link.getAttribute('href')).toBe('/agenda')
    expect(link.className).toContain('border-border-strong')
  })

  it('link desabilitado sai do Tab e anuncia aria-disabled', () => {
    render(
      <Button asChild disabled>
        <a href="/agenda">Ver agenda</a>
      </Button>,
    )
    const link = screen.getByRole('link')
    expect(link.getAttribute('aria-disabled')).toBe('true')
    expect(link.getAttribute('tabindex')).toBe('-1')
    expect(link.className).toContain('pointer-events-none')
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(
      <div>
        <Button>Inscreva-se</Button>
        <Button variant="accent" disabled>
          Esgotado
        </Button>
      </div>,
    )
    await expectNoAxeViolations(container)
  })
})
