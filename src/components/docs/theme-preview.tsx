import { Badge, Button } from '@fof-fortaleza/event-ds'

import { SessionCardDemo } from './demos'
import { sessions } from './sessions'
import { ThemeFrame } from './theme-frame'

/** Figma › Theme preview (7:4): mesmos componentes, só troca o modo da coleção Color. */
export function ThemePreview() {
  const [session] = sessions
  if (!session) return null

  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-label-m text-text-primary">
        Preview · Light vs Dark (mesmos componentes, só troca o modo da coleção Color)
      </p>
      <div className="grid gap-6 2xl:grid-cols-2">
        {(['light', 'dark'] as const).map((theme) => (
          <ThemeFrame key={theme} theme={theme} className="flex flex-wrap items-start gap-6">
            <SessionCardDemo {...session} className="w-full max-w-96" />
            <div className="flex flex-col items-start gap-4">
              <p className="m-0 text-label-s text-text-muted">{theme === 'light' ? 'Light' : 'Dark'}</p>
              <Button>Inscreva-se</Button>
              <Button variant="accent">Inscreva-se</Button>
              <Badge tone="accent">Ao vivo</Badge>
            </div>
          </ThemeFrame>
        ))}
      </div>
    </div>
  )
}
