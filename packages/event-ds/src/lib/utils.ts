import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

/**
 * Estilos tipográficos nomeados do Event DS. Registrados no tailwind-merge para que
 * `text-label-m` (tipografia) não seja tratado como cor e descartado ao lado de
 * `text-text-primary`.
 */
const typographyScale = [
  'display-xl',
  'display-l',
  'h1',
  'h2',
  'h3',
  'body-l',
  'body-m',
  'body-s',
  'label-m',
  'label-s',
  'mono-s',
]

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: typographyScale,
    },
  },
})

/** Combina classes condicionalmente e resolve conflitos de utilitários Tailwind. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
