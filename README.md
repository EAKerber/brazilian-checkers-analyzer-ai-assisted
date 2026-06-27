# Checkers Analyzer — Iteration 7

Esta iteração amplia a camada de análise e adiciona suporte a aberturas, temas e marcações visuais simples sobre o tabuleiro.

## O que entrou

- detecção de abertura por histórico de lances;
- biblioteca de temas/estilos de jogo;
- anotação visual de linhas sugeridas;
- camada de seta/overlay sobre o tabuleiro;
- preservação do carregamento por `file://`;
- integração do histórico de lances com a análise.

## Estado atual

### Núcleo
- criação do tabuleiro;
- histórico de snapshots;
- undo;
- representação de lances;
- estado com lastMove e moveHistory.

### Regras
- movimento simples;
- captura obrigatória;
- múltiplas capturas;
- promoção;
- validação;
- término básico de partida.

### Engine
- avaliação estática;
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
- overlay de linhas.

## Próximo passo sugerido

A próxima etapa mais útil é tornar a visualização mais analítica e completa:
- destacar ameaças por casa;
- mostrar melhor lance com mais contexto;
- mostrar linhas candidatas no tabuleiro;
- começar o banco de aberturas mais completo;
- usar os temas como configuração real de pesos da avaliação.

## Observação importante

A interface já renderiza sem servidor local. O fluxo atual continua sendo compatível com abrir o HTML diretamente.
