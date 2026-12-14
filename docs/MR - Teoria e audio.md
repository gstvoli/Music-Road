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

No código versionado, **Mãos e dedos**, **Leitura musical** e o [[MR - Afinador|afinador]] compartilham notas individuais em `dist/assets/violao/corda-<n>-casa-<f>.mp3`, localizadas por `dist/js/guitar.js`. São as seis cordas soltas e três posições presas: 4ª casa 2 (Mi), 3ª casa 2 (Lá) e 2ª casa 1 (Dó). Essas gravações conservam o decaimento necessário para o Si ligado e para comparar deixar o arpejo soar com abafá-lo no quinto clique. `lab.js` define o instante, a corda, a casa e a duração de cada ataque.

**Origem das nove notas:** [Meta Nylon Guitar, revisão 514c926, CC0](https://github.com/facebookincubator/Meta-open-sound/tree/514c926efecdb3c7812bf00eedf8e5c8d61dd681/systems/instruments/meta-nylon-guitar). Foram usados os arquivos OGG `Vel01Finger`, exceto o Sol solto (`StringG_Vel03Pick_G3`). O silêncio inicial foi aparado, a altura ajustada para Lá4 = 440 Hz e os picos de volume nivelados antes da conversão para MP3 mono a 44,1 kHz. A reprodução usa apenas arquivos servidos pelo próprio site.

Ao editar uma lição, mantenha sua aplicação musical alinhada aos exemplos e à resposta do exercício. Se o ID mudar, revise os links diretos e o vínculo do laboratório. Teste o áudio ao alternar exemplos e ao navegar para fora da lição.

[Open Music Theory](https://viva.pressbooks.pub/openmusictheory/) · [Berklee Ear Training](https://college.berklee.edu/academics/undergraduate/core-music-curriculum/ear-training-core) · [Meta Open Sound · violão de nylon](https://github.com/facebookincubator/Meta-open-sound/tree/main/systems/instruments/meta-nylon-guitar)
