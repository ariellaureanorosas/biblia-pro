# Changelog

Todas as mudanças notáveis deste projeto são documentadas neste arquivo.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não publicado]

### Adicionado

- Testes do plano de saída (`appConfig`: tema bundle/salvo, fundo e camada
  padrão), da escolha de colunas da grade (extraída do hook para função pura
  `chooseGridColumns`) e do `Grip` redimensionável por teclado. Total:
  23 → 34 testes.
- Cobertura com limites mínimos exigidos no CI para a lógica pura da UI e
  para os componentes testados.

## [1.0.1] — 2026-11-16

Release de manutenção: alinha tag, pacote e notas e adiciona a base de
qualidade (testes e lint) que faltava na primeira publicação.

### Adicionado

- 19 testes unitários com Vitest para a lógica pura do painel (rótulos de
  referência, resolução de versão, favoritos e normalização de busca).
- ESLint 10 + typescript-eslint no fluxo local e no CI.
- Workflow **CodeQL** para análise de segurança em JavaScript/TypeScript.
- `CODEOWNERS`, labels de manutenção e Dependabot agrupado por minor/patch.

### Alterado

- Pacote de distribuição renomeado para `biblia-pro-<versão>.zip`, usando o
  `name` do `package.json` como base.
- CI agora executa **lint**, **testes**, **typecheck**, build e empacotamento.
- Dependabot ignora atualizações major, que exigem migração manual.

### Corrigido

- A tag `v1.0.0` apontava para um commit anterior ao pacote publicado. A
  `v1.0.1` publica código, tag e asset a partir do mesmo commit.
- Lógica duplicada entre `App.tsx` e `TypeToJump.tsx` extraída para
  `src/ui/bibleRefs.ts`.

### Documentação

- README redesenhado com banner, capturas reais do painel e tabelas de
  referência.
- Título da página da UI atualizado para **Bíblia PRO**.
- Notas da release v1.0.0 redesenhadas e template para releases futuras.

## [1.0.0] — 2026-11-16

Primeira versão pública, publicada como **Bíblia PRO**.

### Adicionado

- Painel de Bíblia unificado com abas **Livros**, **Capítulo**, **Versículo** e
  **Texto**, no visual do painel nativo do Spresenter.
- Busca rápida no estilo Spotlight: livros, versículos e trechos por referência
  (`jo 3:16`, `1co 13 4-7`) ou por texto (`amor de deus`).
- Digitação direta com o painel em foco (`joa` `3` `16`).
- Favoritos organizados por **pregação**, com renomear, reordenar, excluir e
  **Desfazer**.
- Vários versículos em um único favorito, com projeção **Juntos** ou **1 a 1**.
- Projeção com um clique e navegação por **◀ ▶** / **← →**.
- Herança de **tema**, **fundo por tipo** e **camada** a cada projeção.
- Seções redimensionáveis (altura de Livros, Capítulo/Versículo e Texto; largura
  do Texto), com duplo clique para restaurar e suporte ao teclado.
- Barras de rolagem que aparecem apenas ao rolar ou passar o mouse.
- Grade responsiva com colunas uniformes e números de capítulo/versículo
  contidos nos botões.
- Histórico de projeções com remoção individual e limpeza total.
- `ErrorBoundary` na UI e fallback "Carregando…" para falhas de carregamento.
- Documentação completa (`docs/`), CI, templates de issue/PR e licença MIT.

### Alterado

- Nome de exibição alterado para **Bíblia PRO**.
- Identificador do plugin alterado para `com.beone.biblia-pro`.
- Versão reiniciada em **1.0.0** como primeira versão pública.

### Notas de migração

- O novo `id` faz com que o plugin seja instalado como um plugin novo. Listas,
  favoritos e configurações da versão anterior **não são migrados
  automaticamente**.

[1.0.0]: https://github.com/ariellaureanorosas/biblia-pro/releases/tag/v1.0.0
[1.0.1]: https://github.com/ariellaureanorosas/biblia-pro/releases/tag/v1.0.1
