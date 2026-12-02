import { cn } from '@fof-fortaleza/event-ds'

import { getTokens } from '@/lib/docs/tokens'

/**
 * Escopo de tema local. Dark usa [data-theme="dark"] do tokens.css; Light reaplica os valores
 * semânticos de :root (lidos do tokens.css) para funcionar também dentro de uma página escura.
 */
export function ThemeFrame({
  theme,
  label,
  className,
  children,
}: {
  theme: 'light' | 'dark'
  label?: string
  className?: string
  children: React.ReactNode
}) {
  const style = theme === 'light' ? (getTokens().lightScope as React.CSSProperties) : undefined

  return (
    <div
      data-theme={theme}
      style={style}
      className={cn(
        'min-w-0 rounded-lg border border-border-default bg-bg-default p-6 text-text-primary md:p-8',
        className,
      )}
    >
      {label ? <p className="m-0 mb-6 text-label-s text-text-muted">{label}</p> : null}
      {children}
    </div>
  )
}
