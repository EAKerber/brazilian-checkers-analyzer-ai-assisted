# Checkers Analyzer — Iteration 6

Esta iteração acrescenta a camada de **análise explicável** sobre a base já jogável e a engine existente.

## O que mudou

### Novos módulos
- `js/analysis/annotations.js`
- `js/analysis/explain.js`
- `js/analysis/variations.js`
- `js/analysis/trainer.js`

### Integrações
- o painel agora exibe leitura da posição;
- a variante principal é mostrada em texto;
- o último lance recebe um relatório didático;
- a classificação do lance usa rótulos como:
  - Excelente
  - Boa
  - Imprecisão
  - Erro
  - Erro Grave

### Ajustes de estado
- o estado passa a registrar o último lance;
- o último lado a mover também é preservado;
- a análise anterior ao lance é guardada para comparação.

---

## Estado atual

### Núcleo
- tabuleiro 8x8;
- representação de peças;
- histórico;
- undo;
- notação;
- carregamento local via `file://`.

### Regras
- captura obrigatória;
- múltiplas capturas;
- movimento de dama;
- promoção;
- validação de legalidade;
- término por ausência de peças ou jogadas.

### Engine
- avaliação explicável em nível de fatores;
- ordenação de lances;
- alpha-beta;
- minimax;
- tabela de transposição.

### Análise
- melhor lance;
- top 3;
- piores 3;
- variante principal;
- leitura de fatores;
- relatório do lance recente.

### UI
- tabuleiro renderizado;
- letras e números nas bordas;
- seleção de casas;
- indicação de destinos legais;
- destaque do último lance;
- painel analítico.

---

## O que continua ausente

- abertura por banco de repertório;
- estilos de jogo configuráveis;
- treinos guiados;
- setas/annotações gráficas;
- persistência de partidas;
- visualização profunda de árvore de variantes;
- modo IA vs IA completo;
- otimizações avançadas de busca.

---

## Próximo passo recomendado

A próxima camada natural é a **persistência analítica** e o refinamento da IA:
1. consolidar `openings.js` e `themes.js`;
2. transformar os rótulos de qualidade em feedback mais rico;
3. adicionar marcadores visuais no tabuleiro para ameaças e linhas sugeridas;
4. separar a busca do turno da exibição para reduzir trabalho repetido.

---

## Regra para a próxima iteração

Ao receber esta base novamente:
- preservar os módulos de análise;
- não remover a explicação do lance recente;
- continuar acrescentando arquivos novos;
- atualizar este README ao final;
- manter compatibilidade com carregamento local enquanto não houver empacotamento.
