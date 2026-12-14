import { theoryLessons } from './content.js';
import { icon } from '../icons.js';
import { labWidgets, bindTheoryLab } from './lab.js';

const strings = [
  ['6ª corda · Mi grave',40], ['5ª corda · Lá',45], ['4ª corda · Ré',50],
  ['3ª corda · Sol',55], ['2ª corda · Si',59], ['1ª corda · Mi agudo',64]
];
const pitchNames = ['Dó','Dó♯/Ré♭','Ré','Ré♯/Mi♭','Mi','Fá','Fá♯/Sol♭','Sol','Sol♯/Lá♭','Lá','Lá♯/Si♭','Si'];
const letterNames = ['C','C♯/D♭','D','D♯/E♭','E','F','F♯/G♭','G','G♯/A♭','A','A♯/B♭','B'];
const theoryHref = id => `#teoria/${id}`;

function fretCells(string) {
  return Array.from({length:13}, (_,fret) => {
    const midi = string + fret;
    const pitch = midi % 12;
    const description = `${pitchNames[pitch]}, oitava ${Math.floor(midi / 12) - 1}`;
    return `<button type="button" class="theory-fret ${fret === 0 || fret === 12 ? 'theory-octave' : ''}" data-fret="${fret}" aria-label="Ouvir ${description}, ${fret ? 'casa ' + fret : 'corda solta'}">
      <span>${fret || 'Solta'}</span><strong>${letterNames[pitch]}</strong>
    </button>`;
  }).join('');
}

const widgets = {
  ...labWidgets,
  fretboard:() => `
    <div class="card theory-interactive" data-theory-widget="fretboard">
      <div class="theory-example-heading">${icon('strings')}<h3>Explore as casas</h3></div>
      <p>Escolha a corda e clique numa casa para ouvir uma gravação de violão de nylon. Compare a corda solta com a 12ª casa.</p>
      <label class="field theory-string">Corda
        <select id="theory-string">${strings.map(([label,midi]) => `<option value="${midi}">${label}</option>`).join('')}</select>
      </label>
      <div class="theory-frets" id="theory-frets">${fretCells(strings[0][1])}</div>
      <p class="theory-feedback" role="status" id="fret-feedback"></p>
    </div>`,
  rhythm:() => `
    <div class="card theory-interactive" data-theory-widget="rhythm">
      <div class="theory-example-heading">${icon('headphone')}<h3>Ouça a diferença</h3></div>
      <p>As duas demonstrações têm dois compassos a 60 BPM. O clique grave marca o pulso. O agudo marca o segundo ataque.</p>
      <div class="theory-audio-actions">
        <button type="button" class="button button-secondary" data-theory-rhythm="straight">${icon('play')} Colcheias retas</button>
        <button type="button" class="button button-secondary" data-theory-rhythm="shuffle">${icon('play')} Shuffle</button>
        <button type="button" class="button button-ghost" data-theory-stop disabled>Parar áudio</button>
      </div>
      <p class="theory-feedback" role="status" id="rhythm-feedback"></p>
    </div>`
};

function renderExample(example) {
  return `<div class="card theory-example">
    <div class="theory-example-heading">${icon('guitar')}<h3 id="theory-example-title">${example.title}</h3></div>
    <p>${example.text}</p>
    <div class="theory-table-wrap" role="region" aria-labelledby="theory-example-title" tabindex="0">
      <table class="theory-table" aria-labelledby="theory-example-title">
        <thead><tr>${example.labels.map(label => `<th scope="col">${label}</th>`).join('')}</tr></thead>
        <tbody>${example.rows.map(([label,...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>
    </div>
  </div>`;
}

function renderQuiz(quiz) {
  return `<form class="card theory-quiz" id="theory-quiz">
    <fieldset>
      <legend>Confira o que aprendeu</legend>
      <p>${quiz.question}</p>
      <div class="theory-answers">${quiz.options.map((label,index) =>
        `<label><input type="radio" name="answer" value="${index}" required> <span>${label}</span></label>`).join('')}</div>
    </fieldset>
    <button type="submit" class="button button-secondary">Conferir resposta</button>
    <p class="theory-feedback" role="status" id="quiz-feedback"></p>
  </form>`;
}

function resolveLesson(id) {
  return theoryLessons.find(lesson => lesson.id === id) ?? theoryLessons[0];
}

export function theoryView(id) {
  const lesson = resolveLesson(id);
  const position = theoryLessons.indexOf(lesson);
  const next = theoryLessons[position + 1];
  const previous = theoryLessons[position - 1];
  return `
    <div class="page-header">
      <div><h1>Teoria musical</h1><p class="description">Do braço à estrutura da música, com leitura, escuta e prática para guitarra e violão.</p></div>
    </div>
    <div class="theory-layout">
      <nav class="card theory-index" aria-label="Tópicos de teoria musical">
        <h2>Tópicos</h2>
        <ol>${theoryLessons.map((item,index) => `<li>
          <a href="${theoryHref(item.id)}" ${item === lesson ? 'aria-current="page"' : ''}>
            <span aria-hidden="true">${String(index + 1).padStart(2,'0')}</span>${item.title}
          </a>
        </li>`).join('')}</ol>
      </nav>
      <article class="theory-lesson" aria-labelledby="theory-lesson-title">
        <header class="card theory-lesson-header">
          <span class="tile-icon ${lesson.color}">${icon(lesson.icon)}</span>
          <div><p class="eyebrow">Tópico ${position + 1} de ${theoryLessons.length}</p>
            <h2 id="theory-lesson-title" tabindex="-1">${lesson.title}</h2>
            <p>${lesson.intro}</p>
          </div>
        </header>
        <div class="card theory-explanation">
          ${lesson.sections.map(([heading,text]) => `<section><h3>${heading}</h3><p>${text}</p></section>`).join('')}
        </div>
        ${renderExample(lesson.example)}
        ${widgets[lesson.widget]?.() ?? ''}
        <section class="card theory-practice">
          <div class="theory-example-heading">${icon('target')}<h3>Pratique no instrumento</h3></div>
          <p>${lesson.practice}</p>
          <div class="theory-audio-actions">
            <button type="button" class="button button-primary" data-action="exercise" data-id="${lesson.exercise}">${icon('guitar')} ${lesson.exerciseLabel ?? 'Abrir exercício da trilha'}</button>
            ${(lesson.relatedExercises ?? []).map(([id,label]) => `<button type="button" class="button button-secondary" data-action="exercise" data-id="${id}">${label}</button>`).join('')}
            ${lesson.repertoire ? '<a class="button button-secondary" href="#repertorio">Abrir repertório</a>' : ''}
          </div>
        </section>
        ${renderQuiz(lesson.quiz)}
        <section class="theory-sources" aria-label="Fontes deste tópico">
          <h3>Fontes deste tópico</h3>
          <ul>${lesson.sources.map(([name,url]) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a></li>`).join('')}</ul>
        </section>
        <nav class="theory-pagination" aria-label="Navegar entre tópicos">
          ${previous ? `<a class="button button-secondary" href="${theoryHref(previous.id)}">Tópico anterior</a>` : ''}
          ${next ? `<a class="button button-primary" href="${theoryHref(next.id)}">Próximo tópico</a>` : ''}
        </nav>
      </article>
    </div>`;
}

let audioContext;
let playback;
let playbackVersion = 0;
const recordings = new Map();
// Each MP3 contains consecutive 2.4-second slots from the open string through fret 12.
const guitarSlotSeconds = 2.4;

export function stopTheoryAudio() {
  playbackVersion++;
  const previous = playback;
  playback = undefined;
  if (!previous) return;
  previous.output.disconnect();
  previous.sources.forEach(source => source.stop());
  clearTimeout(previous.finished);
}

async function startAudio() {
  stopTheoryAudio();
  const version = playbackVersion;
  audioContext ??= new AudioContext();
  if (audioContext.state !== 'running') await audioContext.resume();
  if (version !== playbackVersion) return;
  const output = audioContext.createGain();
  output.connect(audioContext.destination);
  playback = {output, sources:[]};
  return playback;
}

function playTone(output, time, frequency, duration, level, type) {
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.001,time);
  gain.gain.exponentialRampToValueAtTime(level,time + .008);
  gain.gain.exponentialRampToValueAtTime(.001,time + duration);
  oscillator.connect(gain).connect(output);
  oscillator.start(time);
  oscillator.stop(time + duration);
}

function noteFrequency(midi) {
  return 440 * 2 ** ((midi - 69) / 12);
}

async function playLabExample(example, finish) {
  const audio = await startAudio();
  if (!audio) return;
  const buffers = await Promise.all(example.events.map(event => event.recording ? loadRecording(event.recording) : null));
  if (audio !== playback) return;
  const start = audioContext.currentTime + .08;
  example.events.forEach((event,index) => {
    const time = start + event.at;
    if (event.recording) {
      const source = audioContext.createBufferSource();
      const gain = audioContext.createGain();
      source.buffer = buffers[index];
      gain.gain.setValueAtTime(1,time + event.duration - .02);
      gain.gain.linearRampToValueAtTime(0,time + event.duration);
      source.connect(gain).connect(audio.output);
      source.start(time,0,event.duration);
      audio.sources.push(source);
    } else {
      for (const pitch of event.pitches) {
        playTone(audio.output,time,noteFrequency(pitch),event.duration,event.volume / Math.sqrt(event.pitches.length),event.type);
      }
    }
  });
  audio.finished = setTimeout(finish,(example.duration + .08) * 1000);
}

function loadRecording(url) {
  if (!recordings.has(url)) {
    const request = fetch(url)
      .then(response => {
        if (!response.ok) throw new Error('A gravação não pôde ser carregada.');
        return response.arrayBuffer();
      })
      .then(encoded => audioContext.decodeAudioData(encoded))
      .catch(error => {
        recordings.delete(url);
        throw error;
      });
    recordings.set(url,request);
  }
  return recordings.get(url);
}

async function playGuitarNote(string, fret, feedback) {
  const pending = startAudio();
  const version = playbackVersion;
  try {
    const audio = await pending;
    if (!audio || !feedback.isConnected) return;
    feedback.textContent = 'Carregando gravação…';
    const url = new URL(`../../assets/violao-corda-${string}.mp3`, import.meta.url);
    const buffer = await loadRecording(url.href);
    if (audio !== playback || !feedback.isConnected) return;

    const source = audioContext.createBufferSource();
    source.buffer = buffer;
    source.connect(audio.output);
    source.onended = () => {
      if (audio !== playback) return;
      stopTheoryAudio();
    };
    source.start(0,fret * guitarSlotSeconds,guitarSlotSeconds);
    audio.sources.push(source);
    const midi = strings[6 - string][1] + fret;
    feedback.textContent = `${pitchNames[midi % 12]} · oitava ${Math.floor(midi / 12) - 1}`;
  } catch {
    if (version !== playbackVersion || !feedback.isConnected) return;
    stopTheoryAudio();
    feedback.textContent = 'A gravação não pôde ser reproduzida. Tente tocar a nota novamente.';
  }
}

async function playRhythm(mode, feedback, stopButton) {
  const audio = await startAudio();
  if (!audio || !feedback.isConnected) return;
  const shuffled = mode === 'shuffle';
  const start = audioContext.currentTime + .08;
  const subdivision = shuffled ? 2 / 3 : .5;
  for (let beat = 0; beat < 8; beat++) {
    playTone(audio.output,start + beat,beat % 4 === 0 ? 420 : 300,.11,.18,'triangle');
    playTone(audio.output,start + beat + subdivision,750,.09,.12,'sine');
  }
  stopButton.disabled = false;
  feedback.textContent = `Tocando ${shuffled ? 'shuffle' : 'colcheias retas'} a 60 BPM.`;
  audio.finished = setTimeout(() => {
    stopTheoryAudio();
    stopButton.disabled = true;
    feedback.textContent = 'Demonstração concluída.';
  },8100);
}

export function bindTheory(root, id) {
  bindTheoryLab(root,playLabExample,stopTheoryAudio);
  const lesson = resolveLesson(id);
  const form = root.querySelector('#theory-quiz');
  const result = root.querySelector('#quiz-feedback');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const choice = Number(new FormData(form).get('answer'));
    const correct = choice === lesson.quiz.answer;
    result.dataset.correct = String(correct);
    result.textContent = `${correct ? 'Correto.' : 'Revise a resposta.'} ${lesson.quiz.why}`;
  });
  form.addEventListener('change', () => {
    result.textContent = '';
    delete result.dataset.correct;
  });

  const fretboard = root.querySelector('[data-theory-widget="fretboard"]');
  if (fretboard) {
    const frets = fretboard.querySelector('#theory-frets');
    const feedback = fretboard.querySelector('#fret-feedback');
    const stringSelect = fretboard.querySelector('select');
    stringSelect.addEventListener('change', event => {
      stopTheoryAudio();
      feedback.textContent = '';
      frets.innerHTML = fretCells(Number(event.target.value));
    });
    frets.addEventListener('click', event => {
      const note = event.target.closest('[data-fret]');
      if (note) void playGuitarNote(6 - stringSelect.selectedIndex,Number(note.dataset.fret),feedback);
    });
  }

  const rhythm = root.querySelector('[data-theory-widget="rhythm"]');
  if (rhythm) {
    const feedback = rhythm.querySelector('#rhythm-feedback');
    const stop = rhythm.querySelector('[data-theory-stop]');
    rhythm.addEventListener('click', event => {
      const control = event.target.closest('button');
      if (control === stop) {
        stopTheoryAudio();
        stop.disabled = true;
        feedback.textContent = 'Áudio interrompido.';
      } else if (control?.dataset.theoryRhythm) {
        void playRhythm(control.dataset.theoryRhythm,feedback,stop).catch(() => {
          stop.disabled = true;
          feedback.textContent = 'O navegador não conseguiu reproduzir o exemplo.';
        });
      }
    });
  }
}
