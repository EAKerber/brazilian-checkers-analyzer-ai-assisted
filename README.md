# Checkers Analyzer — Iteration 3

Esta iteração corrige o problema de carregamento no navegador quando o projeto é aberto diretamente por `file://`.
A versão anterior usava `type="module"`, o que dispara bloqueios de CORS em alguns navegadores ao abrir o HTML localmente.

## Objetivo desta etapa

- manter o núcleo e as regras já existentes;
- preservar a estrutura modular conceitual;
- converter o carregamento para scripts clássicos em ordem;
- garantir que o tabuleiro renderize sem depender de servidor local;
- manter o fluxo jogável básico.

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

## O que foi corrigido nesta iteração

### 1. Carregamento local
O projeto agora usa scripts clássicos `<script src="..."></script>` em vez de `type="module"`, evitando o erro de CORS ao abrir `index.html` diretamente via `file://`.

### 2. Renderização do tabuleiro
O tabuleiro passa a ser montado pelo DOM em `js/ui/boardView.js`, gerando os 64 botões da malha 8x8.

### 3. Fluxo jogável básico
A interface mínima continua permitindo:
- selecionar uma peça;
- ver lances legais;
- clicar em uma casa de destino;
- aplicar o lance;
- desfazer;
- reiniciar a partida.

### 4. Preservação da base
Os módulos foram mantidos por responsabilidade:
- núcleo de estado;
- regras;
- aplicação do lance;
- UI;
- coordenação.

---

## O que já funciona

- criação do tabuleiro inicial;
- renderização do tabuleiro no navegador local;
- seleção de peças;
- exibição de lances legais;
- captura obrigatória;
- múltiplas capturas;
- movimento de dama em diagonal longa;
- promoção ao fim do lance;
- validação de jogadas;
- aplicação de jogadas ao estado;
- histórico de jogadas;
- desfazer;
- vitória básica por ausência de peças ou de lances legais;
- reinício da partida.

---

## O que continua ausente

- IA / minimax / alpha-beta;
- avaliação explicável;
- variantes futuras;
- treinador;
- flechas e marcações;
- aberturas;
- persistência externa;
- testes automatizados em CI;
- otimizações de busca.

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

## Próximo passo recomendado

A próxima camada natural é iniciar a engine de análise:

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
- manter o carregamento compatível com `file://` enquanto ainda não houver empacotamento;
- atualizar o README ao final;
- não reverter o carregamento clássico sem também fornecer um empacotamento alternativo.

---

## Critério de sucesso desta etapa

A etapa é bem-sucedida se:
- o tabuleiro renderizar ao abrir `index.html` localmente;
- o fluxo jogável permanecer funcional;
- o projeto continuar modular por responsabilidades;
- a próxima iteração possa começar a engine sem consertar o carregamento.
