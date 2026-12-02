import type { Metadata } from 'next'

import { SiteShell } from '@/components/docs/site-shell'
import siteConfig from '../../.figma/make/site.json'
import './globals.css'

type SiteConfig = {
  title?: string
  description?: string
  language?: string
  robots?: { index?: boolean }
}

const site = siteConfig as SiteConfig

export const metadata: Metadata = {
  title: {
    default: site.title ?? 'Event DS — Design System',
    template: '%s · Event DS',
  },
  description: site.description,
  icons: { icon: '/favicon.png' },
  robots: site.robots?.index === false ? { index: false, follow: false } : undefined,
}

// Aplica o tema antes da primeira pintura: escolha salva ou prefers-color-scheme.
const themeScript = `(function(){try{var s=localStorage.getItem('eds-theme');var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var t=s==='light'||s==='dark'?s:(d?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={site.language ?? 'pt-BR'} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  )
}
