export type PropRow = {
  name: string
  type: string
  defaultValue?: string
  description: string
  required?: boolean
}

export function PropsTable({ rows, caption }: { rows: PropRow[]; caption?: string }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border-default">
      <table className="w-full min-w-[40rem] border-collapse text-left">
        {caption ? <caption className="sr-only">{caption}</caption> : null}
        <thead className="bg-bg-subtle">
          <tr>
            {['Prop', 'Tipo', 'Padrão', 'Descrição'].map((heading) => (
              <th key={heading} scope="col" className="px-4 py-3 text-label-s text-text-muted">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border-default align-top">
              <th scope="row" className="px-4 py-3 text-left">
                <code className="text-mono-s text-text-brand">{row.name}</code>
                {row.required ? (
                  <span className="ml-1 text-label-s text-feedback-danger-fg">obrigatória</span>
                ) : null}
              </th>
              <td className="px-4 py-3">
                <code className="text-mono-s text-text-secondary">{row.type}</code>
              </td>
              <td className="px-4 py-3">
                <code className="text-mono-s text-text-muted">{row.defaultValue ?? '—'}</code>
              </td>
              <td className="px-4 py-3 text-body-s text-text-secondary">{row.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
