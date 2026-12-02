## O que muda

<!-- Resumo em uma ou duas frases. Link do nó no Figma, se houver. -->

## Tipo

- [ ] Correção (patch)
- [ ] Novidade compatível — componente, variant, token (minor)
- [ ] Quebra de API (major)
- [ ] Só documentação / infraestrutura

## Definição de pronto (handoff do Figma)

- [ ] Somente tokens semânticos (`--color-*`, escala de espaço, raios) — `pnpm lint:tokens` passa
- [ ] Light e Dark conferidos em `/design-system`
- [ ] Navegação por teclado ok (foco visível, ordem lógica)
- [ ] Estados hover, focus e disabled implementados
- [ ] Testes atualizados (`pnpm test`)
- [ ] Documentação atualizada (página do componente / fundamentos)
- [ ] Changeset adicionado (`pnpm changeset`) se `packages/event-ds/src` mudou

## Lacunas de token

<!-- Regra 7 do handoff: se faltou token, liste aqui em vez de inventar valor. Escreva "Nenhuma" se não houver. -->
