const omt = 'https://viva.pressbooks.pub/openmusictheory/';
const chapter = (title, slug) => ['Open Music Theory · ' + title, omt + 'chapter/' + slug + '/'];
const fundamentals = ['Open Music Theory · Fundamentos', omt + 'part/fundamentals/'];

export const theoryLessons = [
  {
    id:'braco', icon:'strings', color:'coral', title:'Notas e braço da guitarra',
    intro:'Encontre notas pelo nome, leia tablaturas e descubra por que a mesma nota aparece em mais de um lugar.',
    sections:[
      ['Da cifra ao nome da nota','A, B, C, D, E, F e G correspondem a Lá, Si, Dó, Ré, Mi, Fá e Sol. Na afinação padrão, as cordas soltas da mais grossa para a mais fina são E, A, D, G, B e E. As duas cordas Mi estão separadas por duas oitavas.'],
      ['Tom, semitom e oitava','Cada casa avança um semitom. Duas casas na mesma corda somam um tom. Entre as notas naturais, Mi–Fá e Si–Dó já estão a um semitom. As demais vizinhas naturais ficam a um tom. Um sustenido (♯) eleva a nota um semitom e um bemol (♭) a abaixa um semitom. Na guitarra temperada, Dó♯ e Ré♭ podem soar na mesma casa. O nome depende da função da nota.'],
      ['Como ler uma tablatura','A linha de cima representa a 1ª corda, a mais aguda. A linha de baixo representa a 6ª, a mais grave. O número indica a casa e 0 indica corda solta. Leia da esquerda para a direita e toque juntos os números empilhados. Uma tablatura sem figuras rítmicas precisa de uma contagem ou de uma referência auditiva para indicar quando tocar.'],
    ],
    example:{
      title:'Um Lá em dois lugares',
      text:'Compare a 5ª casa da 6ª corda e a 5ª corda solta. Na afinação padrão, ambas soam Lá na mesma oitava. Depois compare a 5ª corda solta com a 12ª casa dela. O segundo Lá está uma oitava acima.',
      labels:['Posição','Nota','Compare'],
      rows:[['6ª corda, casa 5','Lá (A₂)','Mesmo som da 5ª solta'],['5ª corda, casa 0','Lá (A₂)','Corda solta'],['5ª corda, casa 12','Lá (A₃)','Uma oitava acima']]
    },
    widget:'fretboard',
    practice:'Toque o Lá da 6ª corda, na casa 5, no tempo 1. Encerre no tempo 2. Toque a 5ª solta no tempo 3 e encerre no tempo 4. Escute se a primeira corda continua vibrando depois da troca. Faça em som limpo e depois com drive.',
    exercise:'soltas-1',
    quiz:{question:'Qual nota está na 3ª casa da 5ª corda?', options:['Si (B)','Dó (C)','Ré (D)'], answer:1, why:'A 5ª corda solta é Lá. Da casa 0 à 3, você passa por Lá♯/Si♭, Si e Dó.'},
    sources:[['Fender · Afinação padrão','https://www.fender.com/articles/setup/standard-tuning-how-eadgbe-came-to-be'],['Fender · Como ler tablaturas','https://www.fender.com/articles/techniques/how-to-read-tabs'],fundamentals,['Meta Open Sound · Gravações de violão de nylon (CC0)','https://github.com/facebookincubator/Meta-open-sound/tree/main/systems/instruments/meta-nylon-guitar']]
  },
  {
    id:'maos-e-dedos', icon:'hand', color:'violet', title:'Mãos e dedos',
    intro:'Ajuste a posição das mãos, escolha os dedos para cada nota e pratique o ataque com palheta ou com dedilhado.',
    sections:[
      ['Apoio e alcance','Apoie o instrumento de modo que ele fique firme enquanto você muda a mão de posição. Deixe o ombro relaxado e ajuste a altura do braço para tocar com o punho confortável. Para uma nota isolada, experimente apoiar de leve o polegar atrás do braço. A posição do polegar pode mudar quando você troca de acorde ou faz um bend.'],
      ['Ponta do dedo e pressão','Coloque a ponta do dedo perto do traste que fecha a casa na direção da ponte. Toque a nota e reduza a pressão até surgir trastejo. Aumente de novo só o suficiente para a nota ficar clara. Ao encerrar uma nota presa, alivie a pressão mantendo o dedo em contato com a corda. Encerre uma nota solta com um toque leve da mão que estiver livre.'],
      ['Digitação da mão do braço','Os números 1, 2, 3 e 4 indicam indicador, médio, anelar e mínimo. Na tablatura, o número da linha indica a casa. Para sentir a diferença, toque as casas 5, 6, 7 e 8 com os dedos 1, 2, 3 e 4. Depois toque um riff curto e escolha a digitação que deixa o próximo dedo perto da próxima nota. Se a distância aumentar, desloque a mão para alcançar com conforto.'],
      ['Ataque com palheta','Apoie a palheta entre polegar e indicador e exponha só a ponta necessária para passar pela corda. Toque quatro notas com movimentos pequenos, alternando para baixo e para cima. Ao trocar de corda depois de três ataques, o quarto começa para cima. Repita com drive no mesmo andamento e escute a corda que acabou de deixar.'],
      ['Dedilhado com P–I–M–A','Na mão que ataca, P é polegar, I é indicador, M é médio e A é anelar. Um arpejo é um acorde tocado uma nota por vez. No exemplo abaixo, o polegar toca o baixo e os outros dedos tocam as cordas agudas. Ouça cada ataque e ajuste a força do polegar se o baixo encobrir as notas agudas.'],
      ['Baixo alternado e corte do som','Quando o arpejo estiver no pulso, alterne o baixo de Lá menor entre a 5ª corda solta e a 4ª corda na casa 2. Mantenha I–M–A nas cordas 3–2–1. Experimente sustentar as notas ao longo do compasso e cortar todas juntas no clique seguinte. Essa escolha também serve para uma pausa de riff ou para preparar a troca de acorde.']
    ],
    example:{
      title:'Lá menor com P–I–M–A',
      text:'Monte Lá menor com o médio na 4ª corda, casa 2, o anelar na 3ª, casa 2, e o indicador na 2ª, casa 1. Toque uma nota por clique a 60 BPM.',
      labels:['Tempo','Corda e casa','Dedo de ataque','Som'],
      rows:[
        ['1','5ª corda solta','P · polegar','Lá'],
        ['2','3ª corda, casa 2','I · indicador','Lá'],
        ['3','2ª corda, casa 1','M · médio','Dó'],
        ['4','1ª corda solta','A · anelar','Mi']
      ]
    },
    widget:'fingering',
    practice:'Faça três voltas de um dos exercícios. Depois aplique a mesma técnica a dois compassos de uma música do seu repertório. Compare quanto cada nota dura e ouça a transição para a próxima corda.',
    exercise:'digitacao-1',
    exerciseLabel:'Praticar digitação',
    relatedExercises:[['palhetada-1','Praticar palhetada'],['dedilhado-1','Praticar dedilhado']],
    quiz:{question:'Depois de P–I–M–A em Lá menor, como você pode parar as quatro notas juntas?',options:['Aliviar a pressão e tocar de leve também nas cordas soltas.','Apertar com mais força e deixar as cordas soltas vibrarem.','Repetir o ataque da 5ª corda no clique da pausa.'],answer:0,why:'As cordas pressionadas e as cordas soltas precisam parar no mesmo pulso. O toque leve interrompe a vibração das soltas.'},
    sources:[
      ['This is Classical Guitar · Nomes dos dedos','https://www.thisisclassicalguitar.com/finger-names-for-classical-guitar/'],
      ['This is Classical Guitar · Posição dos dedos da mão do braço','https://www.thisisclassicalguitar.com/alignment-exercises-left-hand/'],
      ['Gibson · Pressão e posição da mão do braço','https://www.gibson.com/en-gb/blogs/gibson-gazette/video-beginner-hints-and-tips-on-fretting-when-playing-guitar'],
      ['Fender · Como segurar a palheta','https://www.fender.com/articles/techniques/get-a-grip-how-to-hold-a-pick'],
      ['Fender · Palhetada alternada','https://www.fender.com/articles/techniques/how-to-guitar-solo'],
      ['Berklee Online · Fundamentos do dedilhado','https://online.berklee.edu/takenote/acoustic-guitar-techniques-to-move-past-beginner-level/']
    ]
  },
  {
    id:'leitura', icon:'book', color:'violet', title:'Leitura musical',
    intro:'Leia altura e duração na partitura e encontre no braço as notas que você viu no papel.',
    sections:[
      ['Pauta e clave de Sol','A pauta tem cinco linhas e quatro espaços, contados de baixo para cima. Na clave de Sol, a segunda linha é Sol. Da primeira à quinta linha, leia Mi, Sol, Si, Ré e Fá. Nos espaços, leia Fá, Lá, Dó e Mi. Linhas suplementares estendem a pauta. O Dó logo abaixo dela usa uma linha suplementar.'],
      ['Como levar a nota ao braço','Na escrita usual para guitarra e violão, o instrumento soa uma oitava abaixo das alturas escritas. O Mi da primeira linha pode ser tocado na 4ª corda, casa 2. O Sol da segunda linha pode ser tocado na 3ª corda solta e o Si da terceira, na 2ª corda solta. A partitura indica a nota e, em alguns casos, a corda ou a digitação. A tablatura indica a posição diretamente.'],
      ['Figuras, pausas e ponto de aumento','A posição da cabeça indica a altura. O formato da cabeça, a haste e as bandeirolas ajudam a ler a duração. Em 4/4, uma semínima vale um tempo e uma mínima vale dois. Um ponto acrescenta metade da duração da figura. Uma semínima pontuada dura um tempo e meio. Pausas ocupam tempo também. Conte e silencie a corda pela duração indicada.'],
      ['Ligadura de prolongamento','A ligadura de prolongamento junta duas notas consecutivas da mesma altura. Faça um único ataque e some as durações, inclusive se houver uma barra de compasso no meio. No exemplo abaixo, o Si começa no terceiro tempo, cruza a barra e dura três tempos e meio. A próxima palhetada ocorre no “e” do tempo 2 do segundo compasso.'],
      ['Acidentes e repetições','Sustenido eleva a nota, bemol abaixa e bequadro cancela um acidente. Uma armadura, junto da clave, indica quais notas recebem sustenidos ou bemóis em toda a peça até uma mudança de armadura. Um acidente escrito durante o compasso normalmente vale para aquela altura até a próxima barra. Ao chegar ao sinal de repetição final, volte ao sinal inicial correspondente ou ao começo se ele não estiver marcado. Com casas 1 e 2, toque a casa 1 na primeira passagem e siga pela casa 2 na segunda.'],
    ],
    example:{
      title:'Da pauta às cordas',
      text:'A melodia abaixo usa três posições. Conte em 4/4 e dê um só ataque no Si ligado. Leia a contagem e depois experimente tocar olhando a pauta.',
      labels:['Compasso','Nota','Duração e entrada','Posição sugerida'],
      rows:[['1','Mi','Semínima no tempo 1','4ª corda, casa 2'],['1','Sol','Semínima no tempo 2','3ª corda solta'],['1–2','Si','Mínima no tempo 3 ligada a uma semínima pontuada','2ª corda solta'],['2','Sol','Colcheia no “e” do tempo 2','3ª corda solta'],['2','Mi','Semínima no tempo 3','4ª corda, casa 2'],['2','Pausa','Pausa de semínima no tempo 4','Silencie as cordas']]
    },
    widget:'notation',
    practice:'Conte um compasso de entrada a 60 BPM. Bata palmas nos ataques da partitura, cante as três alturas e toque. Ao trocar de corda, pare a anterior para que só uma nota soe. Em seguida, escreva um compasso de quatro tempos com duas notas e uma pausa.',
    exercise:'soltas-1',
    quiz:{question:'Como tocar a mínima ligada a uma semínima pontuada de mesma altura em 4/4?',options:['Faça dois ataques e some as durações.','Faça um ataque e sustente por três tempos e meio.','Faça um ataque e sustente por dois tempos e meio.'],answer:1,why:'A mínima vale dois tempos e a semínima pontuada vale um e meio. A ligadura prolonga o primeiro ataque pelos três tempos e meio.'},
    sources:[chapter('Pauta e claves','notation-of-notes-clefs-and-ledger-lines'),chapter('Figuras, pausas, pontos e ligaduras','notating-rhythm'),['This is Classical Guitar · Clave e oitava da guitarra','https://www.thisisclassicalguitar.com/theory-clef-arranging/'],['Carnegie Mellon · Sinais de repetição e finais alternativos','https://www.cmu.edu/cfa/music/pdf-documents/academic-documents/music-technology-projects/Formal_Semantics_for_Music_Notation_Control_Flow.pdf#page=17']]
  },
  {
    id:'ritmo', icon:'metronome', color:'mint', title:'Pulso, compasso e subdivisão',
    intro:'Conte o riff enquanto toca e mantenha a referência de tempo quando entra uma pausa.',
    sections:[
      ['Pulso, andamento e compasso','O pulso é a batida regular que você pode marcar com o pé. O andamento indica quantas dessas batidas passam em um minuto. Em 4/4, há quatro tempos de semínima por compasso. A 60 BPM, cada tempo dura um segundo. Conte 1–2–3–4 e recomece no 1 a cada compasso.'],
      ['Duração e silêncio','Em 4/4, uma semibreve ocupa quatro tempos, uma mínima ocupa dois, uma semínima ocupa um, uma colcheia ocupa meio e uma semicolcheia ocupa um quarto de tempo. Cada figura tem uma pausa de duração correspondente. Se há uma pausa no tempo 4, silencie as cordas e continue contando até o próximo 1.'],
      ['Colcheias retas, tercinas e shuffle','Conte “1 e 2 e 3 e 4 e” para dividir cada tempo em duas metades iguais. Para a aproximação do shuffle em tercinas, divida cada tempo em três e ataque na primeira e na terceira partes. O segundo ataque chega mais tarde que nas colcheias retas. Em gravações, a proporção pode variar com a interpretação.'],
    ],
    example:{
      title:'Um compasso com duas pausas',
      text:'Toque uma nota grave nos ataques indicados e abafe nas pausas. O segundo ataque de cada par cai no “e”. O pé continua marcando os quatro números.',
      labels:['Contagem','1','e','2','e','3','e','4','e'],
      rows:[['Guitarra','Toque','Toque','Toque','Toque','Pausa','Pausa','Toque','Pausa']]
    },
    widget:'rhythm',
    practice:'Marque o pé a 60 BPM e toque quatro compassos de colcheias retas numa corda. Depois repita em shuffle. No último compasso de cada volta, pare de tocar no tempo 4 e volte no 1. Registre se você adiantou o retorno ou deixou uma corda vibrar durante a pausa.',
    exercise:'ritmo-1',
    quiz:{question:'Se o pulso continua no mesmo BPM, o que muda ao passar de colcheias retas para shuffle?',options:['O segundo ataque de cada tempo acontece mais tarde.','O compasso passa a ter três tempos.','O metrônomo precisa dobrar de velocidade.'],answer:0,why:'No modelo em tercinas, o segundo ataque cai a 2/3 do tempo. Nas colcheias retas, ele cai na metade. A duração total do tempo permanece igual.'},
    sources:[chapter('Valores rítmicos e pausas','notating-rhythm'),chapter('Compasso simples','simple-meter-and-time-signatures'),['Berklee Online · Subdivisão em swing e shuffle','https://online.berklee.edu/takenote/country-music-guitar-essentials-chicken-pickin-string-bending-and-more/']]
  },
  {
    id:'compassos', icon:'metronome', color:'mint', title:'Ritmo e compassos',
    intro:'Reconheça onde começa cada compasso, agrupe subdivisões e pratique entradas fora do tempo forte.',
    sections:[
      ['Lendo a fórmula de compasso','O denominador indica a figura usada na contagem escrita: 4 representa a semínima, 8 representa a colcheia. O numerador indica quantas dessas unidades cabem no compasso. Depois, identifique o pulso que o corpo acompanha. Em 3/4, são três pulsos de semínima. Em 6/8, normalmente são dois pulsos de semínima pontuada, cada qual reunindo três colcheias.'],
      ['Simples e composto','No compasso simples, cada pulso se divide normalmente em duas partes iguais. No composto, divide-se normalmente em três. Em 3/4 e 6/8 cabem seis colcheias, com agrupamentos diferentes. Conte “1 e 2 e 3 e” no 3/4 e “1 la li 2 la li” no 6/8. Marque o pé nos números. Em 9/8 e 12/8, o agrupamento composto mais comum tem três e quatro pulsos, respectivamente.'],
      ['Acento, contratempo e síncope','Acentuar é destacar uma nota por volume, ataque ou duração. Tocar no “e”, enquanto o pé marca o número, coloca a nota na parte fraca do tempo. Para ouvir uma síncope, ataque no “e” do 2 e sustente sobre o 3 sem repetir o ataque. O pé mantém a contagem enquanto a nota atravessa uma posição que você esperava ouvir marcada.'],
      ['Anacruse e entradas','Uma anacruse é uma entrada antes do primeiro tempo forte do primeiro compasso completo. Se a melodia começa no “e” do 4, conte o 4 e toque no “e” antes de chegar ao 1. Em grupo, combine a contagem de entrada com quem toca junto para que todos cheguem ao 1 no mesmo momento.'],
    ],
    example:{
      title:'Como agrupar as colcheias',
      text:'Em cada contagem, os números indicam onde o pé marca o pulso. Ouça o exemplo e tente manter esse movimento enquanto bate palmas nas subdivisões.',
      labels:['Compasso','Pulsos por compasso','Unidade de pulso','Contagem'],
      rows:[['2/4','2','Semínima','1 e | 2 e'],['3/4','3','Semínima','1 e | 2 e | 3 e'],['4/4','4','Semínima','1 e | 2 e | 3 e | 4 e'],['6/8','2','Semínima pontuada','1 la li | 2 la li'],['9/8','3','Semínima pontuada','1 la li | 2 la li | 3 la li'],['12/8','4','Semínima pontuada','1 la li | 2 la li | 3 la li | 4 la li']]
    },
    widget:'meter',
    practice:'Toque seis ataques iguais de uma nota grave. Primeiro, agrupe em 2+2+2 e acentue o primeiro ataque de cada par. Depois, agrupe em 3+3 e acentue o primeiro de cada trio. Mantenha a velocidade das colcheias nessa comparação. Em 4/4, pratique também um ataque no “e” do 2 que continue soando pelo tempo 3.',
    exercise:'ritmo-1',
    quiz:{question:'Seis colcheias agrupadas em dois pulsos de três correspondem a qual compasso?',options:['3/4','6/8','2/4'],answer:1,why:'O 6/8 costuma ser sentido como dois pulsos de semínima pontuada. No 3/4, as seis colcheias se agrupam em três pulsos de duas.'},
    sources:[chapter('Compasso simples','simple-meter-and-time-signatures'),['Open Music Theory · Compasso composto','https://pressbooks.nebraska.edu/openmusictheory/chapter/compound-meters-and-time-signatures/'],chapter('Síncope na música popular','rhythm-and-meter-in-pop-music'),chapter('Contagem e anacruse','examples-for-sight-counting-and-sight-singing')]
  },
  {
    id:'intervalos', icon:'target', color:'violet', title:'Intervalos',
    intro:'Meça a distância entre duas notas e reconheça o som das terças, quintas, sétimas e oitavas.',
    sections:[
      ['Número e qualidade','Um intervalo tem um número e uma qualidade. Para achar o número, conte os nomes das notas, incluindo as duas pontas. Lá–Si–Dó soma três nomes e forma uma terça. Lá–Dó tem três semitons e é uma terça menor. Lá–Dó♯ tem quatro semitons e é uma terça maior.'],
      ['Na guitarra','Na mesma corda, subtraia as casas quando a segunda nota é mais aguda. Entre cordas, leve em conta a afinação de cada uma. De Sol (3ª corda) para Si (2ª corda), as soltas estão a quatro semitons. A diferença é de cinco semitons na maioria dos demais pares vizinhos.'],
      ['Intervalos em sequência ou juntos','Quando você toca duas notas uma depois da outra, ouve a distância na melodia. Quando as toca juntas, ouve a relação harmônica. Alterar uma terça muda a qualidade da tríade. A quinta justa, sozinha com a fundamental, é a base do power chord.'],
    ],
    example:{
      title:'Intervalos a partir de Lá na 5ª corda',
      text:'Use a corda solta como referência. Toque Lá, depois a nota da coluna abaixo. Quando quiser ouvir as duas juntas, encontre o Lá equivalente na 6ª corda, casa 5.',
      labels:['Intervalo','Semitons','Casa na 5ª corda','Nota'],
      rows:[['Terça menor','3','3','Dó'],['Terça maior','4','4','Dó♯'],['Quarta justa','5','5','Ré'],['Quinta diminuta','6','6','Mi♭'],['Quinta justa','7','7','Mi'],['Sétima menor','10','10','Sol'],['Oitava justa','12','12','Lá']]
    },
    practice:'Alterne Lá–Dó, Lá–Dó♯ e Lá–Mi. Identifique em voz alta cada intervalo. Depois repita com drive e abafe a 5ª corda entre os pares. Use a mesma posição da mão direita para comparar quais sons vêm do intervalo e quais vêm da ressonância.',
    exercise:'direita-1',
    quiz:{question:'Lá–Mi é qual intervalo quando o Mi está sete semitons acima?',options:['Quarta justa','Quinta justa','Sétima menor'],answer:1,why:'Lá–Si–Dó–Ré–Mi soma cinco nomes. Sete semitons qualificam essa quinta como justa.'},
    sources:[fundamentals,['Fender · Intervalos da afinação padrão','https://www.fender.com/articles/setup/standard-tuning-how-eadgbe-came-to-be']]
  },
  {
    id:'escalas', icon:'wave', color:'mint', title:'Escalas maior e menor',
    intro:'Monte as escalas pela sequência de passos e reconheça seus graus sem depender de um desenho decorado.',
    sections:[
      ['O que é um grau','Uma escala organiza notas a partir de uma tônica. O grau mostra a posição de uma nota em relação a ela. Pense em 1 como a tônica, 3 como a terça e 5 como a quinta. Em Lá maior, esses graus são Lá, Dó♯ e Mi.'],
      ['Escala maior','A ordem dos passos é T–T–S–T–T–T–S, com T igual a um tom e S igual a um semitom. Em Dó maior, isso dá Dó, Ré, Mi, Fá, Sol, Lá, Si e Dó. Em Lá maior, a mesma ordem pede Dó♯, Fá♯ e Sol♯.'],
      ['Escala menor natural','A ordem é T–S–T–T–S–T–T. Comparada à maior da mesma tônica, ela abaixa os graus 3, 6 e 7. Lá maior e Lá menor natural são paralelas porque partem de Lá. Já Dó maior e Lá menor natural usam as mesmas notas e são relativas. O centro muda de Dó para Lá.'],
      ['Por que existem outras escalas menores','Na menor harmônica, o 7º grau sobe um semitom em relação à menor natural. Em Lá menor, Sol vira Sol♯ e tende a resolver em Lá. Na menor melódica clássica, os graus 6 e 7 sobem na forma ascendente e voltam à menor natural na descendente. Comece pela menor natural e procure reconhecer o Sol♯ quando experimentar E7–Am.'],
    ],
    example:{
      title:'Lá maior e Lá menor na 5ª corda',
      text:'Toque ambas a partir da corda solta. Ouça primeiro a diferença entre Dó♯ e Dó, depois compare Fá♯/Fá e Sol♯/Sol.',
      labels:['Escala','Notas','Casas na 5ª corda'],
      rows:[['Lá maior','Lá · Si · Dó♯ · Ré · Mi · Fá♯ · Sol♯ · Lá','0–2–4–5–7–9–11–12'],['Lá menor natural','Lá · Si · Dó · Ré · Mi · Fá · Sol · Lá','0–2–3–5–7–8–10–12']]
    },
    practice:'Toque a sequência 1–2–3–2–1 em Lá maior e em Lá menor natural. Depois transforme-a em duas colcheias por clique e deixe um tempo de pausa no final. A nota de chegada deve soar clara antes do silêncio.',
    exercise:'sinc-1',
    quiz:{question:'Qual é a terça de Lá menor natural?',options:['Dó♯','Ré','Dó'],answer:2,why:'O 3º grau é Dó em Lá menor natural. Em Lá maior, ele aparece um semitom acima, como Dó♯.'},
    sources:[fundamentals,chapter('Escalas menores','minor-scales'),['Berklee Online · Escalas na guitarra','https://online.berklee.edu/courses/guitar-scales-101']]
  },
  {
    id:'acordes', icon:'guitar', color:'coral', title:'Acordes, tríades e power chords',
    intro:'Entenda a função de cada nota dentro do acorde e leia cifras como A, Am, A5 e A7.',
    sections:[
      ['Tríades e cifras','Uma tríade contém fundamental, terça e quinta. Na maior, os intervalos acima da fundamental são 4 e 7 semitons. Na menor, 3 e 7. Na diminuta, 3 e 6. Na aumentada, 4 e 8. A cifra A indica Lá maior e Am indica Lá menor. Uma mesma nota pode aparecer mais de uma vez no desenho.'],
      ['O que o número 5 indica','A5 usa Lá e Mi. Você pode dobrar Lá na oitava. Como a terça está ausente, o acorde por si só não define maior ou menor. Com drive, pratique o ataque só nas cordas do desenho e observe quais cordas vizinhas ainda soam.'],
      ['O que muda em A7','A7 tem fundamental, terça maior, quinta justa e sétima menor. Em Lá, as notas são Lá, Dó♯, Mi e Sol. Amaj7 tem Sol♯ no lugar de Sol. Am7 tem Dó natural e Sol. O sufixo “7”, sem “maj” nem “m”, indica o tipo maior com sétima menor. No blues essa sonoridade também pode aparecer no acorde de chegada.'],
      ['Fundamental e baixo','A fundamental dá nome ao acorde. O baixo é a nota que soa mais grave. Em C/E, o acorde é Dó maior e o baixo é Mi. Quando a terça ou a quinta da tríade está no baixo, a tríade está invertida.'],
    ],
    example:{
      title:'Quatro maneiras de tocar acordes de Lá',
      text:'Leia cada posição da 6ª para a 1ª corda. “x” indica que a corda não deve soar e “0” indica corda solta. Toque primeiro corda por corda para conferir a digitação.',
      labels:['Cifra','Notas distintas','Casas da 6ª à 1ª'],
      rows:[['A','Lá · Dó♯ · Mi','x 0 2 2 2 0'],['Am','Lá · Dó · Mi','x 0 2 2 1 0'],['A5','Lá · Mi','x 0 2 2 x x'],['A7','Lá · Dó♯ · Mi · Sol','x 0 2 0 2 0']]
    },
    practice:'Toque A5 no primeiro tempo e faça três tempos de pausa. Em seguida, alterne um compasso de A com um de Am em som limpo e escute a diferença na 2ª corda. Volte ao A5 com drive para praticar o silêncio após o ataque.',
    exercise:'palm-1',
    quiz:{question:'Qual das notas abaixo diferencia A7 de A maior?',options:['Dó♯','Mi','Sol natural'],answer:2,why:'Lá, Dó♯ e Mi já formam A maior. O Sol é a sétima menor acrescentada em A7.'},
    sources:[chapter('Tríades','triads'),chapter('Acordes de sétima','seventh-chords'),['Fender · Diagramas de acordes','https://www.fender.com/articles/chords/how-to-read-a-chord-chart']]
  },
  {
    id:'harmonia', icon:'music', color:'violet', title:'Tonalidade e progressões',
    intro:'Identifique os acordes do tom, leia graus em números romanos e transporte uma sequência para outra tonalidade.',
    sections:[
      ['Centro tonal','A tonalidade organiza as notas e os acordes em torno de um ponto de repouso. A tônica é o centro. Para encontrá-la de ouvido, observe os acordes em que o trecho parece chegar ou descansar. O primeiro acorde pode ser uma pista, mas a conclusão depende do trecho inteiro.'],
      ['Como construir o campo harmônico','Para formar as tríades diatônicas, pegue uma nota da escala e acrescente duas notas alternadas da mesma escala. Em Dó maior, Dó–Mi–Sol forma o I. Ré–Fá–Lá forma o ii. O padrão maior é I–ii–iii–IV–V–vi–vii°. Maiúsculas indicam tríades maiores, minúsculas indicam menores e ° indica diminuta.'],
      ['Tônica, predominante e dominante','Na harmonia tonal, I é o acorde tônico. Acordes como IV e ii podem preparar a chegada ao V. O V pode criar expectativa de retorno ao I, especialmente com sétima. Em Dó, G7–C contém Si subindo para Dó e Fá descendo para Mi. No rock e no blues, essas direções são possibilidades de escuta e convivem com outros usos.'],
      ['Transposição pelo grau','Para transportar um riff de acordes, mantenha os graus e mude as fundamentais. C–G–Am–F é I–V–vi–IV em Dó. Em Sol, a mesma sequência vira G–D–Em–C. O desenho na guitarra pode mudar, mas a relação de cada acorde com a tônica se mantém.'],
    ],
    example:{
      title:'Campo harmônico de Dó maior',
      text:'Toque C–F–G–C e depois C–G–Am–F. Escute onde cada sequência transmite repouso. Use um acorde por compasso.',
      labels:['Grau','I','ii','iii','IV','V','vi','vii°'],
      rows:[['Cifra','C','Dm','Em','F','G','Am','Bdim'],['Notas','C–E–G','D–F–A','E–G–B','F–A–C','G–B–D','A–C–E','B–D–F']]
    },
    practice:'Toque C–G–Am–F em 4/4. Faça o mesmo em Sol com G–D–Em–C. Primeiro use um ataque por compasso. Depois toque colcheias e silencie no tempo 4 para praticar a mudança de acorde com espaço para reagir.',
    exercise:'esquerda-1',
    quiz:{question:'Qual é a progressão I–V–vi–IV em Sol maior?',options:['G–C–Em–D','G–D–Em–C','G–D–Am–C'],answer:1,why:'Na escala de Sol, os graus 1, 5, 6 e 4 são Sol, Ré, Mi e Dó. O acorde do grau 6 é menor.'},
    sources:[chapter('Números romanos','roman-numerals'),chapter('Tríades','triads'),chapter('Acordes de sétima','seventh-chords')]
  },
  {
    id:'percepcao', icon:'headphone', color:'coral', title:'Percepção auditiva',
    intro:'Passe do que você ouve para o que consegue cantar, tocar e anotar.',
    sections:[
      ['Ouvir, repetir e conferir','Ouça uma frase curta com o instrumento quieto. Cante as notas ou bata palmas no ritmo. Depois tente tocar e compare. Uma gravação própria de dois compassos ajuda a perceber se o erro foi de altura, duração ou entrada. Faça tentativas curtas e escute novamente só o pedaço que ficou impreciso.'],
      ['Ritmo e silêncio','Marque o pulso com o pé, separe os ataques do clique e tente bater palmas no mesmo padrão. Ao escrever, indique as pausas e quanto cada nota fica soando. Uma nota que continua por dois tempos tem um ataque, enquanto duas semínimas repetidas têm dois.'],
      ['Intervalos e melodia','Use a primeira nota como referência e escute se a próxima sobe, desce ou repete. Depois estime se o movimento é por grau vizinho ou por salto. Cante a nota de chegada antes de procurar no braço. Para tirar uma melodia de ouvido, faça isso em grupos de duas ou três notas e reconstrua o ritmo numa segunda passagem.'],
      ['Tônica, acordes e progressões','A tônica é a nota em torno da qual o trecho se organiza. Cante a nota que faria a frase soar concluída e teste essa hipótese no instrumento. Em acordes, experimente escutar o baixo e depois o som do conjunto. O baixo pode mudar por inversão. Quando houver uma referência de tom, compare os acordes pelos graus e cante as fundamentais da sequência antes de montar as cifras.'],
    ],
    example:{
      title:'Da escuta à transcrição',
      text:'Use o treino abaixo e cante ou toque sua resposta antes de conferir. Nas primeiras rodadas, repita quantas vezes precisar.',
      labels:['Tipo de escuta','O que perceber','Como conferir'],
      rows:[['Ritmo','Em qual tempo ou subdivisão começa cada ataque','Reproduza com palmas sobre o clique.'],['Melodia','Direção, repetições e tamanho dos saltos','Cante a frase e toque a partir da nota de referência.'],['Harmonia','Cor do acorde e caminho das fundamentais','Toque as notas do baixo e compare os acordes possíveis.']]
    },
    widget:'ear',
    practice:'Escolha uma gravação com uma linha que você consiga ouvir com clareza. Tire dois compassos. Marque o pulso, cante a primeira frase, encontre a primeira nota e preencha as demais. Toque junto com a gravação e escreva uma versão em cifra, tablatura ou partitura.',
    exercise:'sinc-1',
    quiz:{question:'Qual passo ajuda a separar uma dúvida de ritmo de uma dúvida de altura?',options:['Tocar a frase mais rápido.','Mudar o tom antes de ouvir a frase.','Bater palmas no ritmo e cantar as alturas em uma segunda tentativa.'],answer:2,why:'Com as palmas, você isola o momento dos ataques. Ao cantar, pode comparar as alturas sem ter de escolher uma corda e uma casa ao mesmo tempo.'},
    sources:[['Berklee · Formação em percepção auditiva','https://college.berklee.edu/academics/undergraduate/core-music-curriculum/ear-training-core'],['The Royal Conservatory · Exercícios de percepção','https://www.rcmusic.com/learning/digital-learning/rcm-online-ear-training-rcm-online-sight-reading/ear-training'],fundamentals]
  },
  {
    id:'blues', icon:'eq', color:'coral', title:'Pentatônica, escala blues e 12 compassos',
    intro:'Crie frases com poucas notas e acompanhe um blues completo em Lá.',
    sections:[
      ['Pentatônicas maior e menor','Uma pentatônica tem cinco notas. A maior usa 1–2–3–5–6. A menor usa 1–♭3–4–5–♭7. Em Lá, a pentatônica menor tem Lá, Dó, Ré, Mi e Sol. Toque essas notas na 5ª corda, nas casas 0, 3, 5, 7 e 10. Use a casa 12 para fechar na oitava.'],
      ['A nota de passagem na escala blues','Uma forma comum da escala blues menor acrescenta a quinta diminuta à pentatônica menor. Em Lá, entra Mi♭, na casa 6 da 5ª corda. Experimente Ré–Mi♭–Mi. Use Mi♭ como passagem e escute o contraste. É um modelo de estudo. No blues, bends e inflexões também produzem alturas entre as casas da guitarra.'],
      ['Os 12 compassos em três frases','A primeira frase fica no I por quatro compassos. A segunda vai ao IV por dois e volta ao I por dois. A terceira passa por V e IV, um compasso de cada, e volta ao I. No quadro abaixo, o V7 ocupa o último compasso para preparar outra volta. Para terminar, experimente ficar em I7 também no compasso 12.'],
      ['Melodia sobre o acompanhamento','No blues em Lá, é comum ouvir acordes do tipo 7 como A7, D7 e E7 e usar notas da pentatônica menor na melodia. Dó natural da frase cria contraste com o Dó♯ do A7. Ouça o efeito e termine a primeira frase em Lá. Ao mudar para D7, experimente terminar em Ré para realçar a troca.'],
    ],
    example:{
      title:'Blues de 12 compassos em Lá',
      text:'Conte quatro tempos em cada célula. Comece só com as fundamentais Lá, Ré e Mi. Quando souber as mudanças de memória, use os acordes com sétima e experimente o shuffle do tópico de ritmo.',
      labels:['Compassos','Primeiro','Segundo','Terceiro','Quarto'],
      rows:[['1 a 4','A7 · I7','A7 · I7','A7 · I7','A7 · I7'],['5 a 8','D7 · IV7','D7 · IV7','A7 · I7','A7 · I7'],['9 a 12','E7 · V7','D7 · IV7','A7 · I7','E7 · V7']]
    },
    practice:'Toque duas voltas a 60 BPM. Na primeira, acompanhe só com as fundamentais. Na segunda, responda a cada frase com duas ou três notas da pentatônica de Lá e faça uma pausa. Repita com drive e escute o que sobra nas mudanças dos compassos 5 e 9.',
    exercise:'integracao-1',
    quiz:{question:'Qual acorde abre o compasso 9 no exemplo em Lá?',options:['D7','E7','A7'],answer:1,why:'O compasso 9 abre a terceira frase no V7. Mi é o 5º grau a partir de Lá, então o acorde é E7.'},
    sources:[chapter('Coleções pentatônicas','intro-to-diatonic-modes-and-the-chromatic-scale'),chapter('Harmonia do blues','blues-harmony'),['Open Music Theory · Melodia e escala blues','https://viva.pressbooks.pub/openmusictheorycopy/chapter/blues-melodies-and-the-blues-scale/'],['The Open University · Blues de 12 compassos','https://www.open.edu/openlearn/history-the-arts/discovering-music-the-blues/content-section-12.3']]
  },
  {
    id:'forma', icon:'book', color:'mint', title:'Forma, riffs e música inteira',
    intro:'Descubra como um riff funciona dentro da música e use os compassos de transição para costurar seu repertório.',
    sections:[
      ['Riff, frase e seção','Um riff é uma figura reconhecível que costuma se repetir. A frase é uma unidade musical que você pode perceber como uma ideia com começo e chegada. Várias frases podem formar uma seção. O riff de entrada pode voltar no verso ou reaparecer entre seções.'],
      ['O que ouvir para mapear a forma','A introdução pode apresentar o riff. Os versos costumam trazer texto variável, enquanto o refrão costuma repetir letra ou melodia. Um pré-refrão pode preparar a chegada do refrão e uma ponte pode criar contraste. Esses nomes descrevem funções. Uma música pode repetir, encurtar ou omitir qualquer uma delas.'],
      ['Ritmo harmônico e entrada','Ritmo harmônico é a frequência com que os acordes mudam. Um verso pode manter um acorde por compasso e acelerar as mudanças no fim. Conte quantos tempos cada acorde ocupa na passagem. Se a entrada do riff ocorre no “e” do 4, ensaie esse ataque com a contagem do compasso anterior.'],
      ['Do loop à passada completa','Isole o ponto da troca. Pratique o último compasso de uma seção e o primeiro da próxima. Adicione um compasso de cada lado. Depois tente passar pela música sem parar e anote um ponto específico para revisar. Compare duas tentativas no mesmo BPM, uma com som limpo e uma com drive.'],
    ],
    example:{
      title:'Mapa de um estudo de rock',
      text:'Use C–G–Am–F, um acorde por compasso, e mantenha o mesmo BPM. Comece sem drive. Use o silêncio do último tempo do verso para preparar o acorde que abre o refrão.',
      labels:['Parte','Duração','Meta'],
      rows:[['Introdução','4 compassos','Toque a sequência com power chords.'],['Verso','8 compassos','Repita a sequência duas vezes e abafe o tempo 4 do compasso 8.'],['Refrão','4 compassos','Use acordes completos e entre juntos no tempo 1.'],['Final','1 compasso','Toque C, deixe soar até o 3 e corte no 4.']]
    },
    practice:'Abra o Repertório, adicione as seções de uma música que você já toca em parte e escreva a meta em compassos. Exemplo para a união verso–refrão: “Três repetições a 65 BPM, com o tempo 4 em silêncio e retorno no 1”.',
    exercise:'integracao-1',
    repertoire:true,
    quiz:{question:'O refrão começa sempre atrasado, embora o verso saia bem isolado. Qual é o primeiro loop mais útil?',options:['Somente o riff de introdução.','Último compasso do verso e primeiro do refrão.','Refrão todo, começando sempre depois da entrada.'],answer:1,why:'O loop precisa conter tanto a preparação quanto a entrada. Essa dupla permite praticar o silêncio, a troca e o primeiro ataque no pulso.'},
    sources:[['Open Music Theory · Forma na música popular','https://viva.pressbooks.pub/openmusictheory/chapter/intro-to-form-in-popular-music/'],['Open Music Theory · Forma verso-refrão','https://viva.pressbooks.pub/openmusictheorycopy/chapter/verse-chorus-form/']]
  }
];
