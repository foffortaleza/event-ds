import { cn } from '@fof-fortaleza/event-ds'

export function GuidelineList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('m-0 flex max-w-copy flex-col gap-3 p-0', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-body-m text-text-secondary">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-default" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
