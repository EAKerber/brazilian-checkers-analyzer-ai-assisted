# Checkers Analyzer — Bootstrap v1

Este repositório inicia a construção do projeto em etapas pequenas e estáveis.

## Objetivo

Construir um analisador/jogo de **damas brasileiras 8x8** em **HTML/CSS/JS puro**, mas começando pela base estrutural:
- estados;
- tabuleiro;
- representação de jogadas;
- contratos entre módulos;
- preservação do que já existe.

Nesta fase **não** há interface completa, engine de IA ou regras completas.  
A prioridade é deixar a próxima iteração capaz de **ler, entender e complementar** sem reescrever o núcleo.

---

## Estado atual

### Implementado
- `js/core/constants.js`
- `js/core/board.js`
- `js/core/move.js`
- `js/core/state.js`
- `js/app.js` como ponto de entrada mínimo

### O que já funciona
- criação do tabuleiro inicial;
- clonagem do tabuleiro;
- representação de peças;
- criação/serialização básica de movimentos;
- criação de estado inicial da partida;
- histórico de snapshots;
- desfazer básico de estado;
- troca de turno.

### O que ainda está parcial ou ausente
- geração de jogadas legais;
- capturas obrigatórias;
- múltiplas capturas;
- promoção;
- dama brasileira completa;
- vitória/empate;
- IA;
- avaliação;
- análise de variantes;
- interface visual completa.

---

## Contratos principais

### Tabuleiro
O tabuleiro é representado como uma matriz `8x8` de números.

- `0` = vazio
- `1` = dama branca
- `2` = dama branca coroada
- `-1` = peça preta
- `-2` = dama preta coroada

Os módulos de regras e engine devem tratar este formato como a fonte de verdade.

### Estado de partida
O estado da partida é um objeto simples contendo:
- `board`
- `turn`
- `history`
- `future`
- `selected`
- `pendingCapture`
- `gameOver`
- `winner`
- `draw`
- `status`
- `mode`
- `analysis`

Este formato deve ser preservado e estendido, não substituído sem necessidade.

### Movimento
Movimentos são descritos como objetos com:
- `from`
- `to`
- `captures`
- `promotion`
- `kind`
- `turnBefore`
- `turnAfter`
- `path`
- `meta`

O próximo passo deve ampliar isso para suportar:
- capturas múltiplas;
- sequência de lances;
- notação textual.

---

## Estrutura alvo

```text
checkers-analyzer/
├── README.md
├── MANIFEST.json
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── constants.js
│   │   ├── board.js
│   │   ├── move.js
│   │   └── state.js
│   ├── rules/
│   ├── engine/
│   ├── analysis/
│   ├── ui/
│   └── data/
└── tests/
```

As próximas etapas devem tender para esta estrutura sem destruir os módulos já criados.

---

## Ordem recomendada de construção

1. Núcleo de estado
2. Representação de jogadas
3. Geração de movimentos básicos
4. Captura obrigatória
5. Capturas múltiplas
6. Promoção e dama brasileira
7. Vitória/empate
8. Histórico e desfazer completo
9. Testes das regras
10. Avaliação explicável
11. Minimax
12. Alpha-beta
13. Ordenação e cache
14. Variantes
15. Treinador
16. Interface mínima
17. Painel analítico
18. Flechas e marcações
19. Aberturas e estilos

---

## Próximo passo recomendado

O próximo módulo lógico é:

- `js/rules/moveGenerator.js`
- `js/rules/captureRules.js`
- `js/rules/promotionRules.js`
- `js/rules/victoryRules.js`
- `js/rules/legality.js`

Mas antes disso, a próxima iteração pode também fortalecer `js/core/move.js` e `js/core/state.js` para suportarem capturas encadeadas.

---

## Regras para iterações futuras

Ao receber este bootstrap novamente:
- ler este README antes de implementar;
- adicionar novos módulos sem apagar os antigos;
- ampliar contratos em vez de redefini-los;
- atualizar este README ao final;
- registrar o que foi concluído;
- registrar o que ainda falta.

---

## Critério de sucesso desta fase

Este bootstrap cumpre seu papel se a próxima iteração conseguir:
- entender a estrutura sem perguntas adicionais;
- criar o próximo módulo sem quebrar o núcleo;
- usar este README como memória do projeto;
- continuar a evolução de forma incremental.
