import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { expectNoAxeViolations } from '../../test/axe'
import { SessionCard } from './session-card'

afterEach(cleanup)

const session = {
  type: 'Workshop',
  time: '09:30 — 10:15 · Sala 2',
  title: 'Design Ops na prática: escalando times de produto',
  description: 'Como estruturar rituais, métricas e governança.',
  speaker: { name: 'Ana Souza', role: 'Head de Design Ops' },
}

describe('SessionCard', () => {
  it('renderiza <article> com título, tipo, horário e iniciais do palestrante', () => {
    render(<SessionCard {...session} />)
    expect(screen.getByRole('article')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 3, name: session.title })).toBeTruthy()
    expect(screen.getByText('Workshop')).toBeTruthy()
    expect(screen.getByText(session.time)).toBeTruthy()
    expect(screen.getByText('AS')).toBeTruthy()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('mostra a foto quando há avatarUrl', () => {
    const { container } = render(
      <SessionCard {...session} speaker={{ ...session.speaker, avatarUrl: '/ana.jpg' }} />,
    )
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/ana.jpg')
    expect(screen.queryByText('AS')).toBeNull()
  })

  it('chama onAddToAgenda pelo teclado', async () => {
    const user = userEvent.setup()
    const onAddToAgenda = vi.fn()
    render(<SessionCard {...session} onAddToAgenda={onAddToAgenda} />)
    await user.tab()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Adicionar à agenda' }))
    await user.keyboard('{Enter}')
    await user.keyboard(' ')
    expect(onAddToAgenda).toHaveBeenCalledTimes(2)
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<SessionCard {...session} onAddToAgenda={() => {}} />)
    await expectNoAxeViolations(container)
  })
})
