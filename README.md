# Checkers Analyzer — Iteration 2

Esta iteração mantém o núcleo e a camada de regras da etapa anterior, e acrescenta o primeiro fluxo jogável:
aplicação de lances no estado, undo mais consistente e uma interface mínima para selecionar peças e executar jogadas.

## Objetivo desta etapa

Transformar a camada de regras em um fluxo de partida utilizável pelo próprio projeto, sem começar ainda a IA.
A prioridade foi integrar, não reescrever.

---

## Estado atual

### Núcleo
- `js/core/constants.js`
- `js/core/board.js`
- `js/core/move.js`
- `js/core/state.js`
- `js/core/notation.js`

### Regras
- `js/rules/captureRules.js`
- `js/rules/moveGenerator.js`
- `js/rules/promotionRules.js`
- `js/rules/victoryRules.js`
- `js/rules/legality.js`
- `js/rules/applyMove.js`

### Interface mínima
- `index.html`
- `css/style.css`
- `js/ui/boardView.js`
- `js/ui/panelView.js`
- `js/ui/events.js`

### Coordenação
- `js/app.js`

### Testes
- `tests/samples.js`
- `tests/rules.test.js`

---

## O que já funciona

- criação do tabuleiro inicial;
- geração de movimentos legais;
- captura obrigatória;
- múltiplas capturas;
- movimento de dama em diagonal longa;
- promoção ao fim do lance;
- validação de jogadas por comparação com os lances legais;
- aplicação de jogadas ao estado;
- histórico de jogadas;
- desfazer;
- vitória básica por ausência de peças ou de movimentos legais;
- interface mínima com seleção e execução de lances.

---

## O que continua parcial ou ausente

- IA / minimax / alpha-beta;
- avaliação explicável;
- variantes futuras;
- treinador;
- flechas e marcações;
- aberturas;
- integração com persistência externa;
- testes automatizados em CI.

---

## Contratos preservados

### Tabuleiro
A fonte de verdade continua sendo uma matriz 8x8.

- `0` = vazio
- `1` = peça branca
- `2` = dama branca
- `-1` = peça preta
- `-2` = dama preta

### Movimento
Os movimentos seguem representados como objetos com:
- `from`
- `to`
- `captures`
- `path`
- `promotion`
- `kind`
- `turnBefore`
- `turnAfter`
- `meta`

### Regras
A regra dominante continua sendo:
- quando houver captura, apenas capturas são legais;
- entre capturas, são mantidas as sequências com o maior número de peças capturadas disponíveis na posição.

---

## Mudanças principais desta iteração

### Aplicação de jogadas
Foi criado `js/rules/applyMove.js` para concentrar a transformação do estado após um lance legal.

### Interface
Foi criada uma interface mínima em DOM puro:
- clicar em uma peça seleciona;
- clicar em uma casa legal aplica o lance;
- o painel lateral mostra turno, status, histórico e lances legais.

### Estado
O módulo `js/core/state.js` foi ajustado para lidar melhor com snapshots de histórico e undo, sem carregar recursivamente o próprio histórico inteiro.

---

## Próximo passo recomendado

A próxima camada natural é iniciar a parte analítica da engine:

1. `js/engine/evaluation.js`
2. `js/engine/minimax.js`
3. `js/engine/alphabeta.js`
4. `js/engine/ordering.js`

Depois disso, a interface pode começar a exibir:
- melhor lance;
- pior lance;
- linha principal;
- explicações textuais.

---

## Regras para a próxima iteração

Ao receber este projeto novamente:
- ler este README primeiro;
- preservar o núcleo e as regras já criados;
- acrescentar módulos de engine sem remover o fluxo jogável atual;
- atualizar o README ao final;
- manter `applyMove.js` como ponto central da transformação do estado.

---

## Critério de sucesso desta etapa

A etapa é bem-sucedida se:
- o projeto continuar jogável;
- o estado e o undo permanecerem coerentes;
- as regras continuarem válidas;
- a base ficar pronta para a engine de análise.
