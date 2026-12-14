import { icon } from '../icons.js';
import { guitarNoteUrl } from '../guitar.js';
import { earModes, makeEarRound, noteEvent } from './ear.js';

const meters = {
  '2/4':{beats:2, divisions:2}, '3/4':{beats:3, divisions:2}, '4/4':{beats:4, divisions:2},
  '6/8':{beats:2, divisions:3}, '9/8':{beats:3, divisions:3}, '12/8':{beats:4, divisions:3}
};
const guitarNote = (at, string, fret, duration) => ({at, recording:guitarNoteUrl(string,fret), duration});
const writtenMelody = {
  events:[guitarNote(0,4,2,.88),guitarNote(1,3,0,.88),guitarNote(2,2,0,3.42),guitarNote(5.5,3,0,.42),guitarNote(6,4,2,.88)],
  duration:8
};

const audioControls = label => `
  <div class="theory-audio-actions">
    <button type="button" class="button button-secondary" data-lab-play>${icon('play')} ${label}</button>
    <button type="button" class="button button-ghost" data-lab-stop disabled>Parar áudio</button>
  </div>
  <p class="theory-feedback" role="status" data-lab-status></p>`;
const heading = (title, symbol) => `<div class="theory-example-heading">${icon(symbol)}<h3>${title}</h3></div>`;

export const labWidgets = {
  notation:() => `
    <div class="card theory-interactive" data-theory-lab="notation">
      ${heading('Partitura para tocar','book')}
      <p>Leia os dois compassos em 4/4. Siga a ligadura no Si e respeite a pausa no último tempo.</p>
      <div class="theory-score-wrap" role="region" aria-label="Partitura do exemplo" tabindex="0">
        <canvas width="690" height="164" role="img" aria-label="Partitura em 4/4. Compasso um, Mi e Sol semínimas, Si mínima ligado. Compasso dois, Si semínima pontuada ligado, Sol colcheia, Mi semínima e pausa de semínima.">
          Partitura descrita na tabela Da pauta às cordas.
        </canvas>
      </div>
      ${audioControls('Ouvir a leitura a 60 BPM')}
    </div>`,
  meter:() => `
    <div class="card theory-interactive" data-theory-lab="meter">
      ${heading('Ouça e conte o compasso','metronome')}
      <p>O som mais grave abre o compasso. Marque o pé nos números e ouça as divisões entre eles. O pulso fica em 60 BPM em todos os exemplos.</p>
      <label class="field theory-string">Fórmula de compasso
        <select>${Object.keys(meters).map(meter => `<option${meter === '4/4' ? ' selected' : ''}>${meter}</option>`).join('')}</select>
      </label>
      <div data-meter-counts></div>
      ${audioControls('Ouvir dois compassos')}
    </div>`,
  fingering:() => `
    <div class="card theory-interactive" data-theory-lab="fingering">
      ${heading('Ouça o final do arpejo','headphone')}
      <p>Ouça as quatro cordas do violão a 60 BPM. Compare as notas que continuam soando com o corte conjunto no quinto clique.</p>
      <label class="field theory-string">Final do arpejo
        <select>
          <option value="sustain">Deixar soar</option>
          <option value="mute">Abafar no quinto clique</option>
        </select>
      </label>
      ${audioControls('Ouvir arpejo')}
    </div>`,
  ear:() => `
    <div class="card theory-interactive" data-theory-lab="ear">
      ${heading('Treino de ouvido','headphone')}
      <p>Escolha o que quer reconhecer. Ouça novamente sempre que precisar e tente tocar ou cantar a resposta antes de conferir.</p>
      <label class="field theory-string">Tipo de exercício
        <select>${earModes.map(([mode,label]) => `<option value="${mode}">${label}</option>`).join('')}</select>
      </label>
      ${audioControls('Ouvir exercício')}
      <form data-ear-form>
        <fieldset>
          <legend data-ear-prompt></legend>
          <div class="theory-answers" data-ear-options></div>
        </fieldset>
        <div class="theory-audio-actions">
          <button class="button button-primary" type="submit">Conferir resposta auditiva</button>
          <button class="button button-secondary" type="button" data-ear-next>Nova rodada</button>
        </div>
        <p class="theory-feedback" role="status" data-ear-result></p>
      </form>
    </div>`
};

function drawScore(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#211d24';
  ctx.fillRect(0,0,690,164);
  const ink = '#f4e9e6';
  ctx.strokeStyle = '#a39aa9';
  function line(x1,y1,x2,y2,width=1) {
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }
  [66,78,90,102,114].forEach(y => line(25,y,663,y));
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  [385,657,663].forEach(x => line(x,66,x,114,x === 663 ? 4 : 1.4));

  const clef = new Path2D('M46 143 C65 147 68 131 62 108 C57 83 47 60 60 42 C66 33 69 37 68 49 C67 65 52 74 42 84 C24 100 34 117 53 115 C73 113 75 93 58 89 C45 87 37 97 46 106');
  ctx.lineWidth = 2.6;
  ctx.stroke(clef);
  ctx.beginPath();
  ctx.arc(46,140,4.1,0,Math.PI * 2);
  ctx.fill();

  ctx.font = 'bold 23px Georgia, serif';
  ctx.fillText('4',78,88);
  ctx.fillText('4',78,112);

  function note(x,y,{open=false, dotted=false, eighth=false}={}) {
    ctx.beginPath();
    ctx.ellipse(x,y,8.7,5.65,-.27,0,Math.PI * 2);
    if (open) {
      ctx.lineWidth = 2;
      ctx.stroke();
    } else ctx.fill();
    const up = y > 90;
    const stemX = x + (up ? 7.2 : -7.2);
    const endY = y + (up ? -34 : 34);
    line(stemX,y,stemX,endY,1.7);
    if (dotted) {
      ctx.beginPath();
      ctx.arc(x + 15,y - 5,2.3,0,Math.PI * 2);
      ctx.fill();
    }
    if (eighth) {
      ctx.beginPath();
      ctx.moveTo(stemX,endY);
      ctx.bezierCurveTo(stemX + 2,endY + 12,stemX + 18,endY + 11,stemX + 11,endY + 23);
      ctx.lineWidth = 2.3;
      ctx.stroke();
    }
  }

  note(130,114);
  note(214,102);
  note(305,90,{open:true});
  note(426,90,{dotted:true});
  note(501,102,{eighth:true});
  note(562,114);
  ctx.beginPath();
  ctx.moveTo(314,83);
  ctx.bezierCurveTo(345,64,388,64,417,83);
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const rest = new Path2D('M611 74 L619 85 L612 94 Q625 103 614 102 Q606 104 617 112 Q601 107 608 100 L613 97 L605 92 L613 83 Z');
  ctx.fill(rest);
}

function meterExample(meter) {
  const {beats,divisions} = meters[meter];
  const events = [];
  for (let beat = 0; beat < beats * 2; beat++) {
    events.push(noteEvent(beat,beat % beats === 0 ? 54 : 62,.13,.19));
    for (let division = 1; division < divisions; division++) {
      events.push(noteEvent(beat + division / divisions,79,.08,.1,'sine'));
    }
  }
  return {events,duration:beats * 2};
}

function arpeggioExample(mute) {
  const end = mute ? 4 : 5.9;
  const arpeggio = [[5,0],[3,2],[2,1],[1,0]].map(([string,fret],beat) => guitarNote(beat,string,fret,end - beat));
  const clicks = Array.from({length:6},(_,beat) => noteEvent(beat,beat === 0 || beat === 4 ? 77 : 82,.08,.09,'sine'));
  return {events:[...arpeggio,...clicks],duration:6};
}

function bindPlayer(lab, sound, play, stop) {
  const playButton = lab.querySelector('[data-lab-play]');
  const stopButton = lab.querySelector('[data-lab-stop]');
  const status = lab.querySelector('[data-lab-status]');
  let run = 0;

  function reset(message='') {
    run++;
    stop();
    playButton.disabled = false;
    stopButton.disabled = true;
    status.textContent = message;
  }

  playButton.addEventListener('click',async () => {
    const current = ++run;
    playButton.disabled = true;
    stopButton.disabled = false;
    status.textContent = 'Reproduzindo o exemplo.';
    try {
      await play(sound(),() => {
        if (current === run) reset('Demonstração concluída.');
      });
    } catch {
      if (current === run && lab.isConnected) reset('O navegador não conseguiu reproduzir o exemplo.');
    }
  });
  stopButton.addEventListener('click',() => reset('Áudio interrompido.'));
  return reset;
}

function bindMeter(lab, play, stop) {
  const select = lab.querySelector('select');
  const counts = lab.querySelector('[data-meter-counts]');
  const reset = bindPlayer(lab,() => meterExample(select.value),play,stop);

  function render() {
    const {beats,divisions} = meters[select.value];
    const syllables = divisions === 2 ? ['e'] : ['la','li'];
    const groups = Array.from({length:beats},(_,index) => `
      <span class="theory-beat"><strong>${index + 1}</strong>${syllables.map(text => `<span>${text}</span>`).join('')}</span>`);
    counts.innerHTML = groups.join('');
    counts.setAttribute('aria-label',`Contagem de ${beats} pulsos em grupos de ${divisions}`);
  }

  select.addEventListener('change',() => {reset();render();});
  render();
}

function bindEar(lab, play, stop) {
  const mode = lab.querySelector('select');
  const form = lab.querySelector('[data-ear-form]');
  const prompt = form.querySelector('[data-ear-prompt]');
  const options = form.querySelector('[data-ear-options]');
  const result = form.querySelector('[data-ear-result]');
  let round;
  const reset = bindPlayer(lab,() => round.sound,play,stop);

  function clearResult() {
    result.textContent = '';
    delete result.dataset.correct;
  }

  function nextRound(previousIndex) {
    reset();
    round = makeEarRound(mode.value,previousIndex);
    prompt.textContent = round.prompt;
    options.innerHTML = round.options.map((label,index) =>
      `<label><input type="radio" name="ear-answer" value="${index}" required> <span>${label}</span></label>`).join('');
    clearResult();
  }

  mode.addEventListener('change',() => nextRound());
  lab.querySelector('[data-ear-next]').addEventListener('click',() => nextRound(round.answer));
  form.addEventListener('change',clearResult);
  form.addEventListener('submit',event => {
    event.preventDefault();
    const value = new FormData(form).get('ear-answer');
    if (value === null) return;
    const correct = Number(value) === round.answer;
    result.dataset.correct = String(correct);
    result.textContent = `${correct ? 'Correto.' : 'Escute mais uma vez.'} ${round.explanation}`;
  });
  nextRound();
}

export function bindTheoryLab(root, play, stop) {
  const lab = root.querySelector('[data-theory-lab]');
  if (!lab) return;
  const kind = lab.dataset.theoryLab;
  if (kind === 'notation') {
    drawScore(lab.querySelector('canvas'));
    bindPlayer(lab,() => writtenMelody,play,stop);
  } else if (kind === 'meter') {
    bindMeter(lab,play,stop);
  } else if (kind === 'ear') {
    bindEar(lab,play,stop);
  } else if (kind === 'fingering') {
    const ending = lab.querySelector('select');
    const reset = bindPlayer(lab,() => arpeggioExample(ending.value === 'mute'),play,stop);
    ending.addEventListener('change',() => reset());
  }
}
