# Mapa de dependências

[[Music Road|Índice]] · [[MR - Arquitetura|Arquitetura]] · [[MR - Padrao de mudancas|Padrão de mudanças]]

Cada linha segue a direção **quem consome → de onde vem → o que pode mudar**. Consulte também a nota do recurso antes de mudar o contrato.

| Quem consome | De onde vem | O que representa e afeta | Como verificar |
| --- | --- | --- | --- |
| Tutorial do painel | Ações do exercício recomendado, botão Nova sessão e links de `#nav` montados por `app.js` | `tutorial.js` usa esses controles como alvos depois da renderização. Mudar uma ação ou rota pode deslocar o destaque. A abertura automática depende de uma preferência em [[MR - Dados locais]]. | Percorrer os dez passos no desktop e no menu horizontal do celular. Pular, recarregar e reabrir pelo painel. |
| Painel, trilha, histórico, comparação e progresso | `practice/data.js`, `practice/model.js` e tentativas salvas | IDs, timbre, ruído, meta e ordenação de exercícios determinam qual prática aparece e o que conta como concluído. [[MR - Treino e progresso]] | Registrar som limpo e drive, metas atingidas e níveis de ruído diferentes. Conferir a recomendação e o comparador. |
| Progresso por música e histórico | IDs de `songs` e `parts`, `part.clean` e `attempts[].target` | Os IDs ligam as tentativas ao trecho. A marca manual conta para o progresso. `targetName` permite exibir nomes de alvos removidos. [[MR - Dados locais]] | Renomear um trecho, registrar a música inteira e conferir um registro cujo alvo foi removido. |
| Teoria visual e questionários | `theory/content.js`, `view.js`, `lab.js` e `ear.js` | IDs de lições associam texto, demonstrações e exercícios. Eventos musicais definem o que toca e o que é avaliado. [[MR - Teoria e audio]] | Abrir a lição pelo link, executar o exemplo, responder ao exercício e sair durante o áudio. |
| Braço interativo do site principal | Arquivos `violao-corda-1.mp3` a `violao-corda-6.mp3` e intervalo em `theory/view.js` | A casa seleciona a posição dentro do MP3. Mudar a ordem ou os 2,4 s por casa troca a nota ou corta a reprodução. [[MR - Teoria e audio]] | Ouvir corda solta e casa 12, testar duas cordas e clicar em casas rapidamente. |
| Interface do afinador | Microfone, Web Audio e `tuner/pitch.js` | Frequência em Hz e nota-alvo determinam a leitura em cents. A permissão do navegador controla o acesso ao sinal. [[MR - Afinador]] | Testar nota grave, nota aguda, ausência de sinal, permissão negada e saída da tela. |
| Afinador na prévia | `tuner/profiles.js` e perfil selecionado | Seis notas MIDI em ordem da grave à aguda definem as cordas-alvo e os sons de referência. [[MR - Afinador]] | Salvar um perfil, recarregar e conferir a nota-alvo ao alternar entre Mi padrão e Drop D. |
| Repertório e loop na prévia | `references.js`, `clip.js`, YouTube e arquivo de áudio local | Links, ID de vídeo e tempos de início/fim determinam o que pode abrir ou repetir. O iframe depende da permissão de incorporação. [[MR - Repertorio e midia]] | Testar link válido e inválido, vídeo que libera incorporação e áudio local. Conferir o link de saída. |
| BPM sugerido e registro de trecho na prévia | `clip.js`, metrônomo e `attempts[].cleanReps` | A contagem manual determina a meta e a sugestão de andamento. O metrônomo acompanha o BPM configurado. [[MR - Repertorio e midia]] | Salvar três e quatro repetições, verificar o limite de 300 BPM e testar sessões antigas sem contagem. |
| Todas as telas com dados | `app.js`, origem do site e chave do `localStorage` | Uma mudança de chave, origem ou formato altera quais registros são carregados. [[MR - Dados locais]] | Recarregar dados existentes, abrir uma instalação vazia e conferir o outro ambiente separadamente. |

Ao adicionar uma dependência, inclua módulo consumidor, fornecedor, dado ou comportamento compartilhado, fluxo afetado e forma de testar. Se a relação for exclusiva de um ambiente, indique isso na linha.
