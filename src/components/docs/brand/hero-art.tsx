import { cn } from '@fof-fortaleza/event-ds'

/*
 * Ilustração do Header (Figma 32:437 sticker "Entre camadas & código" + adesivos 32:433/32:435).
 * Composição fixa em px, posicionada a partir do retângulo que envolve as três peças.
 * "Figma Sans Text" não está disponível: as etiquetas usam Inter (font-sans) como fallback.
 */
const art = {
  subtractA: '/assets/brand/0f918.svg',
  subtractB: '/assets/brand/b3465.svg',
  pointerA: '/assets/brand/a8934.svg',
  pointerB: '/assets/brand/1e9da.svg',
  pointerC: '/assets/brand/7179f.svg',
  stickerBig: '/assets/brand/c20d0.svg',
  stickerSmall: '/assets/brand/b5f38.svg',
}

function NameTag({ label, className }: { label: string; className: string }) {
  return (
    <div
      className={cn(
        'relative flex h-[11.121px] items-center rounded-[1.603px] px-[2.471px] py-[0.618px] drop-shadow-[0px_0.618px_1.236px_rgba(0,0,0,0.16)]',
        className,
      )}
    >
      <p className="m-0 whitespace-nowrap text-center font-sans text-[6.796px] font-normal leading-[9.886px] tracking-[0.068px] text-(--art-ink)">
        {label}
      </p>
    </div>
  )
}

export function HeroArt({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('relative h-[373.8px] w-[452.8px] shrink-0', className)}>
      {/* Sticker — Entre camadas & código */}
      <div className="absolute left-[67px] top-[31px] flex h-[286.226px] w-[320.034px] items-center justify-center">
        <div className="flex-none rotate-[-7.69deg]">
          <div className="relative h-[249.772px] w-[289.213px] overflow-clip rounded-[19.417px] bg-(--art-sticker)">
            <div className="absolute left-[10.25px] top-[10.25px] h-[229.266px] w-[268.707px]">
              <div className="absolute left-1/2 top-1/2 h-[229.267px] w-[268.707px] -translate-x-1/2 -translate-y-1/2">
                <img alt="" className="absolute inset-0 block size-full max-w-none" src={art.subtractA} />
              </div>
              <div className="absolute left-1/2 top-1/2 h-[229.267px] w-[268.707px] -translate-x-1/2 -translate-y-1/2">
                <img alt="" className="absolute inset-0 block size-full max-w-none" src={art.subtractB} />
              </div>
              <div className="absolute left-[calc(50%-115.11px)] top-[calc(50%+52.62px)] flex w-[190.468px] -translate-y-full flex-col justify-end whitespace-pre-wrap font-['Pixelify_Sans:Regular'] text-[41.044px] font-normal leading-[0] tracking-[-1.2313px] text-(--art-yellow) [word-break:break-word]">
                <p className="m-0">
                  <span className="leading-none">{'Entre  '}</span>
                  <span className="font-['Pixelify_Sans:Bold'] font-bold leading-none">camadas</span>
                  <span className="leading-none">{'  '}</span>
                </p>
                <p className="m-0">
                  <span className="leading-none">{'& '}</span>
                  <span className="font-['Pixelify_Sans:Bold'] font-bold leading-none">código_</span>
                </p>
              </div>

              <div className="absolute left-[218.04px] top-[63.17px] flex w-[16.674px] flex-col items-start">
                <div className="relative h-[17.957px] w-[16.674px] shrink-0">
                  <div className="absolute inset-[-7.75%_-10.2%_-16.83%_-17.87%]">
                    <img alt="" className="block size-full max-w-none" src={art.pointerA} />
                  </div>
                </div>
                <NameTag label="FoF" className="w-full shrink-0 bg-(--art-yellow)" />
              </div>

              <div className="absolute left-[242.23px] top-[175.08px] flex h-[17.957px] w-[16.674px] items-center justify-center">
                <div className="flex-none rotate-180 -scale-y-100">
                  <div className="relative h-[17.957px] w-[16.674px]">
                    <div className="absolute inset-[-7.75%_-10.2%_-16.83%_-17.87%]">
                      <img alt="" className="block size-full max-w-none" src={art.pointerB} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute left-[210.35px] top-[190.79px] w-[36.367px]">
                <NameTag label="CODA.CE" className="w-[36.367px] justify-center bg-(--art-lime)" />
              </div>

              <div className="absolute left-[200.33px] top-[124.47px] h-[17.957px] w-[16.674px]">
                <div className="absolute inset-[-7.75%_-10.2%_-16.83%_-17.87%]">
                  <img alt="" className="block size-full max-w-none" src={art.pointerC} />
                </div>
              </div>
              <div className="absolute left-[212.7px] top-[140.18px] w-[39.894px]">
                <NameTag label="OB.GEEKS" className="w-[39.894px] justify-center bg-(--art-cyan)" />
              </div>

              <p className="absolute left-[19.24px] top-[210.81px] m-0 w-[176.679px] -translate-y-full font-sans text-[16.674px] font-normal italic leading-none tracking-[-0.5002px] text-(--art-lime) [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
                Design Systems na era da inteligência artificial.
              </p>
              <p className="absolute left-[19.24px] top-[27.59px] m-0 -translate-y-full whitespace-nowrap font-['42dot_Sans:Regular'] text-[17.863px] font-normal leading-none tracking-[-0.5359px] text-(--art-lime) [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
                presencial.md
              </p>
              <p className="absolute left-[164.82px] top-[27.59px] m-0 -translate-y-full whitespace-nowrap font-['42dot_Sans:Regular'] text-[17.863px] font-normal leading-none tracking-[-0.5359px] text-(--art-lime) [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]">
                network.md
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Adesivo grande */}
      <div className="absolute left-[334px] top-[242px] flex h-[131.846px] w-[118.788px] items-center justify-center">
        <div className="flex-none rotate-[-6.16deg]">
          <div className="relative h-[121.127px] w-[106.404px]">
            <div className="absolute inset-[-5.18%_-5.9%_-4.83%_-5.9%]">
              <img alt="" className="block size-full max-w-none" src={art.stickerBig} />
            </div>
          </div>
        </div>
      </div>

      {/* Adesivo pequeno */}
      <div className="absolute left-0 top-0 flex size-[94.362px] items-center justify-center">
        <div className="flex-none rotate-[-10.82deg]">
          <div className="relative size-[80.652px]">
            <div className="absolute inset-[-4.53%]">
              <img alt="" className="block size-full max-w-none" src={art.stickerSmall} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
