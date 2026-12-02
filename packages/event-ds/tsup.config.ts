import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: 'es2022',
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // Sem "use client": como no shadcn/ui, os componentes renderizam em Server Components;
  // handlers (onClick, onChange) só podem ser passados a partir de Client Components.
})
