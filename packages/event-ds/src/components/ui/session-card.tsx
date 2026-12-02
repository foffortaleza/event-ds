import * as React from 'react'

import { cn } from '../../lib/utils'
import { Badge } from './badge'
import { Button } from './button'

export interface SessionCardSpeaker {
  name: string
  role: string
  /** Foto do palestrante. Sem ela, o avatar mostra as iniciais do nome. */
  avatarUrl?: string
}

export interface SessionCardProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  /** Tipo da sessão, exibido no Badge (ex.: "Workshop", "Palestra"). */
  type: string
  /** Título (máx. 2 linhas). */
  title: string
  /** Descrição (máx. 3 linhas). */
  description: string
  /** Horário e local (ex.: "09:30 — 10:15 · Sala 2"). */
  time: string
  speaker: SessionCardSpeaker
  /** Ação do botão secundário. Sem ela, o botão não é exibido. */
  onAddToAgenda?: () => void
  /** Texto do botão. */
  addToAgendaLabel?: string
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

/**
 * SessionCard — Figma "Session Card" (6:69).
 * surface/card, border/default 1px, radius/lg, padding space/6, gap space/4, Shadow/md
 * (em Dark, apenas borda). Grid recomendado: 3 colunas ≥1024px, 2 ≥640px, 1 no mobile.
 */
const SessionCard = React.forwardRef<HTMLElement, SessionCardProps>(function SessionCard(
  {
    type,
    title,
    description,
    time,
    speaker,
    onAddToAgenda,
    addToAgendaLabel = 'Adicionar à agenda',
    className,
    ...props
  },
  ref,
) {
  return (
    <article
      ref={ref}
      className={cn(
        'flex flex-col gap-4 rounded-lg border border-border-default bg-surface-card p-6 shadow-md dark:shadow-none',
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <Badge tone="brand">{type}</Badge>
        <p className="m-0 whitespace-nowrap text-mono-s text-text-muted">{time}</p>
      </div>
      <h3 className="m-0 line-clamp-2 text-h3 text-text-primary">{title}</h3>
      <p className="m-0 line-clamp-3 text-body-s text-text-secondary">{description}</p>
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-subtle text-label-m text-text-brand"
        >
          {speaker.avatarUrl ? (
            <img src={speaker.avatarUrl} alt="" className="size-full object-cover" />
          ) : (
            getInitials(speaker.name)
          )}
        </span>
        <div className="flex min-w-0 flex-col">
          <p className="m-0 truncate text-label-m text-text-primary">{speaker.name}</p>
          <p className="m-0 truncate text-body-s text-text-muted">{speaker.role}</p>
        </div>
      </div>
      {onAddToAgenda ? (
        <Button variant="secondary" className="w-full" onClick={onAddToAgenda}>
          {addToAgendaLabel}
        </Button>
      ) : null}
    </article>
  )
})

export { SessionCard }
