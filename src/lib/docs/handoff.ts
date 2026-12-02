/** Conteúdo do frame "LLM Handoff" (Figma 7:67), transcrito literalmente. */
export const handoffRules = [
  {
    title: 'Stack sugerida',
    body: 'Next.js (App Router) + TypeScript + Tailwind CSS v4 + shadcn/ui. Tokens como CSS custom properties em globals.css e expostos ao Tailwind via @theme inline.',
  },
  {
    title: 'Fonte da verdade',
    body: 'Variáveis e estilos deste arquivo. Nunca invente cores, tamanhos ou espaçamentos fora dos tokens. Se algo faltar, pare e pergunte em vez de criar valor novo.',
  },
  {
    title: 'Nomenclatura',
    body: 'Figma "color/bg/default" → CSS var(--color-bg-default) → Tailwind bg-bg-default. Espaço "space/4" → var(--space-4) = 1rem → p-4. Raio "radius/md" → rounded-md.',
  },
  {
    title: 'Tema',
    body: 'Light é o padrão em :root. Dark via [data-theme="dark"] no <html> (respeite prefers-color-scheme no primeiro acesso). Componentes não conhecem o tema: só consomem tokens semânticos.',
  },
  {
    title: 'Componentes',
    body: 'Button, Badge, Input, SessionCard. Implemente exatamente as variantes/estados listados. Props com os mesmos nomes das propriedades do Figma (variant, tone, state → atributos nativos: disabled, aria-invalid).',
  },
  {
    title: 'Acessibilidade',
    body: 'WCAG 2.2 AA. Foco visível (outline 2px var(--color-border-focus), offset 2px). Alvos ≥ 44px. Labels reais em inputs. HTML semântico (button, a, article, label).',
  },
  {
    title: 'Responsivo',
    body: 'Mobile-first. Breakpoints: sm 640, md 768, lg 1024, xl 1280. Container máx. 1200px, padding lateral space/4 (mobile) e space/6 (≥ md). Display/XL vira Display/L abaixo de md.',
  },
  {
    title: 'Definição de pronto',
    body: 'Sem valores hardcoded (lint: nenhum # ou px fora de globals.css); Light e Dark conferidos; navegação por teclado ok; estados hover/focus/disabled implementados.',
  },
]

export const handoffPrompt = `Você vai implementar o "Event DS" a partir do Figma.
1. Crie src/styles/tokens.css com o CSS de tokens deste frame (copie literalmente).
2. Em globals.css, importe tokens.css e mapeie no Tailwind v4:
   @theme inline { --color-*: var(--color-*); --spacing: 0.25rem; --radius-*: var(--radius-*); --font-display/sans/mono }
3. Crie as classes de tipografia (text-display-xl … text-mono-s) exatamente como no bloco Typography.
4. Implemente em src/components/ui: Button, Badge, Input, SessionCard, usando cva para variantes.
5. Use somente tokens semânticos (--color-*). Primitivas (--violet-500 etc.) são proibidas em componentes.
6. Gere uma página /design-system que renderize todos os componentes em todos os estados, em Light e Dark, para QA visual.
7. Não invente valores; se faltar token, liste a lacuna no PR em vez de criar.`

export const handoffTypography = `.text-display-xl { font: 700 4rem/4.25rem var(--font-display); letter-spacing: -0.02em; }
.text-display-l { font: 700 3rem/3.25rem var(--font-display); letter-spacing: -0.02em; }
.text-h1 { font: 700 2.25rem/2.75rem var(--font-display); letter-spacing: -0.01em; }
.text-h2 { font: 500 1.75rem/2.25rem var(--font-display); letter-spacing: -0.01em; }
.text-h3 { font: 500 1.375rem/1.75rem var(--font-display); letter-spacing: 0em; }
.text-body-l { font: 400 1.125rem/1.75rem var(--font-sans); letter-spacing: 0em; }
.text-body-m { font: 400 1rem/1.5rem var(--font-sans); letter-spacing: 0em; }
.text-body-s { font: 400 0.875rem/1.25rem var(--font-sans); letter-spacing: 0em; }
.text-label-m { font: 600 0.875rem/1.25rem var(--font-sans); letter-spacing: 0em; }
.text-label-s { font: 600 0.75rem/1rem var(--font-sans); letter-spacing: 0.04em; text-transform: uppercase; }
.text-mono-s { font: 500 0.8125rem/1.25rem var(--font-mono); letter-spacing: 0em; }`

/** Lacunas encontradas na implementação (listadas no PR, conforme o item 7 do prompt). */
export const tokenGaps = [
  {
    title: 'Sombras fora do tokens.css',
    body: 'Shadow/sm, md e lg existem como effect styles, mas não foram exportadas no tokens.css. Foram transcritas com os valores exatos do Figma em theme.css (--shadow-*).',
  },
  {
    title: 'Elevação em Dark',
    body: '"Em Dark, apenas borda" não tem token semântico. O Session Card usa dark:shadow-none. Sugestão: criar --shadow-card com valor por modo.',
  },
  {
    title: 'Container e gutters',
    body: 'Container de 1200px e gutters de 16/24px estão só em texto no Figma. No site, ficam como constante de layout em globals.css.',
  },
  {
    title: 'Altura de 44px',
    body: 'A altura de Button e Input (44px) não é um passo da escala space/*. O código usa min-h-11 / h-11, múltiplo do grid de 4px.',
  },
]
