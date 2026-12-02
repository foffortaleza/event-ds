import { cn } from '@fof-fortaleza/event-ds'

/** Seção com o "Section header" do Figma: título H2, descrição Body/M e divisor. */
export function DocSection({
  id,
  title,
  description,
  children,
  className,
}: {
  id: string
  title: string
  description?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={cn('flex flex-col gap-8', className)}>
      <div className="flex flex-col gap-2 border-b border-border-default pb-4">
        <h2 id={`${id}-titulo`} className="m-0 text-h2 text-text-primary">
          {title}
        </h2>
        {description ? (
          <p className="m-0 max-w-copy text-body-m text-text-secondary">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  )
}
