import * as React from 'react'

import { cn } from '../../lib/utils'

/**
 * Input — Figma "Input" (6:68).
 * Label/M, campo 44px, padding-x space/3, radius/md, borda border/strong 1px.
 * Focus: borda 2px border/focus. Error: borda feedback/danger/border + mensagem em
 * feedback/danger/fg (aria-invalid + aria-describedby). Disabled: bg/muted.
 */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Rótulo visível. Obrigatório: o placeholder nunca substitui a label. */
  label: string
  /** Texto de apoio exibido abaixo do campo. */
  helper?: string
  /** Mensagem de erro. Quando presente, substitui o helper e marca o campo como inválido. */
  error?: string
  /** Classes do wrapper (label + campo + mensagem). `className` vai para o `<input>`. */
  containerClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    label,
    helper,
    error,
    disabled,
    id,
    className,
    containerClassName,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = React.useId()
  const inputId = id ?? `eds-input-${generatedId}`
  const message = error || helper
  const messageId = message ? `${inputId}-message` : undefined
  const describedBy = [ariaDescribedBy, messageId].filter(Boolean).join(' ') || undefined

  return (
    <div className={cn('flex flex-col gap-2', containerClassName)}>
      <label
        htmlFor={inputId}
        className={cn('text-label-m', disabled ? 'text-text-muted' : 'text-text-primary')}
      >
        {label}
      </label>
      <input
        {...props}
        ref={ref}
        id={inputId}
        disabled={disabled}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          'h-11 w-full min-w-0 appearance-none rounded-md border border-border-strong bg-bg-default px-3',
          'text-body-m text-text-primary placeholder:text-text-muted transition-colors duration-150',
          'focus:border-border-focus focus:outline-hidden focus:ring-1 focus:ring-inset focus:ring-border-focus',
          'aria-invalid:border-feedback-danger-border aria-invalid:focus:ring-feedback-danger-border',
          'disabled:cursor-not-allowed disabled:border-border-default disabled:bg-bg-muted disabled:text-text-muted',
          className,
        )}
      />
      {message ? (
        <p
          id={messageId}
          className={cn(
            'm-0 text-body-s',
            error ? 'text-feedback-danger-fg' : 'text-text-muted',
          )}
        >
          {message}
        </p>
      ) : null}
    </div>
  )
})

export { Input }
