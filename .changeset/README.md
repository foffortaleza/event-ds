# Changesets

Cada mudança no pacote `@fof-fortaleza/event-ds` vem acompanhada de um changeset:

```bash
pnpm changeset
```

Escolha o tipo da mudança e descreva-a em uma frase — o texto vai para o `CHANGELOG.md`.

- **patch**: correção sem mudança de API (ex.: ajuste de cor de hover).
- **minor**: novidade compatível (ex.: novo componente, novo `tone`).
- **major**: quebra de API (ex.: prop renomeada, token removido).

No merge para `main`, o workflow **Release** abre o PR "Version Packages". Ao mesclá-lo, o pacote é publicado no npm.
