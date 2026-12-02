import { cn } from '@fof-fortaleza/event-ds'

/** Palco de demonstração (Figma › Doc / X › Stage): bg/subtle, radius/lg, space/8. */
export function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('min-w-0 rounded-lg bg-bg-subtle p-6 md:p-8', className)}>{children}</div>
}
