# Ambientes e publicação

[[Music Road|Índice]] · [[MR - Arquitetura|Arquitetura]] · [[MR - Dados locais|Dados locais]] · [[MR - Historico|Histórico]]

| Ambiente | Finalidade | Estado conferido em 10/12/2026 |
| --- | --- | --- |
| [GitHub · Music-Road](https://github.com/gstvoli/Music-Road) | Repositório privado, revisão de mudanças e documentação versionada | Branch `main` acompanha o código da versão principal. As experimentações abaixo devem ser conferidas na prévia. |
| [Music Road · site principal](https://estacao-do-drive-81d57a.verdantcalf1024.chatgpt.site) | Uso recorrente | Versão 7 com trilha, repertório, acompanhamento, teoria, afinador padrão e gravações de violão para o braço. |
| [Music Road · teste de cifras](https://music-road-teste-cifras.verdantcalf1024.chatgpt.site) | Experimentação em um site privado separado | Versão 3 com referências, perfis de afinação, loop e contagem de repetições. A prévia partiu de uma versão anterior do principal e tem armazenamento próprio. |

Criar um commit no GitHub e publicar o site são operações distintas. Para alterar um recurso na prévia ou no principal, identificar o código do ambiente correspondente antes de aplicar o ajuste. Se promover um recurso da prévia, integrar com o código atual e verificar dados, exercícios, teoria, afinador e assets do destino.

Documentação em `docs/` e regras em `AGENTS.md` ficam fora da pasta publicada, `dist/`. Um ajuste apenas nessas notas pode ser versionado sem nova publicação do site.

Quando houver publicação, anotar no [[MR - Historico|histórico]] qual ambiente recebeu a mudança, o commit e os testes executados. Guarde credenciais fora das notas.
