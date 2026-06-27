# Checkers Analyzer — Iteration 4

Esta iteração adiciona a primeira camada de engine sobre a base jogável.

## Objetivo desta etapa

- preservar o tabuleiro renderizado e jogável;
- adicionar avaliação de posição;
- adicionar busca minimax com poda alpha-beta;
- ordenar jogadas para melhorar a busca;
- expor melhor lance e piores lances no painel;
- manter a estrutura compatível com abertura local por `file://`;
- adicionar coordenadas laterais do tabuleiro;
- preparar transposition table para a próxima expansão.

---

## Estado atual

### Núcleo
- `js/core/constants.js`
- `js/core/board.js`
- `js/core/move.js`
- `js/core/state.js`
- `js/core/notation.js`

### Regras
- `js/rules/promotionRules.js`
- `js/rules/captureRules.js`
- `js/rules/moveGenerator.js`
- `js/rules/victoryRules.js`
- `js/rules/legality.js`
- `js/rules/applyMove.js`

### Engine adicionada nesta iteração
- `js/engine/evaluation.js`
- `js/engine/ordering.js`
- `js/engine/transposition.js`
- `js/engine/alphabeta.js`
- `js/engine/minimax.js`

### Interface
- `js/ui/boardView.js`
- `js/ui/panelView.js`
- `js/ui/events.js`

### Coordenação
- `js/app.js`

### Testes
- `tests/samples.js`
- `tests/rules.test.js`
- `tests/engine.test.js`

---

## O que foi adicionado

### Avaliação
A posição agora recebe uma avaliação heurística com fatores separados:
- material;
- mobilidade;
- centro;
- promoção iminente;
- segurança básica.

A avaliação retorna:
- pontuação total;
- fatores individuais;
- texto resumido;
- contagem de lances legais.

### Busca
Foi adicionada uma busca:
- minimax;
- alpha-beta;
- profundidade configurável;
- linha principal simples.

### Ordenação
As jogadas são ordenadas por prioridade heurística, favorecendo:
- capturas;
- promoções;
- maior ganho material;
- melhor controle posicional.

### Painel
O painel passa a mostrar:
- melhor lance;
- pior lance;
- pontuação da posição;
- fatores da avaliação;
- profundidade usada.

---

## O que já funciona

- abertura local do projeto via `file://`;
- renderização do tabuleiro;
- seleção de peças;
- visualização dos lances legais;
- aplicação de jogadas;
- undo;
- reinício;
- captura obrigatória;
- múltiplas capturas;
- promoção;
- vitória básica;
- avaliação heurística;
- busca minimax/alpha-beta;
- exibição de melhor e pior lance no painel.

---

## O que continua ausente

- IA mais profunda e competitiva;
- transposition table;
- quiescence search;
- aberturas;
- estilos de jogo;
- treinador;
- flechas e marcações;
- persistência;
- exportação/importação;
- testes automatizados fora do navegador.

---

## Contratos importantes

### Avaliação
`evaluatePosition(board, side, options)` retorna:

```js
{
  score,
  perspective,
  factors: { ... },
  summary,
  mobility,
  legalMoves
}
```

### Busca
`searchBestMove(board, side, depth, options)` retorna:

```js
{
  bestMove,
  score,
  depth,
  line,
  orderedMoves,
  topMoves,
  bottomMoves
}
```

### Painel
A interface usa esses dados para mostrar:
- melhor lance;
- três melhores lances;
- três piores lances;
- justificativa curta;
- score da posição.

---

## Próximo passo recomendado

A próxima etapa natural é fortalecer a engine com:
1. refinamento de avaliação;
2. explicação textual dos fatores;
3. painel de variantes mais profundo;
4. classificação didática dos lances do usuário.

Depois disso, a interface pode começar a exibir:
- linha principal completa;
- ranking de lances;
- classificação de qualidade da jogada do usuário.

---

## Regras para próximas iterações

- preservar os arquivos do núcleo e das regras;
- ampliar a engine sem reescrever o que já funciona;
- atualizar README e MANIFEST ao final;
- manter o carregamento compatível com `file://` enquanto ainda não houver empacotamento.
