# Arquitetura

[[Music Road|Índice]] · [[MR - Dependencias|Mapa de dependências]] · [[MR - Ambientes e publicacao|Ambientes e publicação]]

O site usa HTML, CSS e módulos JavaScript rodando no navegador. `dist/` contém os arquivos servidos pelo site. `dist/index.html` carrega os estilos e `dist/js/app.js`. A navegação usa o fragmento da URL, como `#repertorio`, `#teoria` e `#afinador`.

| Caminho | Responsabilidade |
| --- | --- |
| `dist/js/app.js` | Navegação, montagem das telas, eventos dos formulários, persistência e atualização da interface |
| `dist/js/tutorial.js` e `dist/styles/tutorial.css` | Tutorial de dez passos do painel. Destaca os controles reais em um diálogo modal, acompanha a rolagem do menu no celular e pode ser reaberto por **Ver tutorial**. |
| `dist/js/practice/data.js` e `model.js` | Catálogo de exercícios, chaves de prática, critérios de progresso e recomendações. [[MR - Treino e progresso]] |
| `dist/js/theory/` | Lições, exemplos interativos, reprodução de áudio e exercícios de percepção. [[MR - Teoria e audio]] |
| `dist/js/tuner/` | Interface do afinador e detecção de frequência. A prévia adiciona perfis. [[MR - Afinador]] |
| `dist/js/practice/references.js`, `clip.js` e `metronome.js` | Referências externas, prática em loop e metrônomo modular, presentes na prévia. [[MR - Repertorio e midia]] |
| `dist/styles/` e `dist/assets/` | Estilos e recursos servidos pelo navegador, incluindo as gravações do braço no site principal |

Ao renderizar a próxima tela, `app.js` encerra áudio da teoria e captura do afinador. A prévia também descarta a prática de trecho quando o estado de navegação exige. Esses pontos de encerramento evitam áudio sobreposto, reprodução de mídia em segundo plano e microfone ativo após sair da tela.

A prática usa [[MR - Dados locais|dados locais do navegador]]. O afinador trabalha com o sinal do microfone no cliente. Players em iframe na prévia têm o ciclo de vida e a disponibilidade do serviço de origem.

Para desenvolvimento, execute `python -m http.server 8000 --directory dist` a partir da raiz e abra `http://localhost:8000`. O microfone precisa de permissão e de um contexto aceito pelo navegador, como localhost ou HTTPS.
