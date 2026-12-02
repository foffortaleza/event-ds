import { cn } from '@fof-fortaleza/event-ds'

/*
 * Arte de marca (Figma › Header › Lockup 32:428). Medidas e cores da ilustração, não tokens.
 * "Figma Sans Text" não está disponível: o texto usa Inter (font-sans) como fallback.
 */
const logotype = '/assets/brand/41803.svg'

export function Lockup({ className }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Friends of Figma Fortaleza"
      className={cn('flex shrink-0 items-center gap-[3.731px]', className)}
    >
      <div className="relative h-[37.311px] w-[197.473px] shrink-0">
        <div className="absolute inset-[-10.78%_-2.04%_-10.78%_-2.01%]">
          <img alt="" className="block size-full max-w-none" src={logotype} />
        </div>
      </div>
      <div className="relative flex h-[37.311px] shrink-0 flex-col items-start rounded-[1.866px] border-[4.023px] border-solid border-(--art-paper) bg-(--art-yellow) px-[12.744px] pb-[1.244px] pt-[11.375px]">
        <p className="m-0 whitespace-nowrap font-sans text-[20.475px] font-normal leading-[24.271px] tracking-[-1.0237px] text-(--art-ink) [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
          Fortaleza
        </p>
      </div>
    </div>
  )
}
