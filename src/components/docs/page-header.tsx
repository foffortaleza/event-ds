export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string
  title: string
  description?: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-col gap-3 border-b border-border-default pb-8">
      {eyebrow ? <p className="m-0 text-label-s text-text-brand">{eyebrow}</p> : null}
      <h1 className="m-0 text-h1 text-text-primary">{title}</h1>
      {description ? (
        <p className="m-0 max-w-copy text-body-l text-text-secondary">{description}</p>
      ) : null}
      {children}
    </header>
  )
}
