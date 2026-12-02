export type NavItem = { href: string; label: string }
export type NavSection = { title: string; items: NavItem[] }

export const navSections: NavSection[] = [
  {
    title: 'Começar',
    items: [
      { href: '/', label: 'Visão geral' },
      { href: '/guias/instalacao/', label: 'Instalação' },
      { href: '/guias/handoff-llm/', label: 'Handoff para LLM' },
      { href: '/guias/contribuicao/', label: 'Contribuição' },
    ],
  },
  {
    title: 'Fundamentos',
    items: [
      { href: '/fundamentos/cores/', label: 'Cores' },
      { href: '/fundamentos/tipografia/', label: 'Tipografia' },
      { href: '/fundamentos/espacamento/', label: 'Espaçamento' },
      { href: '/fundamentos/raios-e-sombras/', label: 'Raios & sombras' },
    ],
  },
  {
    title: 'Componentes',
    items: [
      { href: '/componentes/button/', label: 'Button' },
      { href: '/componentes/badge/', label: 'Badge' },
      { href: '/componentes/input/', label: 'Input' },
      { href: '/componentes/session-card/', label: 'Session Card' },
    ],
  },
  {
    title: 'QA',
    items: [{ href: '/design-system/', label: 'Light × Dark' }],
  },
]

export function normalizePath(path: string | null | undefined) {
  if (!path) return '/'
  const trimmed = path.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}
