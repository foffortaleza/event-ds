import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

export type CodeLang = 'tsx' | 'css' | 'bash' | 'json'

// Cores definidas por variáveis CSS (.code-block em globals.css), mapeadas para tokens.
const theme = createCssVariablesTheme({
  name: 'event-ds',
  variablePrefix: '--shiki-',
  variableDefaults: {},
  fontStyle: true,
})

let highlighter: Promise<HighlighterCore> | undefined

function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: [
      import('shiki/langs/tsx.mjs'),
      import('shiki/langs/css.mjs'),
      import('shiki/langs/bash.mjs'),
      import('shiki/langs/json.mjs'),
    ],
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

export async function highlight(code: string, lang: CodeLang) {
  const instance = await getHighlighter()
  return instance.codeToHtml(code, { lang, theme: 'event-ds' })
}
