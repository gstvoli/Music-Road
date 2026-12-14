# Histórico de mudanças

[[Music Road|Índice]] · [[MR - Padrao de mudancas|Modelo de entrada]] · [[MR - Ambientes e publicacao|Ambientes e publicação]]

### 2026-12-14 — exemplos de corda com violão gravado

- **Mudança** — As seis referências do afinador, o arpejo de Lá menor e a melodia da aula de leitura passaram a usar cordas de violão de nylon gravadas. No arpejo, o clique continua marcando o pulso.
- **Dependências e impacto** — `tuner/view.js` e `theory/lab.js` localizam as tomadas por corda e casa em `assets/violao/`. A teoria carrega as notas antes de agendar o exemplo para preservar o ritmo. [[MR - Afinador]] · [[MR - Teoria e audio]] · [[MR - Dependencias]]
- **Verificação** — No Edge local, as seis referências tocaram e ficaram dentro de ±4 cents nas medições a 0,25, 0,5, 0,75 e 1 s. A troca de corda, o início do microfone simulado e a saída da tela interromperam a referência. Conferidos os quatro ataques e os dois finais do arpejo, a duração do Si ligado, o botão Parar, a recuperação de falha de carregamento, o braço na casa 12 e o exercício de percepção de acordes.
- **Referência** — `feat(audio): usar cordas de violão gravadas`. Verificação local, sem publicação do site.

### 2026-12-14 — tutorial de apresentação do painel

- **Mudança** — Adicionado ao código da versão principal um guia para a primeira visita ao painel. Cada um dos dez passos destaca um controle e explica seu uso. É possível avançar, pular e rever o guia pelo painel.
- **Dependências e impacto** — `tutorial.js` acompanha os controles renderizados por `app.js`, inclusive o menu horizontal no celular. A preferência de exibição fica separada das músicas e tentativas. [[MR - Arquitetura]] · [[MR - Dependencias]] · [[MR - Dados locais]]
- **Verificação** — Em Edge local, os dez destaques ficaram visíveis e separados do cartão em cinco tamanhos de tela, de 320 a 1366 px de largura. Conclusão, reabertura, saída por botão e teclado, retorno ao formulário de sessão, link direto para teoria e abertura manual com armazenamento bloqueado funcionaram. Os registros anteriores foram preservados.
- **Referência** — `feat(painel): adicionar tutorial guiado`. Verificação local, sem publicação.

### 2026-12-10 — documentação do projeto e regras de manutenção

- **Mudança** — Criadas notas em Markdown com links para arquitetura, dados, treino, teoria, afinador, repertório, ambientes, dependências e histórico. As regras para alterações futuras ficam em `AGENTS.md` e no [[MR - Padrao de mudancas|padrão de mudanças]].
- **Dependências e impacto** — O [[MR - Dependencias|mapa de dependências]] registra de onde vêm os dados e sinais, quais telas e controles os usam e como verificar mudanças. A [[MR - Ambientes e publicacao|nota de ambientes]] identifica diferenças entre o site principal e a prévia.
- **Verificação** — Links internos e caminhos de código conferidos contra os arquivos dos dois ambientes. A documentação fica fora dos arquivos publicados.
- **Referência** — `docs(obsidian): documentar o Music Road`.

### 2026-12-10 — prática de trechos na prévia

- **Mudança** — Loop de vídeo ou áudio local, velocidade, metrônomo e contagem manual de repetições para praticar um trecho. A demonstração usa **Do I Wanna Know?**.
- **Dependências e impacto** — A rota de prática usa os IDs da música e do trecho. `part.clip` guarda parâmetros do loop e `attempts[].cleanReps` alimenta o histórico, a comparação e a sugestão de andamento. [[MR - Repertorio e midia]] · [[MR - Dados locais]]
- **Verificação** — Loop de áudio local conferido. Player de vídeo sujeito à permissão de incorporação e à disponibilidade no navegador.
- **Referência** — Site privado de teste de cifras, versão 3.

### 2026-12-09 — gravações de violão para o braço interativo

- **Mudança** — O site principal passou a tocar gravações de violão de nylon nas 78 posições do primeiro tópico da teoria.
- **Dependências e impacto** — `theory/view.js` usa uma faixa por corda, com intervalos de 2,4 s por casa. O conteúdo referencia a origem das gravações. [[MR - Teoria e audio]]
- **Referência** — Site principal, versão 7. [PR #3](https://github.com/gstvoli/Music-Road/pull/3)

### 2026-12-09 — estudo de postura, dedilhado e técnica das mãos

- **Mudança** — Adicionadas lição de mãos e dedos e prática guiada de aplicação no site principal.
- **Dependências e impacto** — O conteúdo da lição e seu laboratório mostram a coordenação das mãos. O catálogo de exercícios liga a prática ao progresso na trilha. [[MR - Teoria e audio]] · [[MR - Treino e progresso]]
- **Referência** — [PR #2](https://github.com/gstvoli/Music-Road/pull/2)
