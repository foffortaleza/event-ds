import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '../../lib/utils'

/**
 * Button — Figma "Button" (6:34).
 * Altura 44px, padding space/5 × space/3, radius/md, texto Label/M.
 * Foco: anel 2px border/focus com offset 2px. Disabled: bg/muted + text/muted.
 */
const buttonVariants = cva(
  [
    'inline-flex min-h-11 shrink-0 cursor-pointer select-none items-center justify-center gap-2',
    'whitespace-nowrap rounded-md border border-transparent px-5 py-3 text-label-m no-underline',
    'transition-colors duration-150',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus',
    'disabled:cursor-not-allowed aria-disabled:cursor-not-allowed',
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-brand-default text-text-on-brand hover:bg-brand-hover',
          'disabled:bg-bg-muted disabled:text-text-muted',
          'aria-disabled:bg-bg-muted aria-disabled:text-text-muted',
        ],
        secondary: [
          'border-border-strong bg-transparent text-text-primary hover:bg-bg-subtle',
          'disabled:border-transparent disabled:bg-bg-muted disabled:text-text-muted',
          'aria-disabled:border-transparent aria-disabled:bg-bg-muted aria-disabled:text-text-muted',
        ],
        accent: [
          'bg-accent-default text-text-on-accent hover:bg-accent-hover',
          'disabled:bg-bg-muted disabled:text-text-muted',
          'aria-disabled:bg-bg-muted aria-disabled:text-text-muted',
        ],
        ghost: [
          'bg-transparent text-text-brand hover:bg-brand-subtle',
          'disabled:bg-transparent disabled:text-text-muted',
          'aria-disabled:bg-transparent aria-disabled:text-text-muted',
        ],
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Renderiza o filho (ex.: `<a>` ou `<Link>`) com os estilos do botão.
   * Use quando a ação navega para outra página.
   */
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, asChild = false, disabled, type, tabIndex, ...props },
  ref,
) {
  if (asChild) {
    // Links não suportam `disabled`: anuncia via aria-disabled e bloqueia foco e ponteiro.
    // Sem handlers criados aqui, o Button continua renderizável em Server Components.
    return (
      <Slot
        {...props}
        ref={ref}
        className={cn(buttonVariants({ variant }), disabled && 'pointer-events-none', className)}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : tabIndex}
      />
    )
  }

  return (
    <button
      {...props}
      ref={ref}
      type={type ?? 'button'}
      className={cn(buttonVariants({ variant }), className)}
      disabled={disabled}
      aria-disabled={disabled || undefined}
      tabIndex={tabIndex}
    />
  )
})

export { Button, buttonVariants }
