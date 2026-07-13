# Histórico de importação

Este arquivo indexa a reconstrução cronológica do projeto a partir dos
artefatos originais. O conteúdo de cada versão deve ser consultado pela tag
correspondente; esta tabela não substitui o código como fonte observável.

| Tag | Data histórica | Fonte | SHA-256 | Arquivos | Evidência |
| --- | --- | --- | --- | ---: | --- |
| `project-v1` | 2026-06-24 22:11 | `checkers_project_v1.zip` | `2277e671de094daccea9c95ce1cc5f05206767fe9f6303fd7afbf66b26a4281e` | 4 | Snapshot exato |
| `project-v2` | 2026-06-24 22:14 | `checkers_project_v2.zip` | `4fac89aa4ddac09d1daba1e3a9c51e6103b8ef3684869bc0264ddf02c5b7d64d` | 4 | Snapshot exato |
| `bootstrap-doc-v1` | 2026-06-25 23:52 | `checkers_bootstrap_readme.md` | `7e7de98cb129249a85eb28d185e9a893967be3cf9b1963cc2d4aca1d805aa82e` | 4 | Documento exato; horário estimado |
| `bootstrap-v1` | 2026-06-25 23:53 | `checkers_analyzer_bootstrap_v1.zip` | `20136e729cb3eb93017d0c477c1d23308378ccaa2eb59c76c2f83d9401ed5ad1` | 13 | Snapshot exato |
| `iteration-01` | 2026-06-25 23:59 | `checkers_analyzer_iteration_1.zip` | `710ae25ff81a5b4895360a68ebe2466a4058dcde5885b72556c660f0a3ee2b3f` | 21 | Snapshot exato |
| `iteration-02` | 2026-06-26 23:13 | `checkers_analyzer_iteration_2.zip` | `e24ac20482ebfc2de61120baf8eede33d03f0055a1df591c9d98b2310854b363` | 25 | Snapshot exato |
| `iteration-03` | 2026-06-26 23:57 | `checkers_analyzer_iteration_3.zip` | `0ca8f591e1ee04225c2209c7ea3d154bb593c71ac23bb98f5875f61cf7bc1668` | 25 | Snapshot exato |
| `iteration-04` | 2026-06-27 00:04 | `checkers_analyzer_iteration_4.zip` | `46e6d15068135dd4c34c3b63b7154c267abddcd44551440d83f44ac5ebce8019` | 26 | Snapshot exato |
| `iteration-05` | 2026-06-27 00:12 | `checkers_analyzer_iteration_5.zip` | `1052417e33945a3b7be928980cabb31cd1596a8926df16bea64def1081a07d3c` | 27 | Snapshot exato |
| `iteration-06` | 2026-06-27 00:20 | `checkers_analyzer_iteration_6.zip` | `b8afe96898f6efb2b144ad71ac46d149215fe7a0d1912e56b4cedcb65bd57f22` | 32 | Snapshot exato |
| `iteration-07` | 2026-06-27 00:34 | `checkers_analyzer_iteration_7.zip` | `8b123fc30cd1ab94f298deb77be1b02516a8278d01cd4fa6870fa66f11e60267` | 35 | Snapshot exato |
| `iteration-08` | 2026-06-27 00:40 | `checkers_analyzer_iteration_8.zip` | `685a5f7741e6c591b785a54abb30eddd51ebfd276d3105098a451bf3d78399a5` | 41 | Snapshot exato |
| `iteration-09-proto` | 2026-07-11 00:26 | `checkers_iteration_9_official.pcf` | `b97f1cf4c16b282ec83bfd3ade35a5c65bce8242351feb7925ed2e76960c411e` | 42 | PCF exato após normalização estrutural |

## PCF e PCI

- `project_sources/checkers_iteration_9_official.pcf` é o snapshot oficial da
  iteração 9.
- `project_sources/checkers_iteration_8_to_9_latest.pci` descreve a transição
  da iteração 8 para a 9 e tem SHA-256
  `1276b522d8274dbc3446a0df99d9b8e8e6b91b3105115ed96db99db916ddff21`.
- A aplicação do PCI sobre a tag `iteration-08` reproduz os 42 arquivos do PCF
  após remover somente a linha vazia estrutural que antecede cada delimitador.

## Validação

- Todas as tags foram comparadas com os snapshots extraídos e coincidem.
- Todos os arquivos JavaScript das versões importadas passaram em verificação
  de sintaxe com Node.js.
- Nas iterações 8 e 9, as suítes de engine e análise passam.
- A suíte de regras falha em `testLegality`: o teste espera que o movimento
  `[1,5] -> [0,4]` seja legal, enquanto a implementação o rejeita. O problema
  foi preservado como estado histórico e não corrigido durante a importação.

## Inconsistências históricas preservadas

- O README da iteração 5 ainda usa o título `Iteration 4`.
- Alguns metadados da `iteration-09-proto` ainda identificam a iteração 8.
- As cópias recebidas com sufixo `(1)` de `project-v1` e `bootstrap-v1` são
  idênticas byte a byte às cópias sem sufixo e não geraram commits duplicados.
