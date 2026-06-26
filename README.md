# Checkers Analyzer — Iteration 1

Este repositório continua a construção modular de um analisador/jogo de damas brasileiras 8x8.
A prioridade desta iteração foi iniciar a camada de regras sem reescrever o núcleo já estabelecido.

## Objetivo desta etapa

Adicionar um conjunto funcional de módulos de regras que permita à próxima iteração:
- gerar jogadas legais;
- aplicar captura obrigatória;
- lidar com múltiplas capturas;
- reconhecer promoção;
- validar lances;
- detectar estados terminais básicos;
- manter contratos claros entre módulos.

---

## Estado atual

### Núcleo existente
- `js/core/constants.js`
- `js/core/board.js`
- `js/core/move.js`
- `js/core/state.js`
- `js/core/notation.js`
- `js/app.js`

### Regras adicionadas nesta iteração
- `js/rules/captureRules.js`
- `js/rules/moveGenerator.js`
- `js/rules/promotionRules.js`
- `js/rules/victoryRules.js`
- `js/rules/legality.js`

### Apoio adicional
- `tests/samples.js`
- `tests/rules.test.js`
- `index.html`
- `css/style.css`

---

## O que já funciona

### Núcleo
- criação do tabuleiro inicial;
- clonagem de tabuleiro e estado;
- representação de jogadas;
- histórico de snapshots;
- desfazer básico;
- troca de turno;
- notação interna simples.

### Regras
- geração de movimentos simples;
- captura obrigatória;
- múltiplas capturas;
- captura de homem em todas as diagonais;
- captura de dama em raio longo;
- movimentos de dama em diagonal longa;
- promoção ao fim do lance;
- validação de jogadas por comparação com a lista legal;
- detecção básica de fim de jogo por ausência de peças ou de jogadas legais.

---

## O que continua parcial ou ausente

- interface de jogo completa;
- aplicação visual de jogadas;
- seleção/arraste de peças;
- IA / minimax / alpha-beta;
- avaliação explicável;
- variantes futuras;
- treinador;
- flechas e marcações;
- aberturas;
- testes automatizados executados em pipeline.

---

## Contratos principais

### Tabuleiro
O tabuleiro continua sendo a fonte de verdade e usa uma matriz `8x8`:

- `0` = vazio
- `1` = peça branca
- `2` = dama branca
- `-1` = peça preta
- `-2` = dama preta

### Movimento
Os movimentos continuam representados por objetos com:
- `from`
- `to`
- `captures`
- `path`
- `promotion`
- `kind`
- `turnBefore`
- `turnAfter`
- `meta`

Nesta etapa, o movimento passa a poder representar:
- captura única;
- múltiplas capturas;
- promoção ao final da sequência.

### Regras
A implementação atual segue o princípio de **captura obrigatória** e, para capturas, mantém apenas as sequências com o maior número de peças capturadas disponíveis na posição.

---

## Observações sobre as regras

Nesta etapa foi priorizado um modelo compatível com damas brasileiras 8x8, com:
- damas voadoras;
- man capturando em diagonal em qualquer direção;
- promoção ao final do lance, não no meio da sequência.

---

## Estrutura alvo

```text
checkers-analyzer/
├── README.md
├── MANIFEST.json
├── index.html
├── css/
├── js/
│   ├── app.js
│   ├── core/
│   ├── rules/
│   ├── engine/
│   ├── analysis/
│   ├── ui/
│   └── data/
└── tests/
```

---

## Próximo passo recomendado

O próximo passo mais lógico é avançar para a aplicação das regras no estado e na interface mínima:

- conectar `generateLegalMoves()` ao fluxo de partida;
- criar uma função de aplicação de jogadas ao estado;
- usar `legality.js` para impedir lances inválidos;
- iniciar uma interface mínima de teste, sem ainda entrar em IA.

Depois disso, a próxima camada natural é avaliação e busca.

---

## Regras para futuras iterações

Ao receber este projeto novamente:
- ler este README antes de implementar;
- preservar os arquivos do núcleo já existentes;
- adicionar módulos novos sem apagar os anteriores;
- atualizar o README com o novo estado;
- registrar o que foi implementado e o que ficou pendente.

---

## Critério de sucesso desta etapa

A etapa é útil se a próxima iteração conseguir:
- gerar jogadas legais a partir do núcleo atual;
- validar lances;
- continuar o projeto sem reestruturar do zero;
- construir sobre o que já existe em vez de substituir.
