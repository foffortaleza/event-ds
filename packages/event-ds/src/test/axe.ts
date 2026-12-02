import axe from 'axe-core'
import { expect } from 'vitest'

/** Roda o axe no container. Contraste é verificado visualmente (o jsdom não calcula cores). */
export async function expectNoAxeViolations(container: HTMLElement) {
  const results = await axe.run(container, {
    rules: { 'color-contrast': { enabled: false } },
  })
  expect(results.violations.map((violation) => `${violation.id}: ${violation.help}`)).toEqual([])
}
