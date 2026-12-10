# Repertório e mídia

[[Music Road|Índice]] · [[MR - Treino e progresso|Treino e progresso]] · [[MR - Dados locais|Dados locais]] · [[MR - Dependencias|Mapa de dependências]]

Cada música pode ter trechos com meta, BPM de prática e marcação de ruído controlado. O histórico pode registrar o trecho ou a música inteira. O repertório ajuda a ligar os trechos ao longo das sessões.

## Referências e prática na prévia

- `practice/references.js` prepara buscas externas e valida a URL informada. A música de demonstração é **Do I Wanna Know?**, do Arctic Monkeys. Ela tem referência de cifra no Cifra Club e de tablatura no Songsterr. O Music Road guarda a referência à página de origem. A incorporação usa o player oficial do Chordify quando disponível.
- A rota `#praticar/<id-da-música>/<id-do-trecho>` aciona `practice/clip.js`. A mídia pode vir do YouTube incorporado ou de um arquivo local selecionado. O intervalo exige ao menos um segundo, deve caber na mídia quando a duração for conhecida e pode ser repetido com velocidade configurável.
- `part.clip` guarda `videoId`, `start`, `end` e `rate`, com `audioName` opcional. O navegador abre o áudio local por URL temporária. Ao voltar em outra sessão, selecione novamente o arquivo para reutilizar o intervalo salvo.
- O metrônomo usa `practice/metronome.js`. Com pelo menos quatro repetições limpas registradas manualmente, a próxima prática sugere +5 BPM, até 300 BPM. A contagem é separada da marcação do trecho limpo no repertório.

Quando o iframe for bloqueado, os caminhos de saída são abrir no serviço original ou escolher áudio local. Teste os dois tipos de mídia, os limites do intervalo, a saída da tela e uma tentativa antiga sem contagem antes de alterar essa área.

A importação e exibição interna de tablaturas de terceiros dependem de autorização ou licença e seguem como proposta. Uma referência à origem permite consultar conteúdo no serviço que o publicou. [[MR - Ambientes e publicacao|Onde cada recurso está disponível]]
