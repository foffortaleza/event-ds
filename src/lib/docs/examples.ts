/*
 * Exemplos de anti-padrão exibidos na documentação ("Não faça").
 * Arquivo na allowlist do lint de tokens: estes valores são texto, não estilos aplicados.
 */
export const antiPatternColors = `<div className="bg-[#6E3BF5]" />
<div style={{ color: 'var(--violet-500)' }} />
<div className="bg-violet-500" /> {/* não existe: paleta padrão removida */}`
