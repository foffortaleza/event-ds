import type { SessionCardProps } from '@fof-fortaleza/event-ds'

export type SessionData = Omit<SessionCardProps, 'onAddToAgenda'>

/** Conteúdo de exemplo. A primeira sessão é a do Figma (Session Card 6:69). */
export const sessions: SessionData[] = [
  {
    type: 'Workshop',
    time: '09:30 — 10:15 · Sala 2',
    title: 'Design Ops na prática: escalando times de produto',
    description:
      'Como estruturar rituais, métricas e governança para que o design acompanhe o ritmo do negócio.',
    speaker: { name: 'Ana Souza', role: 'Head de Design Ops' },
  },
  {
    type: 'Palestra',
    time: '10:30 — 11:15 · Auditório',
    title: 'Tokens como contrato entre design e código',
    description:
      'Do Figma ao CSS: variáveis com code syntax, modos Light e Dark e o que muda quando uma LLM gera o componente.',
    speaker: { name: 'Bruno Lima', role: 'Design Engineer' },
  },
  {
    type: 'Painel',
    time: '14:00 — 15:00 · Auditório',
    title: 'Design Systems na era da inteligência artificial',
    description:
      'Documentação, handoff e governança quando parte do código é escrita por modelos. Quem revisa o quê?',
    speaker: { name: 'Carla Menezes', role: 'Staff Product Designer' },
  },
]
