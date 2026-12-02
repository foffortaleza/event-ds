import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { expectNoAxeViolations } from '../../test/axe'
import { Badge } from './badge'

afterEach(cleanup)

describe('Badge', () => {
  it('renderiza <span> com tone brand por padrão', () => {
    render(<Badge>Workshop</Badge>)
    const badge = screen.getByText('Workshop')
    expect(badge.tagName).toBe('SPAN')
    expect(badge.className).toContain('bg-brand-subtle')
    expect(badge.className).toContain('text-label-s')
  })

  it.each([
    ['accent', 'bg-accent-default'],
    ['neutral', 'bg-bg-muted'],
    ['success', 'bg-feedback-success-bg'],
    ['warning', 'bg-feedback-warning-bg'],
    ['danger', 'bg-feedback-danger-bg'],
  ] as const)('aplica o tone %s', (tone, expectedClass) => {
    render(<Badge tone={tone}>Status</Badge>)
    expect(screen.getByText('Status').className).toContain(expectedClass)
  })

  it('não tem violações de acessibilidade', async () => {
    const { container } = render(<Badge tone="danger">Esgotado</Badge>)
    await expectNoAxeViolations(container)
  })
})
