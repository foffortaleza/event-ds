import { Badge } from '@fof-fortaleza/event-ds'

import { HeroArt } from './hero-art'
import { Lockup } from './lockup'

/** Figma › Header (4:3). Sempre escuro: escopo [data-theme="dark"]. */
export function Hero() {
  return (
    <section
      data-theme="dark"
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden rounded-xl bg-bg-default p-8 text-text-primary md:p-12 2xl:p-16"
    >
      <div className="relative z-10 flex flex-col items-start gap-4 md:pr-[14rem] lg:pr-[17.5rem] 2xl:pr-[23.5rem]">
        <Lockup className="[zoom:0.8] sm:[zoom:1]" />
        <Badge tone="accent">Design System · v1.0</Badge>
        <h1 id="hero-titulo" className="m-0 text-display-l md:text-display-xl">
          Event DS
        </h1>
        <p className="m-0 max-w-copy text-body-l">
          Foundation enxuta para o site, inscrições e materiais digitais do evento. Todos os valores
          são variáveis do Figma com code syntax (CSS custom properties) e estilos nomeados — fonte
          única de verdade para designers e para a LLM que vai gerar o código.
        </p>
      </div>
      <HeroArt className="mx-auto mt-6 [zoom:0.62] md:absolute md:-right-4 md:-top-3.5 md:mt-0 lg:[zoom:0.75] 2xl:[zoom:1]" />
    </section>
  )
}
