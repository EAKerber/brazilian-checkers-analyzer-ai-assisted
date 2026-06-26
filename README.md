# Checkers Analyzer — Bootstrap do Projeto

**Versão do bootstrap:** 1  
**Objetivo:** servir como arquivo-base para iterações graduais, com foco em modularização, integração e preservação do que já existir.

---

## 1) Visão do projeto

Construir um jogo/analisador de **damas brasileiras 8x8**, em **HTML/CSS/JS puro**, com crescimento incremental por módulos.  
O foco desta fase não é ter uma interface completa nem uma IA pronta, e sim criar uma estrutura sólida para que cada próxima iteração consiga:

- ler o estado atual do projeto;
- adicionar módulos novos sem destruir os antigos;
- integrar regras, avaliação e análise de forma progressiva;
- documentar claramente o que foi feito e o que falta.

---

## 2) Regras e premissas do projeto

### Variante
- Damas brasileiras 8x8.

### Requisitos de regra
- capturas obrigatórias;
- múltiplas capturas;
- promoção para dama;
- comportamento correto da dama;
- histórico de jogadas;
- desfazer jogada;
- alternância entre lados;
- possibilidade de jogar com ambos os lados;
- possibilidade de pausar a IA e assumir o turno dela.

### Requisitos de análise
- listar melhores jogadas;
- listar piores jogadas;
- explicar o porquê da avaliação;
- mostrar variantes futuras;
- permitir leitura didática das escolhas da engine.

### Requisitos de arquitetura
- modularidade forte;
- evitar reescrita desnecessária;
- preferir adicionar arquivos a substituir arquivos;
- manter contratos estáveis entre módulos;
- usar este README como memória do projeto.

---

## 3) Princípio de desenvolvimento

A próxima iteração deve seguir esta regra:

> **Adicionar antes de substituir.**

Se um módulo já existir, a próxima etapa deve:
1. preservar a responsabilidade original dele;
2. expandi-lo apenas se necessário;
3. documentar no README o que mudou;
4. evitar quebrar dependências já estabelecidas.

---

## 4) Estrutura alvo do repositório

A estrutura abaixo é o destino desejado. Não precisa existir toda agora, mas as próximas iterações devem tender para ela.

```text
checkers-analyzer/
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── core/
│   │   ├── constants.js
│   │   ├── board.js
│   │   ├── move.js
│   │   ├── notation.js
│   │   └── state.js
│   ├── rules/
│   │   ├── moveGenerator.js
│   │   ├── captureRules.js
│   │   ├── promotionRules.js
│   │   ├── victoryRules.js
│   │   └── legality.js
│   ├── engine/
│   │   ├── evaluation.js
│   │   ├── minimax.js
│   │   ├── alphabeta.js
│   │   ├── ordering.js
│   │   └── transposition.js
│   ├── analysis/
│   │   ├── explain.js
│   │   ├── variations.js
│   │   ├── trainer.js
│   │   └── annotations.js
│   ├── ui/
│   │   ├── boardView.js
│   │   ├── panelView.js
│   │   ├── arrows.js
│   │   └── events.js
│   └── data/
│       ├── openings.js
│       └── themes.js
└── tests/
    ├── rules.test.js
    ├── engine.test.js
    └── samples.js
```

---

## 5) Contratos dos módulos

### `js/core/constants.js`
Define constantes do jogo:
- cores;
- tipos de peça;
- estados do jogo;
- valores básicos usados em outros módulos.

### `js/core/board.js`
Responsável por:
- criar o tabuleiro inicial;
- clonar tabuleiros;
- inspecionar casas;
- aplicar transformações básicas de estado.

### `js/core/move.js`
Responsável por:
- representar jogadas;
- representar capturas;
- representar sequências de captura;
- serializar e desserializar movimentos.

### `js/core/state.js`
Responsável por:
- manter o estado completo da partida;
- turno atual;
- histórico;
- undo/redo futuro;
- flags de modo de jogo.

### `js/core/notation.js`
Responsável por:
- notação interna;
- texto de jogadas;
- conversão de estado para forma legível.

---

### `js/rules/moveGenerator.js`
Responsável por:
- gerar jogadas legais;
- distinguir jogadas simples e capturas;
- suportar movimentos de peça e dama;
- preparar base para capturas múltiplas.

### `js/rules/captureRules.js`
Responsável por:
- capturas obrigatórias;
- captura encadeada;
- prioridades quando houver captura disponível.

### `js/rules/promotionRules.js`
Responsável por:
- promoção de peça;
- promoção durante a execução da jogada;
- integração com sequência de captura quando aplicável.

### `js/rules/victoryRules.js`
Responsável por:
- vitória;
- derrota;
- empate;
- ausência de movimentos legais.

### `js/rules/legality.js`
Responsável por:
- validar jogadas;
- impedir lances fora das regras;
- servir como camada de confiança para UI e engine.

---

### `js/engine/evaluation.js`
Responsável por:
- pontuar posição;
- devolver score e fatores;
- ser explicável e ajustável;
- suportar perfis de estilo futuramente.

### `js/engine/minimax.js`
Responsável por:
- busca recursiva;
- escolha de melhor lance;
- retorno de linha principal;
- profundidade configurável.

### `js/engine/alphabeta.js`
Responsável por:
- poda alpha-beta;
- reduzir custo da busca;
- manter compatibilidade com o minimax.

### `js/engine/ordering.js`
Responsável por:
- ordenar lances;
- priorizar capturas e promoções;
- melhorar a eficiência da poda.

### `js/engine/transposition.js`
Responsável por:
- cache de posições;
- evitar recalcular estados repetidos;
- apoiar a expansão de profundidade.

---

### `js/analysis/explain.js`
Responsável por:
- converter pontuação em linguagem humana;
- explicar por que a jogada foi boa ou ruim;
- classificar qualidade do lance.

### `js/analysis/variations.js`
Responsável por:
- gerar variantes futuras;
- listar melhor linha, segunda linha, terceira linha;
- mostrar alternativas relevantes.

### `js/analysis/trainer.js`
Responsável por:
- comparar jogada do usuário com melhor jogada;
- marcar erro, imprecisão, bom lance, excelente lance;
- servir de base para o modo treinador.

### `js/analysis/annotations.js`
Responsável por:
- anotações visuais e textuais;
- destaque de ameaças;
- marcação de casas importantes;
- suporte a setas no futuro.

---

### `js/ui/boardView.js`
Responsável por:
- desenhar o tabuleiro;
- desenhar peças;
- representar seleção e destaque.

### `js/ui/panelView.js`
Responsável por:
- painel lateral;
- histórico;
- informações de análise;
- melhores e piores lances.

### `js/ui/arrows.js`
Responsável por:
- desenhar flechas e marcações;
- destacar linhas sugeridas;
- representar ameaças e variantes.

### `js/ui/events.js`
Responsável por:
- cliques;
- teclado;
- undo;
- pause/resume da IA;
- troca de lado.

### `js/app.js`
Responsável por:
- inicialização;
- conexão entre módulos;
- ciclo principal;
- coordenação geral.

---

## 6) Ordem sugerida de construção

A construção deve seguir esta ordem preferencial:

1. README de coordenação.
2. núcleo de estado.
3. representação de peças e jogadas.
4. geração de movimentos básicos.
5. captura obrigatória.
6. múltiplas capturas.
7. dama brasileira.
8. promoção e vitória.
9. histórico e desfazer.
10. testes das regras.
11. avaliação explicável.
12. minimax.
13. alpha-beta.
14. ordenação e cache.
15. variantes.
16. explicação do lance.
17. treinador.
18. UI mínima.
19. painel analítico.
20. flechas e marcações.
21. aberturas e estilos.

---

## 7) Regras para futuras iterações

Ao receber este arquivo novamente, a próxima iteração deve:

- ler este bootstrap antes de qualquer implementação;
- identificar o próximo módulo mais lógico;
- criar ou ampliar apenas esse módulo;
- não apagar módulos existentes sem motivo claro;
- não reestruturar a arquitetura inteira;
- atualizar este README ao final da etapa;
- registrar o que foi adicionado;
- registrar o que ainda falta.

---

## 8) Formato de atualização esperado no README

Cada nova entrega deve acrescentar no mínimo:

### Estado atual
- o que existe;
- o que funciona;
- o que está parcial.

### Próximo passo recomendado
- qual módulo deve ser feito em seguida;
- por que esse módulo vem agora.

### Dependências
- que arquivos o próximo passo precisa respeitar.

### Observações
- limitações conhecidas;
- decisões importantes;
- pontos a não reverter.

---

## 9) Critério de sucesso desta fase

Este bootstrap será considerado útil se a próxima iteração conseguir:

- entender a arquitetura sem perguntar tudo de novo;
- criar um novo módulo sem destruir os anteriores;
- respeitar os contratos descritos;
- continuar a construção de forma incremental.

---

## 10) Próxima ação sugerida

A próxima etapa ideal é criar os arquivos do **núcleo de estado**:

- `js/core/constants.js`
- `js/core/board.js`
- `js/core/state.js`
- `js/core/move.js`

Esses arquivos devem ser os primeiros módulos reais do projeto.

---

## 11) Nota para a próxima iteração

Se algum detalhe da variante ou da arquitetura precisar ser ajustado, a mudança deve ser feita com foco em **complementar** o bootstrap, e não em apagá-lo.
