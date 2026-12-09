const rhythmOptions = [
  ['1, 2, 3, 4',[0,1,2,3]],
  ['1, “e” do 2, 3, 4',[0,1.5,2,3]],
  ['1, 2, “e” do 2, 4',[0,1,1.5,3]]
];
const intervalOptions = [['Terça menor',3],['Terça maior',4],['Quinta justa',7]];
const melodyOptions = [
  ['Dó – Ré – Mi',[48,50,52]], ['Dó – Mi – Ré',[48,52,50]], ['Dó – Ré – Dó',[48,50,48]]
];
const chordOptions = [['Tríade maior',[0,4,7]],['Tríade menor',[0,3,7]]];
const progressionOptions = [
  ['I – IV – V – I',[0,5,7,0]], ['I – V – IV – I',[0,7,5,0]], ['I – vi – IV – I',[0,9,5,0]]
];
const tonicOptions = [['Dó',[0,5,7]],['Fá',[5,10,0]],['Sol',[7,0,2]]];

export function noteEvent(at, pitches, duration=.35, volume=.17, type='triangle') {
  return {at, pitches:Array.isArray(pitches) ? pitches : [pitches], duration, volume, type};
}

const chord = (root, third=4) => [root,root + third,root + 7];
const transpose = (root, offsets) => offsets.map(offset => root + offset);
const drills = {
  rhythm:{
    label:'Ritmo', prompt:'Quais ataques você ouviu? O clique grave marca 1, 2, 3 e 4.',
    options:rhythmOptions,
    make(attacks){
      const clicks = [0,1,2,3].map(beat => noteEvent(beat,beat ? 59 : 60,.14,.14,'sine'));
      const pattern = attacks.map(at => noteEvent(at,84,.13,.16));
      return {events:[...clicks,...pattern],duration:4};
    },
    explain:(_,label) => `Os ataques ocorreram em ${label}. Bata palmas no padrão e mantenha o pé nos quatro tempos.`
  },
  interval:{
    label:'Intervalos', prompt:'Qual a distância entre as duas notas?', options:intervalOptions,
    make(distance){
      const root = 55 + Math.floor(Math.random() * 6);
      return {events:[noteEvent(0,root,.72),noteEvent(1,root + distance,.72)],duration:2};
    },
    explain:(distance,label) => `${label} tem ${distance} semitons. Cante as duas notas e procure a mesma distância na guitarra ou no violão.`
  },
  melody:{
    label:'Melodia', prompt:'A primeira nota é Dó. Qual é a sequência completa?', options:melodyOptions,
    make(pitches){
      return {events:pitches.map((pitch,index) => noteEvent(index * .65,pitch,.52)),duration:2.2};
    },
    explain:(_,label) => `A sequência é ${label}. Comece no Dó da 5ª corda, casa 3, e encontre as outras notas.`
  },
  chord:{
    label:'Acordes', prompt:'A tríade que você ouviu é maior ou menor?', options:chordOptions,
    make(offsets){
      const root = 54 + Math.floor(Math.random() * 6);
      const pitches = transpose(root,offsets);
      return {events:[noteEvent(0,pitches,1),...pitches.map((pitch,index) => noteEvent(1.4 + index * .48,pitch,.37))],duration:3};
    },
    explain:(offsets,label) => `É uma ${label.toLowerCase()}. A terça fica ${offsets[1]} semitons acima da fundamental. Compare com a outra opção em uma nova rodada.`
  },
  tonic:{
    label:'Tônica', prompt:'Depois do último acorde, qual destas notas soaria como chegada?', options:tonicOptions,
    make(roots){
      const events = roots.map((root,index) => noteEvent(index * 1.1,chord(48 + root),.88));
      return {events,duration:3.6};
    },
    explain:(_,label) => `A tônica é ${label}. A sequência usou I–IV–V e parou no V. Cante ${label} depois do último acorde para experimentar a volta ao I.`
  },
  progression:{
    label:'Progressões', prompt:'A primeira fundamental é Dó. Qual é a sequência de graus?', options:progressionOptions,
    make(roots){
      const events = roots.map((root,index) => noteEvent(index * 1.1,chord(48 + root,root === 9 ? 3 : 4),.87));
      return {events,duration:4.5};
    },
    explain:(roots,label) => `${label} corresponde a ${roots.map(root => ({0:'C',5:'F',7:'G',9:'Am'})[root]).join(' – ')}. Repita a sequência cantando a nota grave de cada acorde.`
  }
};

export const earModes = Object.entries(drills).map(([id,drill]) => [id,drill.label]);

export function makeEarRound(mode, previousIndex) {
  const drill = drills[mode];
  const indices = drill.options.map((_,index) => index).filter(index => index !== previousIndex);
  const answer = indices[Math.floor(Math.random() * indices.length)];
  const [label,data] = drill.options[answer];
  return {
    prompt:drill.prompt,
    options:drill.options.map(([option]) => option),
    answer,
    explanation:drill.explain(data,label),
    sound:drill.make(data)
  };
}
