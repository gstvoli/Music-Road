export const techniques = [
  {id:'direita', name:'Abafamento da mão direita', short:'Mão direita', icon:'hand', color:'coral'},
  {id:'esquerda', name:'Abafamento da mão esquerda', short:'Mão esquerda', icon:'hand', color:'violet'},
  {id:'soltas', name:'Controle de cordas soltas', short:'Cordas soltas', icon:'strings', color:'mint'},
  {id:'palm', name:'Palm muting', short:'Palm muting', icon:'wave', color:'coral'},
  {id:'sinc', name:'Sincronização', short:'Sincronização', icon:'bolt', color:'violet'},
  {id:'ritmo', name:'Precisão rítmica', short:'Precisão rítmica', icon:'metronome', color:'mint'},
  {id:'integracao', name:'Integração no repertório', short:'Integração', icon:'guitar', color:'coral'}
];

export const phases = [
  {id:'fundamentos', name:'Controle de ruídos', description:'Isole as cordas e aprenda a encerrar cada nota com intenção.'},
  {id:'consistencia', name:'Consistência com drive', description:'Trabalhe ataque e tempo sem deixar outras cordas vibrarem.'},
  {id:'repertorio', name:'Do trecho à música', description:'Una as partes no pulso e mantenha o controle nas transições.'}
];

export const exercises = [
  {id:'direita-1', technique:'direita', phase:'fundamentos', name:'Silêncio entre as notas', minutes:8, bpm:60, description:'Use a lateral da mão direita para conter a vibração das cordas graves enquanto toca uma nota.', goal:'Faça três séries de quatro notas, com uma pausa silenciosa entre cada nota.', steps:[
    'Com som limpo, toque a 7ª casa da 3ª corda no primeiro tempo e deixe dois tempos de pausa. Encoste levemente a lateral da mão direita nas cordas 6, 5 e 4 durante o ataque.',
    'No início da pausa, pare a corda tocada com a lateral da mão direita. Escute se permanece alguma vibração grave antes de tocar de novo.',
    'Repita com drive moderado no mesmo BPM. Se alguma corda grave soar, reduza o ângulo da mão e teste uma corda por vez.'
  ], criterion:'Três séries seguidas de quatro notas com pausas silenciosas, inclusive com drive.'},
  {id:'esquerda-1', technique:'esquerda', phase:'fundamentos', name:'Abafamento com a mão esquerda', minutes:8, bpm:55, description:'Controle as cordas agudas e interrompa notas sem criar um pull-off acidental.', goal:'Faça três séries de quatro paradas sem ouvir cordas agudas ou notas soltas.', steps:[
    'Com som limpo, pressione a 5ª casa da 4ª corda e deixe a lateral do indicador tocar de leve nas cordas mais finas, sem apertá-las.',
    'Toque a nota e diminua a pressão do dedo sem perder o contato com a corda. Mantenha a mão direita nas cordas mais graves.',
    'Passe para a 3ª corda e repita com drive moderado. Se ouvir uma nota solta ao levantar o dedo, pratique a soltura mais devagar.'
  ], criterion:'Três séries sem cordas agudas ressoando e sem notas soltas na parada.'},
  {id:'soltas-1', technique:'soltas', phase:'fundamentos', name:'Trocas sem cordas soltas', minutes:10, bpm:55, description:'Alterne entre duas cordas vizinhas e silencie a corda anterior antes do próximo ataque.', goal:'Faça três voltas de oito trocas sem sobreposição perceptível entre as cordas.', steps:[
    'Alterne a 5ª casa da 5ª corda com a 7ª casa da 4ª, tocando uma nota por clique. Comece com som limpo.',
    'Na ida para a corda mais aguda, use a mão direita para conter a corda grave. Na volta, alivie a pressão da mão esquerda e mantenha contato leve na corda anterior.',
    'Repita com drive no mesmo tempo. Pare após uma sobra de som e descubra qual corda ficou vibrando.'
  ], criterion:'Oito trocas seguidas sem corda anterior ressoando, em três voltas.'},
  {id:'palm-1', technique:'palm', phase:'consistencia', name:'Palm muting com dinâmica', minutes:10, bpm:65, description:'Alterne ataques abafados e abertos enquanto mantém o pulso de um riff.', goal:'Toque três voltas de quatro compassos com ataques abafados definidos e pausas controladas.', steps:[
    'Apoie a lateral da mão direita perto da ponte. Toque colcheias na 6ª corda e encontre um ponto em que a nota ainda tenha altura definida.',
    'Em cada compasso, toque quatro colcheias abafadas, duas abertas e faça uma pausa de um tempo. Conte “1 e 2 e 3 e 4 e”.',
    'Repita com drive após manter o padrão no som limpo. Repare se as notas abertas encobrem a pausa ou se o apoio muda o andamento.'
  ], criterion:'Três voltas no pulso com diferença clara entre ataque abafado e aberto.'},
  {id:'sinc-1', technique:'sinc', phase:'consistencia', name:'Palheta e dedos no mesmo pulso', minutes:10, bpm:60, description:'Aproxime o ataque da palheta da troca de dedos e elimine notas duplicadas nas mudanças.', goal:'Faça três repetições em colcheias sem ataques duplos ou notas cortadas nas trocas.', steps:[
    'Em som limpo, toque as casas 5, 6, 7 e 8 na 5ª corda, depois na 4ª. Use palhetada alternada e duas notas por clique.',
    'Volte na ordem inversa. Se o som sair antes ou depois do clique de forma irregular, volte a uma nota por clique e observe os dois movimentos.',
    'Use drive no andamento que já controlava em som limpo. Escute se alguma nota anterior ainda soa quando a seguinte começa.'
  ], criterion:'Três repetições completas com ataques definidos, regulares e sem cordas vizinhas soando.'},
  {id:'ritmo-1', technique:'ritmo', phase:'consistencia', name:'Acentos e pausas no tempo', minutes:12, bpm:65, description:'Pratique um padrão de rock ou blues mantendo a contagem também nas pausas.', goal:'Complete três voltas de quatro compassos sem adiantar a volta ou encurtar o silêncio.', steps:[
    'Escolha duas notas ou acordes fáceis. Conte quatro tempos e alterne dois tempos tocando com dois tempos de silêncio, sem parar de contar.',
    'Toque duas notas por tempo. Para um shuffle de blues, conte tercinas e toque somente a primeira e a terceira subdivisão.',
    'Aplique a mesma ideia a um riff conhecido. Compare som limpo e drive no mesmo BPM, mantendo as pausas com a mesma duração.'
  ], criterion:'Três voltas sem perder a entrada após a pausa e sem sustentar notas sobre o silêncio.'},
  {id:'integracao-1', technique:'integracao', phase:'repertorio', name:'Costura de trechos', minutes:15, bpm:60, description:'Pratique o ponto em que dois trechos se encontram e depois amplie a passagem.', goal:'Faça três transições limpas, amplie a passagem e tente uma volta da música inteira.', steps:[
    'Selecione dois trechos vizinhos do repertório. Isole o último compasso do primeiro e o primeiro compasso do segundo.',
    'Toque essa união em loop no tempo do trecho mais difícil. Repita com drive e escute as cordas que sobram na mudança.',
    'Aumente o número de compassos antes e depois da transição. Quando estiverem firmes, tente a música inteira no mesmo andamento e anote onde perdeu o controle.'
  ], criterion:'Três transições limpas no mesmo BPM e uma tentativa da música inteira com os pontos difíceis anotados.'}
];

export const noiseLevels = ['Controlado', 'Leve', 'Frequente', 'Excessivo'];
export const difficulties = ['Muito fácil', 'Fácil', 'Moderada', 'Difícil', 'Muito difícil'];
export const tones = {limpo:'Som limpo', drive:'Drive'};
