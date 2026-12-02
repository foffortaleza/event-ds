import { Stage } from './stage'

/** Layout "Doc / X" do Figma: coluna de informação (360px) + palco. */
export function ComponentDoc({
  title,
  paragraphs,
  api,
  children,
}: {
  title: string
  paragraphs: string[]
  api: string
  children: React.ReactNode
}) {
  return (
    <div className="grid items-start gap-8 xl:grid-cols-[22.5rem_minmax(0,1fr)] xl:gap-12">
      <div className="flex flex-col gap-2">
        <h3 className="m-0 text-h3 text-text-primary">{title}</h3>
        {paragraphs.map((paragraph) => (
          <p key={paragraph} className="m-0 text-body-s text-text-secondary">
            {paragraph}
          </p>
        ))}
        <div className="rounded-md bg-bg-subtle px-3 py-2">
          <code className="text-mono-s text-text-brand">{api}</code>
        </div>
      </div>
      <Stage>{children}</Stage>
    </div>
  )
}
