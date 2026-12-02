import { registryUrl, site } from '@/lib/docs/site'
import { CodeBlock } from './code-block'

/** Importação via npm e via registro shadcn para um componente. */
export function InstallSnippets({ component, exportName }: { component: string; exportName: string }) {
  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <CodeBlock lang="tsx" title="Pacote npm" code={`import { ${exportName} } from '${site.packageName}'`} />
      <CodeBlock lang="bash" title="Registro shadcn" code={`npx shadcn@latest add ${registryUrl(component)}`} />
    </div>
  )
}
