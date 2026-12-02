import { cn } from '@fof-fortaleza/event-ds'

import { highlight, type CodeLang } from '@/lib/docs/highlight'
import { CopyButton } from './copy-button'

const languageLabel: Record<CodeLang, string> = {
  tsx: 'TSX',
  css: 'CSS',
  bash: 'Terminal',
  json: 'JSON',
}

/** Bloco de código destacado em build time. Sempre escuro, como no frame de handoff do Figma. */
export async function CodeBlock({
  code,
  lang = 'tsx',
  title,
  className,
}: {
  code: string
  lang?: CodeLang
  title?: string
  className?: string
}) {
  const source = code.trim()
  const html = await highlight(source, lang)

  return (
    <figure
      data-theme="dark"
      className={cn(
        'm-0 flex min-w-0 flex-col overflow-hidden rounded-lg border border-border-default bg-bg-default text-text-primary',
        className,
      )}
    >
      <figcaption className="flex items-center justify-between gap-4 border-b border-border-default py-0 pl-5 pr-1">
        <span className="text-label-s text-accent-default">{title ?? languageLabel[lang]}</span>
        <CopyButton value={source} />
      </figcaption>
      <div className="code-block" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  )
}
