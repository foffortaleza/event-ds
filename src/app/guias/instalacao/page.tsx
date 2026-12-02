import type { Metadata } from 'next'

import { CodeBlock } from '@/components/docs/code-block'
import { DocSection } from '@/components/docs/doc-section'
import { GuidelineList } from '@/components/docs/guideline-list'
import { PageHeader } from '@/components/docs/page-header'
import { registryUrl, site } from '@/lib/docs/site'

export const metadata: Metadata = {
  title: 'Instalação',
  description: 'Como instalar e configurar o Event DS em um projeto React.',
}

const pkg = site.packageName

export default function InstalacaoPage() {
  return (
    <div className="flex flex-col gap-16">
      <PageHeader
        eyebrow="Começar"
        title="Instalação"
        description="Três formas de usar o Event DS: pacote npm com Tailwind CSS v4 (recomendado), CSS pré-compilado sem Tailwind, ou copiando os componentes pelo registro shadcn."
      />

      <DocSection id="requisitos" title="Requisitos">
        <GuidelineList
          items={[
            'React 18.2+ ou 19. Os componentes funcionam em Server Components; handlers (onClick, onChange) exigem um Client Component.',
            'Tailwind CSS v4 para usar os utilitários (bg-bg-default, text-h3…) no seu próprio código.',
            'Fontes: Space Grotesk, Inter e JetBrains Mono (veja abaixo).',
          ]}
        />
      </DocSection>

      <DocSection id="pacote" title="1 · Pacote npm + Tailwind CSS v4" description="Os tokens ficam fora de @layer; o theme.css expõe os tokens como utilitários e remove a paleta padrão do Tailwind.">
        <div className="grid gap-6 xl:grid-cols-2">
          <CodeBlock lang="bash" title="Terminal" code={`pnpm add ${pkg}\n# ou\nnpm install ${pkg}`} />
          <CodeBlock
            lang="css"
            title="app/globals.css"
            code={`@import "tailwindcss";\n@import "${pkg}/tokens.css";\n@import "${pkg}/theme.css";`}
          />
        </div>
        <CodeBlock
          lang="tsx"
          title="app/page.tsx"
          code={`import { Badge, Button } from '${pkg}'\n\nexport default function Page() {\n  return (\n    <main className="mx-auto max-w-[75rem] px-4 md:px-6">\n      <Badge tone="accent">Ao vivo</Badge>\n      <h1 className="text-display-l md:text-display-xl">Entre camadas & código</h1>\n      <Button variant="accent">Garanta seu ingresso</Button>\n    </main>\n  )\n}`}
        />
      </DocSection>

      <DocSection
        id="fontes"
        title="2 · Fontes"
        description='Os tokens usam os nomes "Space Grotesk", "Inter" e "JetBrains Mono". Carregue pelo Google Fonts ou, no Next.js, com next/font e sobrescreva as variáveis de família.'
      >
        <div className="grid gap-6 xl:grid-cols-2">
          <CodeBlock
            lang="css"
            title="Google Fonts (CSS)"
            code={`/* primeira linha do globals.css */\n@import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;600&family=JetBrains+Mono:wght@500&family=Space+Grotesk:wght@500;700&display=swap");`}
          />
          <CodeBlock
            lang="tsx"
            title="next/font (app/layout.tsx)"
            code={`import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google'\n\nconst sans = Inter({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-inter' })\nconst mono = JetBrains_Mono({ subsets: ['latin'], weight: '500', variable: '--font-jetbrains' })\nconst display = Space_Grotesk({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-space' })\n\n// <html className={\`\${sans.variable} \${mono.variable} \${display.variable}\`}>\n// globals.css, depois dos imports:\n// :root { --font-sans: var(--font-inter); --font-mono: var(--font-jetbrains); --font-display: var(--font-space); }`}
          />
        </div>
      </DocSection>

      <DocSection
        id="tema"
        title="3 · Tema Light e Dark"
        description='Light é o padrão. Para Dark, aplique data-theme="dark" no <html>. Para evitar o "flash" no primeiro carregamento, rode este script no <head>, antes do CSS pintar.'
      >
        <CodeBlock
          lang="tsx"
          title="app/layout.tsx"
          code={`const themeScript = \`(function(){try{var s=localStorage.getItem('theme');var d=matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=s||(d?'dark':'light')}catch(e){}})()\`\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="pt-BR" suppressHydrationWarning>\n      <head>\n        <script dangerouslySetInnerHTML={{ __html: themeScript }} />\n      </head>\n      <body className="bg-bg-default text-text-primary">{children}</body>\n    </html>\n  )\n}`}
        />
      </DocSection>

      <DocSection
        id="sem-tailwind"
        title="Sem Tailwind: CSS pré-compilado"
        description="styles.css traz os tokens e todos os utilitários usados pelos componentes, sem o reset (preflight) do Tailwind."
      >
        <CodeBlock lang="tsx" title="main.tsx" code={`import '${pkg}/styles.css'\nimport { Button } from '${pkg}'`} />
      </DocSection>

      <DocSection
        id="shadcn"
        title="Registro shadcn"
        description="Prefere ter o código no seu repositório? O site publica um registro compatível com o CLI do shadcn. Instale os tokens primeiro e depois os componentes. Cada componente traz o cn() do Event DS (lib/utils.ts) e o importa de ../../lib/utils — o layout padrão components/ui + lib."
      >
        <CodeBlock
          lang="bash"
          title="Terminal"
          code={`npx shadcn@latest add ${registryUrl('event-ds-tokens')}\nnpx shadcn@latest add ${registryUrl('button')}\nnpx shadcn@latest add ${registryUrl('session-card')}   # inclui badge e button`}
        />
        <CodeBlock
          lang="css"
          title="app/globals.css (os arquivos vão para styles/event-ds/ na raiz)"
          code={`@import "tailwindcss";\n@import "../styles/event-ds/tokens.css";\n@import "../styles/event-ds/theme.css";`}
        />
      </DocSection>
    </div>
  )
}
