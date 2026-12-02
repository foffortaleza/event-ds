/** Configuração do site de documentação. Links externos vêm de variáveis de ambiente públicas. */
export const site = {
  name: 'Event DS',
  packageName: '@fof-fortaleza/event-ds',
  figmaVersion: 'v1.0',
  figmaUrl: 'https://www.figma.com/design/gQZ8Ddh0uoVYFqFs5WGHC1/Event-ds',
  /** Preencha após conectar o GitHub (Make settings → GitHub). */
  repositoryUrl: process.env.NEXT_PUBLIC_REPOSITORY_URL || undefined,
  /** URL pública do site publicado pelo Figma Make, usada nos comandos do registro shadcn. */
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://SEU-SITE').replace(/\/$/, ''),
}

export function registryUrl(item: string) {
  return `${site.siteUrl}/r/${item}.json`
}
