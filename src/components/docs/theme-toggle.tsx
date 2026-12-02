'use client'

import { useEffect, useState } from 'react'
import { cn } from '@fof-fortaleza/event-ds'

type Preference = 'light' | 'dark' | 'system'

const STORAGE_KEY = 'eds-theme'
const options: Array<{ value: Preference; label: string }> = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' },
  { value: 'system', label: 'Auto' },
]

function applyTheme(preference: Preference) {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const dark = preference === 'dark' || (preference === 'system' && prefersDark)
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
}

/** Alterna [data-theme] no <html>. "Auto" segue prefers-color-scheme. */
export function ThemeToggle() {
  const [preference, setPreference] = useState<Preference>('system')

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') setPreference(stored)
  }, [])

  useEffect(() => {
    if (preference !== 'system') return
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme('system')
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [preference])

  const choose = (next: Preference) => {
    setPreference(next)
    try {
      if (next === 'system') window.localStorage.removeItem(STORAGE_KEY)
      else window.localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Armazenamento indisponível: o tema vale só para esta visita.
    }
    applyTheme(next)
  }

  return (
    <div
      role="group"
      aria-label="Tema"
      className="flex overflow-hidden rounded-md border border-border-default"
    >
      {options.map((option) => {
        const selected = preference === option.value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={selected}
            onClick={() => choose(option.value)}
            className={cn(
              'min-h-11 cursor-pointer px-3 text-label-m transition-colors',
              'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus',
              selected
                ? 'bg-bg-muted text-text-primary'
                : 'bg-transparent text-text-secondary hover:bg-bg-subtle hover:text-text-primary',
            )}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
