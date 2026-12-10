# Teoria e áudio

[[Music Road|Índice]] · [[MR - Arquitetura|Arquitetura]] · [[MR - Dependencias|Mapa de dependências]] · [[MR - Treino e progresso|Treino e progresso]]

No site principal, a trilha contém notas e braço, mãos e dedos, leitura musical, pulso e subdivisão, ritmo e compassos, intervalos, escalas, acordes, tonalidade, percepção auditiva, blues e forma musical. As lições combinam explicação, exemplos na guitarra ou no violão, aplicação e referências.

| Arquivo | Papel |
| --- | --- |
| `dist/js/theory/content.js` | Texto, IDs, exemplos, perguntas e fontes de cada lição |
| `dist/js/theory/view.js` | Apresentação das lições, reprodução com Web Audio e mapeamento corda/casa para as gravações do site principal |
| `dist/js/theory/lab.js` | Controles interativos de leitura, ritmo, mãos e exercícios de escuta, conforme o ambiente |
| `dist/js/theory/ear.js` | Rodadas, alternativas e eventos musicais dos exercícios de percepção |

O tópico **Notas e braço da guitarra** no site principal usa seis MP3 gravados de violão de nylon a partir do Meta Open Sound, com licença CC0. Cada faixa guarda 13 posições em ordem de casa 0 a 12. A casa determina o trecho a partir de `casa × 2,4 s`. Se trocar as faixas ou a divisão, atualizar a origem e o mapeamento, testar alturas e conferir o carregamento por HTTP. A estrutura mantém os exemplos rítmicos e de percepção com síntese deliberada para isolar pulso e altura.

Ao editar uma lição, mantenha sua aplicação musical alinhada aos exemplos e à resposta do exercício. Se o ID mudar, revise os links diretos e o vínculo do laboratório. Teste o áudio ao alternar exemplos e ao navegar para fora da lição.

[Open Music Theory](https://viva.pressbooks.pub/openmusictheory/) · [Berklee Ear Training](https://college.berklee.edu/academics/undergraduate/core-music-curriculum/ear-training-core) · [Meta Open Sound · violão de nylon](https://github.com/facebookincubator/Meta-open-sound/tree/main/systems/instruments/meta-nylon-guitar)
