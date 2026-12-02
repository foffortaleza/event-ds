import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/utils'

/**
 * Badge — Figma "Badge" (6:47).
 * Selo informativo (não clicável). Label/S em caixa alta, padding space/3 × space/1, radius/full.
 */
const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-label-s',
  {
    variants: {
      tone: {
        /** Tipo de sessão (ex.: Workshop). */
        brand: 'bg-brand-subtle text-text-brand',
        /** Ao vivo / destaque. */
        accent: 'bg-accent-default text-text-on-accent',
        /** Formato (ex.: Online). */
        neutral: 'bg-bg-muted text-text-secondary',
        /** Confirmado. */
        success: 'bg-feedback-success-bg text-feedback-success-fg',
        /** Últimas vagas. */
        warning: 'bg-feedback-warning-bg text-feedback-warning-fg',
        /** Esgotado. */
        danger: 'bg-feedback-danger-bg text-feedback-danger-fg',
      },
    },
    defaultVariants: {
      tone: 'brand',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, tone, ...props },
  ref,
) {
  return <span ref={ref} className={cn(badgeVariants({ tone }), className)} {...props} />
})

export { Badge, badgeVariants }
