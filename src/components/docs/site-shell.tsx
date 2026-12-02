import Link from 'next/link'
import { Badge, Button } from '@fof-fortaleza/event-ds'

import { site } from '@/lib/docs/site'
import { MobileNav } from './mobile-nav'
import { SidebarNav } from './sidebar-nav'
import { ThemeToggle } from './theme-toggle'

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-bg-inverse focus:px-4 focus:py-3 focus:text-label-m focus:text-text-inverse"
      >
        Pular para o conteúdo
      </a>
      <header className="sticky top-0 z-40 border-b border-border-default bg-bg-default/90 backdrop-blur-md">
        <div className="flex h-topbar items-center gap-2 px-4 md:px-6">
          <MobileNav />
          <Link
            href="/"
            className="flex items-center gap-3 rounded-md text-text-primary no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus"
          >
            <span className="text-h3">Event DS</span>
            <Badge tone="brand" className="hidden sm:inline-flex">
              {site.figmaVersion}
            </Badge>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden px-3 md:inline-flex">
              <a href={site.figmaUrl} target="_blank" rel="noreferrer">
                Figma
              </a>
            </Button>
            {site.repositoryUrl ? (
              <Button asChild variant="ghost" className="hidden px-3 md:inline-flex">
                <a href={site.repositoryUrl} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </Button>
            ) : null}
            <ThemeToggle />
          </div>
        </div>
      </header>
      <div className="flex">
        <aside className="sticky top-topbar hidden h-[calc(100dvh-var(--spacing-topbar))] w-sidebar shrink-0 overflow-y-auto border-r border-border-default px-3 py-8 lg:block">
          <SidebarNav />
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <main
            id="conteudo"
            tabIndex={-1}
            className="mx-auto w-full max-w-page flex-1 px-4 py-10 outline-none md:px-6 md:py-12"
          >
            {children}
          </main>
          <footer className="border-t border-border-default">
            <div className="mx-auto flex w-full max-w-page flex-col gap-2 px-4 py-8 text-body-s text-text-muted md:flex-row md:items-center md:justify-between md:px-6">
              <p className="m-0">Event DS · Friends of Figma Fortaleza · Licença MIT</p>
              <p className="m-0">
                Valores gerados das variáveis do Figma — <code className="text-mono-s">{site.packageName}</code>
              </p>
            </div>
          </footer>
        </div>
      </div>
    </>
  )
}
