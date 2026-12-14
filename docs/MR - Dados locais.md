# Dados locais

[[Music Road|Índice]] · [[MR - Arquitetura|Arquitetura]] · [[MR - Dependencias|Mapa de dependências]]

`dist/js/app.js` carrega e salva o estado JSON em `localStorage`. A versão principal usa `estacao-do-drive-v1` e a prévia usa `music-road-teste-cifras-v1`. Cada origem e perfil do navegador tem seu armazenamento. Trocar o navegador ou abrir a prévia significa usar outro conjunto de dados.

O tutorial usa uma chave separada, `music-road-tutorial-v1`. Ao concluir, pular ou pressionar `Esc`, o valor `visto` desativa a abertura automática nas próximas visitas ao painel. O botão **Ver tutorial** permanece disponível. Se a leitura estiver bloqueada, a abertura é manual. Nenhum registro de treino precisa ser migrado.

| Dado | Significado | Consumidores |
| --- | --- | --- |
| `songs[].id` e `parts[].id` | Identificadores da música e de seus trechos | Repertório, registros, comparação, progresso e rota de prática da prévia |
| `parts[].clean` | Marcação manual de que um trecho foi tocado com ruído controlado | Cartão da música e progresso por música |
| `attempts[].target` | Chave `exercise:<id>` ou `song:<id>:<part>`. `whole` representa a música inteira | Seletor de alvo, recomendações, histórico, comparação e progresso |
| `attempts[].targetName` | Nome registrado, usado quando o alvo atual deixou de existir | Histórico e identificação das sessões antigas |
| `attempts[]` | Data, duração, BPM, timbre, dificuldade, ruído, meta, erros e observações | Painel, histórico, comparação e progresso |
| `attempts[].cleanReps` | Contagem manual opcional de repetições limpas na prévia | Detalhe, comparação e BPM sugerido para a próxima prática |
| `song.references`, `part.tabUrl` e `part.clip` | Links externos e parâmetros do loop na prévia | Repertório e prática de trecho |
| `tuningProfiles` e `activeTuning` | Perfis personalizados e seleção ativa na prévia | Afinador e editor de perfis |

A persistência confirma a escrita antes de substituir o estado em memória. Se o navegador rejeitar a escrita, a interface informa a falha. O evento `storage` atualiza outras abas da mesma origem. Se uma alteração acrescentar campos, testar com registros já existentes e com armazenamento vazio. Se mudar chave ou identificadores, documentar o plano para preservar referências e sessões antigas.

Entradas de treino, marcações de trecho e perfis independem umas das outras. Em particular, `goalMet`, `cleanReps` e `part.clean` representam avaliações distintas. [[MR - Treino e progresso|Critérios de treino]] · [[MR - Repertorio e midia|Mídia dos trechos]] · [[MR - Afinador|Perfis do afinador]]
