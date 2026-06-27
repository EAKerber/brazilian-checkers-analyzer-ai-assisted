# Checkers Analyzer — Iteration 8

Esta iteração aprofunda a visualização analítica sem mexer no núcleo de regras já estabilizado.

## O que entrou

- mapa de ameaças por casa no tabuleiro;
- heatmap visual sobre o grid;
- setas separadas para variante principal e linhas candidatas;
- avaliação sensível ao tema recomendado pela abertura;
- expansão do livro de aberturas;
- resumo de casas mais tensionadas no painel;
- preservação do carregamento por `file://`.

## Estado atual

### Núcleo
- criação do tabuleiro;
- histórico de snapshots;
- undo;
- representação de lances;
- estado com `lastMove` e `moveHistory`.

### Regras
- movimento simples;
- captura obrigatória;
- múltiplas capturas;
- promoção;
- validação;
- término básico de partida.

### Engine
- avaliação estática com pesos por tema;
- ordenação de lances;
- transposition table;
- alpha-beta;
- minimax;
- melhor/piores lances.

### Análise
- leitura da posição;
- explicação do lance;
- classificação de qualidade;
- variante principal;
- resumo de alternativas;
- abertura detectada;
- tema sugerido;
- overlay de linhas;
- heatmap de ameaças.

## Próximo passo sugerido

A próxima etapa mais útil é transformar o material analítico em modo treinador mais rico:
- comparar melhor lance contra lance jogado com contexto visual;
- destacar a cadeia de captura mais crítica;
- mostrar por que o lance do usuário falhou;
- expandir o livro de aberturas com mais padrões reais;
- começar a guardar análises em formato exportável.

## Observação importante

A interface já renderiza sem servidor local. O fluxo atual continua compatível com abrir o HTML diretamente.
