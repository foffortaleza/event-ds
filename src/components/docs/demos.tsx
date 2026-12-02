'use client'

import { useState } from 'react'
import { Badge, Button, Input, SessionCard } from '@fof-fortaleza/event-ds'

import { sessions, type SessionData } from './sessions'

/** SessionCard com a ação "Adicionar à agenda" funcionando (estado local). */
export function SessionCardDemo({ className, ...session }: SessionData) {
  const [added, setAdded] = useState(false)
  return (
    <SessionCard
      {...session}
      className={className}
      addToAgendaLabel={added ? 'Adicionado à agenda' : 'Adicionar à agenda'}
      onAddToAgenda={() => setAdded((value) => !value)}
    />
  )
}

/** Grid da agenda: 3 colunas ≥1024px, 2 ≥640px, 1 no mobile. */
export function AgendaDemo() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sessions.map((session) => (
        <SessionCardDemo key={session.title} {...session} />
      ))}
    </div>
  )
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Formulário de inscrição com validação: mostra o estado Error e a mensagem anunciada. */
export function SignupDemo() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [confirmed, setConfirmed] = useState(false)

  const validate = (value: string) =>
    EMAIL_PATTERN.test(value.trim()) ? undefined : 'Informe um e-mail válido.'

  return (
    <form
      noValidate
      className="flex w-full max-w-sm flex-col items-start gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        const nextError = validate(email)
        setError(nextError)
        setConfirmed(!nextError)
      }}
    >
      <Input
        label="E-mail"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="voce@email.com"
        helper="Enviaremos o ingresso para este e-mail."
        error={error}
        value={email}
        containerClassName="w-full"
        onChange={(event) => {
          setEmail(event.target.value)
          setConfirmed(false)
          if (error) setError(validate(event.target.value))
        }}
        onBlur={() => {
          if (email) setError(validate(email))
        }}
      />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" variant="accent">
          Garanta seu ingresso
        </Button>
        <span aria-live="polite">
          {confirmed ? <Badge tone="success">Confirmado</Badge> : null}
        </span>
      </div>
    </form>
  )
}
