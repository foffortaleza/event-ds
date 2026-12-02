import { describe, expect, it } from 'vitest'

import { cn } from './utils'

describe('cn', () => {
  it('mantém tipografia nomeada junto com cor de texto', () => {
    expect(cn('text-label-m', 'text-text-primary')).toBe('text-label-m text-text-primary')
  })

  it('resolve conflito entre estilos tipográficos (o último vence)', () => {
    expect(cn('text-body-s text-text-secondary', 'text-label-m')).toBe('text-text-secondary text-label-m')
  })

  it('resolve conflito de cor de fundo', () => {
    expect(cn('bg-brand-default', false, 'bg-bg-muted')).toBe('bg-bg-muted')
  })
})
