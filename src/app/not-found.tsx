import Link from 'next/link'
import { Button } from '@fof-fortaleza/event-ds'

export default function NotFound() {
  return (
    <div className="flex flex-col items-start gap-4 py-16">
      <p className="m-0 text-label-s text-text-brand">404</p>
      <h1 className="m-0 text-h1 text-text-primary">Página não encontrada</h1>
      <p className="m-0 text-body-l text-text-secondary">O endereço pode ter mudado. Volte para a visão geral.</p>
      <Button asChild>
        <Link href="/">Ir para a visão geral</Link>
      </Button>
    </div>
  )
}
