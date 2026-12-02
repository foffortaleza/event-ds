'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@fof-fortaleza/event-ds'

import { navSections, normalizePath } from '@/lib/docs/nav'

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = normalizePath(usePathname())

  return (
    <nav aria-label="Documentação">
      <ul className="m-0 flex list-none flex-col gap-6 p-0">
        {navSections.map((section) => (
          <li key={section.title} className="flex flex-col gap-2">
            <p className="m-0 px-3 text-label-s text-text-muted">{section.title}</p>
            <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
              {section.items.map((item) => {
                const active = normalizePath(item.href) === pathname
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-11 items-center rounded-md px-3 no-underline transition-colors lg:min-h-9',
                        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-border-focus',
                        active
                          ? 'bg-brand-subtle text-label-m text-text-brand'
                          : 'text-body-s text-text-secondary hover:bg-bg-subtle hover:text-text-primary',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}
