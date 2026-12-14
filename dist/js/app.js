import { exercises, phases, techniques, noiseLevels, difficulties, tones } from './practice/data.js';
import { icon } from './icons.js';
import { openTutorial, syncTutorial } from './tutorial.js';
import { theoryView, bindTheory, stopTheoryAudio } from './theory/view.js';
import { tunerView, bindTuner, stopTuner } from './tuner/view.js';
import {
  exerciseById, techniqueById, exerciseKey, songKey, exerciseFor, control,
  completedExercise, recommendedExercise, targets, getTarget, getPart,
  songStats, attemptTitle, sortAttempts
} from './practice/model.js';

const storageKey = 'estacao-do-drive-v1';
const main = document.querySelector('#main');
const dialog = document.querySelector('#dialog');
let state = {songs:[], attempts:[]};
let loadError = false;
try {
  const saved = localStorage.getItem(storageKey);
  if (saved) {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.songs) || !Array.isArray(parsed.attempts)) throw new Error('Dados inválidos');
    state = parsed;
  }
} catch {
  loadError = true;
}

const pages = [
  ['painel','Painel','home'],
  ['trilha','Trilha de prática','guitar'],
  ['teoria','Teoria musical','book'],
  ['afinador','Afinador','wave'],
  ['repertorio','Repertório','music'],
  ['historico','Histórico','history'],
  ['comparar','Comparar tentativas','compare'],
  ['progresso','Progresso','chart']
];
let phaseFilter = 'all';
let historyFilter = 'all';
let comparison = {target:'', first:'', second:''};
let toastTimeout;
let returnFocus;

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
}
function today(date = new Date()) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
const dateShort = date => new Intl.DateTimeFormat('pt-BR').format(new Date(date + 'T12:00:00'));
const todayLong = () => new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
const minutes = value => value < 60 ? `${value} min` : `${Math.floor(value / 60)} h ${value % 60 ? value % 60 + ' min' : ''}`.trim();
const plural = (count, one, many) => `${count} ${count === 1 ? one : many}`;
const tag = (label, color = '') => `<span class="tag ${color}">${esc(label)}</span>`;
const tile = (symbol, color = '') => `<span class="tile-icon ${color}">${icon(symbol)}</span>`;
const btn = (label, action, {symbol, variant='secondary', small=false, attr=''} = {}) =>
  `<button type="button" class="button button-${variant}${small ? ' button-small' : ''}" data-action="${action}" ${attr}>${symbol ? icon(symbol) : ''}${esc(label)}</button>`;
const link = (label, href, symbol, variant='text') =>
  `<a class="button button-${variant}" href="#${href}">${symbol ? icon(symbol) : ''}${esc(label)}</a>`;
const attrTarget = target => `data-target="${esc(target)}"`;
const pageHeading = (title, description, action = '') => `<div class="page-header">
  <div><h1>${esc(title)}</h1><p class="description">${esc(description)}</p></div>${action}
</div>`;
const sectionHeading = (title, action = '', subtitle = '') => `<div class="section-header">
  <div><h2>${esc(title)}</h2>${subtitle ? `<p>${esc(subtitle)}</p>` : ''}</div>${action}
</div>`;
const empty = (symbol, title, description, action = '') => `<div class="card empty">
  ${tile(symbol, 'violet')}<h2>${esc(title)}</h2><p>${esc(description)}</p>${action}
</div>`;
const option = (value, label, current) => `<option value="${esc(value)}"${String(value) === String(current) ? ' selected' : ''}>${esc(label)}</option>`;

function targetOptions(current) {
  return targets(state.songs).map(group =>
    `<optgroup label="${esc(group.label)}">${group.items.map(item => option(item.key, item.name, current)).join('')}</optgroup>`
  ).join('');
}

function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.hidden = true; }, 4300);
}

function commit(update) {
  const next = structuredClone(state);
  update(next);
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    if (dialog.open) setFormError('O navegador não conseguiu salvar. Confira a disponibilidade do armazenamento e tente novamente.');
    else notify('O navegador não conseguiu salvar a alteração.');
    return false;
  }
  state = next;
  return true;
}

function dashboard() {
  const suggested = recommendedExercise(state.attempts);
  const phase = phases.find(entry => entry.id === suggested.phase);
  const phaseExercises = exercises.filter(exercise => exercise.phase === phase.id);
  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 6);
  const startDate = today(weekStart);
  const week = state.attempts.filter(attempt => attempt.date >= startDate && attempt.date <= today());
  const totalTime = week.reduce((sum, attempt) => sum + attempt.duration, 0);
  const cleanParts = state.songs.reduce((sum, song) => sum + song.parts.filter(part => part.clean).length, 0);
  const doneExercises = exercises.filter(exercise => completedExercise(exercise, state.attempts)).length;
  const lastAttempt = sortAttempts(state.attempts)[0];
  const stats = [
    ['clock', 'coral', minutes(totalTime), 'Nos últimos 7 dias'],
    ['calendar', 'violet', week.length, week.length === 1 ? 'Sessão em 7 dias' : 'Sessões em 7 dias'],
    ['check', 'mint', cleanParts, cleanParts === 1 ? 'Trecho com ruído sob controle' : 'Trechos com ruído sob controle'],
    ['target', 'coral', `${doneExercises}/${exercises.length}`, 'Exercícios dominados']
  ];
  return `
    ${pageHeading('Painel de prática','Controle o ruído e conecte seus trechos até tocar a música inteira.',
      `<div class="panel-tools"><span class="date-stamp">${icon('calendar')}${esc(todayLong())}</span>
        ${btn('Ver tutorial','tutorial',{symbol:'book',small:true})}</div>`)}
    <article class="hero">
      <img class="hero-image" src="assets/guitarra.webp" alt="" fetchpriority="high">
      <div class="hero-content">
        <p class="eyebrow">${icon('bolt')} Próximo exercício recomendado</p>
        <h2>${esc(suggested.name)}</h2>
        <p class="hero-description">${esc(suggested.description)}</p>
        <div class="hero-meta">
          <span>${icon('clock')} ${suggested.minutes} min</span>
          <span>${icon('metronome')} ${suggested.bpm} BPM</span>
          <span>${icon('eq')} ${suggested.requiresDrive === false ? 'Som limpo' : 'Limpo e drive'}</span>
        </div>
        <div class="hero-actions">
          ${btn('Iniciar exercício','new-session',{symbol:'play',variant:'primary',attr:attrTarget(exerciseKey(suggested.id))})}
          ${btn('Ver instruções','exercise',{symbol:'book',attr:`data-id="${suggested.id}"`})}
        </div>
      </div>
    </article>
    <div class="stats" aria-label="Resumo da prática">
      ${stats.map(([symbol,color,value,label]) => `<div class="stat">${tile(symbol,color)}<div><div class="stat-value">${esc(value)}</div><div class="stat-label">${esc(label)}</div></div></div>`).join('')}
    </div>
    <div class="dashboard-lower">
      <section class="section">
        ${sectionHeading('Trilha de prática',link('Ver trilha','trilha'),phase.name)}
        <div class="card practice-list">
          ${phaseExercises.map(exercise => {
            const technique = techniqueById[exercise.technique];
            const complete = completedExercise(exercise, state.attempts);
            const isCurrent = exercise.id === suggested.id;
            const stateLabel = complete ? 'Dominado' : isCurrent ? 'Recomendado' : 'A praticar';
            return `<div class="practice-row">
              ${tile(technique.icon, technique.color)}
              <div class="row-text"><strong>${esc(exercise.name)}</strong><small>${esc(technique.short)} · ${exercise.minutes} min</small></div>
              <span class="row-status ${complete ? 'done' : isCurrent ? 'current' : ''}">${stateLabel}</span>
              <button type="button" class="button button-ghost icon-button row-button" data-action="exercise" data-id="${exercise.id}" aria-label="Ver exercício ${esc(exercise.name)}">${icon('book')}</button>
            </div>`;
          }).join('')}
        </div>
      </section>
      <section class="section">
        ${sectionHeading(lastAttempt ? 'Última sessão' : 'Meu repertório',link(lastAttempt ? 'Ver histórico' : 'Ver repertório',lastAttempt ? 'historico' : 'repertorio'))}
        <div class="card focus-card">
          ${tile(lastAttempt ? 'history' : 'music','mint')}
          <h3>${lastAttempt ? esc(attemptTitle(lastAttempt,state.songs)) : 'Do primeiro riff à música inteira'}</h3>
          <p>${lastAttempt ? esc(`${lastAttempt.bpm} BPM · ${tones[lastAttempt.tone]} · Ruído ${noiseLevels[lastAttempt.noise].toLowerCase()}`) : 'Escolha uma música de rock ou blues e divida a estrutura em trechos que você já conhece ou quer aprender.'}</p>
          ${lastAttempt ? btn('Ver detalhes','attempt',{variant:'text',small:true,attr:`data-id="${lastAttempt.id}"`}) : btn('Cadastrar música','song',{symbol:'plus',variant:'text',small:true})}
        </div>
      </section>
    </div>`;
}

function pathway() {
  const recommended = recommendedExercise(state.attempts);
  return `
    ${pageHeading('Trilha de prática','Avance em três etapas. Comece com som limpo e use drive quando o exercício pedir a comparação.')}
    <div class="filters" aria-label="Filtrar etapas">
      ${[['all','Todas as etapas'],...phases.map(phase => [phase.id,phase.name])].map(([id,label]) =>
        `<button type="button" class="filter" data-action="phase" data-id="${id}" aria-pressed="${id === phaseFilter}">${esc(label)}</button>`).join('')}
    </div>
    <div class="phase-stack">
      ${phases.filter(phase => phaseFilter === 'all' || phaseFilter === phase.id).map(phase => {
        const lessons = exercises.filter(exercise => exercise.phase === phase.id);
        const complete = lessons.filter(exercise => completedExercise(exercise, state.attempts)).length;
        return `<section class="card phase-card">
          <div class="phase-head"><div><h2>${esc(phase.name)}</h2><p>${esc(phase.description)}</p></div>
            ${tag(`${complete}/${lessons.length} dominados`, complete === lessons.length ? 'mint' : '')}
          </div>
          ${lessons.map(exercise => {
            const technique = techniqueById[exercise.technique];
            const done = completedExercise(exercise,state.attempts);
            return `<article class="exercise-summary">
              <div class="exercise-content">${tile(technique.icon,technique.color)}
                <div><h3>${esc(exercise.name)}</h3><p>${esc(exercise.description)}</p>
                  <div class="tags">${tag(`${exercise.minutes} min`)}${tag(`${exercise.bpm} BPM`)}${done ? tag('Dominado','mint') : exercise.id === recommended.id ? tag('Recomendado','coral') : ''}</div>
                </div>
              </div>
              <div class="exercise-actions">
                ${btn('Instruções','exercise',{symbol:'book',variant:'ghost',small:true,attr:`data-id="${exercise.id}"`})}
                ${btn('Praticar','new-session',{symbol:'play',variant:exercise.id === recommended.id ? 'primary' : 'secondary',small:true,attr:attrTarget(exerciseKey(exercise.id))})}
              </div>
            </article>`;
          }).join('')}
        </section>`;
      }).join('')}
    </div>`;
}

function repertoire() {
  return `
    ${pageHeading('Repertório','Divida cada música em trechos, planeje suas sessões e acompanhe o que já sai com ruído controlado.',
      btn('Nova música','song',{symbol:'plus',variant:'primary'}))}
    ${state.songs.length ? `<div class="song-stack">${state.songs.map(song => {
      const stats = songStats(song,state.attempts);
      return `<article class="card song-card">
        <header class="song-head">
          <div class="song-heading">${tile('music','violet')}<div><h2>${esc(song.name)}</h2>
            <p>${esc([song.artist,song.genre,song.bpm && `${song.bpm} BPM de referência`].filter(Boolean).join(' · '))}</p></div></div>
          <div class="song-buttons">
            ${btn('Editar música','song',{symbol:'edit',variant:'ghost',small:true,attr:`data-id="${song.id}"`})}
            ${btn('Praticar música inteira','new-session',{symbol:'play',small:true,attr:attrTarget(songKey(song.id))})}
          </div>
        </header>
        <div class="song-progress"><progress value="${stats.clean}" max="${stats.total || 1}" aria-label="Trechos sem ruído de ${esc(song.name)}"></progress><span>${stats.clean}/${stats.total} trechos sem ruído</span></div>
        ${song.parts.length ? `<div class="parts">${song.parts.map(part => `
          <div class="part-row">
            <div class="part-text"><strong>${esc(part.name)}</strong>
              <small>${esc([part.bpm && `${part.bpm} BPM`, part.goal].filter(Boolean).join(' · ') || 'Sem meta definida')}</small>
            </div>
            <div class="part-actions">
              <label class="clean-toggle"><input type="checkbox" data-clean="${song.id}:${part.id}" aria-label="Sem ruídos excessivos em ${esc(song.name)} · ${esc(part.name)}" ${part.clean ? 'checked' : ''}> Sem ruídos excessivos</label>
              ${btn('Editar trecho','part',{symbol:'edit',variant:'ghost',small:true,attr:`data-song="${song.id}" data-id="${part.id}"`})}
              ${btn('Praticar','new-session',{symbol:'play',small:true,attr:attrTarget(songKey(song.id,part.id))})}
            </div>
          </div>`).join('')}</div>` : ''}
        <footer class="song-footer">${btn('Adicionar trecho','part',{symbol:'plus',variant:'text',small:true,attr:`data-song="${song.id}"`})}
          ${stats.attempts ? `<span class="tag">${plural(stats.attempts,'sessão','sessões')} · ${plural(stats.fullAttempts,'tentativa completa','tentativas completas')}</span>` : ''}
        </footer>
      </article>`;
    }).join('')}</div>` : empty('music','Seu repertório começa aqui','Cadastre uma música que você já toca em parte. Comece pelo riff ou pela introdução e adicione as próximas partes conforme avançar.',
      btn('Cadastrar primeira música','song',{symbol:'plus',variant:'primary'}))}
  `;
}

function history() {
  const list = sortAttempts(state.attempts).filter(attempt =>
    historyFilter === 'all' || attempt.target.startsWith(historyFilter + ':'));
  const count = state.attempts.length;
  return `
    ${pageHeading('Histórico de sessões','Releia suas metas, identifique ruídos recorrentes e escolha uma tentativa para comparar.')}
    ${count ? `<div class="filters" aria-label="Filtrar sessões">
      ${[['all','Todas'],['exercise','Exercícios'],['song','Músicas']].map(([id,label]) => `<button type="button" class="filter" data-action="history-filter" data-id="${id}" aria-pressed="${historyFilter === id}">${label}</button>`).join('')}
    </div>` : ''}
    ${list.length ? `<div class="card history-wrap"><table class="history-table">
      <thead><tr><th scope="col">Sessão</th><th scope="col">Data</th><th scope="col">Duração</th><th scope="col">Andamento</th><th scope="col">Ruído</th><th scope="col">Ações</th></tr></thead>
      <tbody>${list.map(attempt => `<tr>
        <td><strong>${esc(attemptTitle(attempt,state.songs))}</strong><small>${esc(tones[attempt.tone])} · ${esc(difficulties[attempt.difficulty])}</small></td>
        <td><time datetime="${attempt.date}">${dateShort(attempt.date)}</time></td>
        <td>${minutes(attempt.duration)}</td><td>${attempt.bpm} BPM</td>
        <td>${tag(noiseLevels[attempt.noise],control(attempt) ? 'mint' : 'coral')}</td>
        <td><div class="history-tools">${btn('Detalhes','attempt',{variant:'ghost',small:true,attr:`data-id="${attempt.id}"`})}
          ${btn('Comparar','compare-attempt',{variant:'text',small:true,attr:`data-id="${attempt.id}"`})}</div></td>
      </tr>`).join('')}</tbody>
    </table></div>` : empty('history',count ? 'Nenhuma sessão nesta categoria' : 'Nenhuma sessão registrada',
      count ? 'As sessões aparecem aqui quando você pratica um item desta categoria.' : 'Registre a primeira tentativa para guardar o que tocou, o andamento e o ruído percebido.',
      btn('Nova sessão','new-session',{symbol:'plus',variant:'primary'}))}
  `;
}

function comparisonPage() {
  const ordered = sortAttempts(state.attempts);
  const grouped = new Map();
  for (const attempt of ordered) {
    if (!grouped.has(attempt.target)) grouped.set(attempt.target, []);
    grouped.get(attempt.target).push(attempt);
  }
  const groups = [...grouped].filter(([, attempts]) => attempts.length >= 2);
  const header = pageHeading('Comparar tentativas','Coloque duas tentativas do mesmo exercício ou trecho lado a lado.');
  if (!groups.length) return header + empty('compare','Registre duas tentativas do mesmo item',
    'Experimente tocar em som limpo e repetir com drive no mesmo BPM. As duas sessões ficam disponíveis para comparação.',
    link('Abrir histórico','historico','history','secondary'));

  if (!groups.some(([target]) => target === comparison.target)) {
    comparison = {target:groups[0][0],first:'',second:''};
  }
  const choices = grouped.get(comparison.target);
  let newer = choices.find(attempt => attempt.id === comparison.second);
  let older = choices.find(attempt => attempt.id === comparison.first);
  if (!newer || !older || newer.id === older.id) {
    newer ??= choices.find(attempt => attempt.id !== older?.id);
    older = choices.find(attempt => attempt.id !== newer.id);
    comparison = {target:comparison.target,first:older.id,second:newer.id};
  }

  const choiceList = chosen => choices.map((attempt,index) =>
    option(attempt.id,`Sessão ${choices.length - index} · ${dateShort(attempt.date)} · ${tones[attempt.tone]} · ${attempt.bpm} BPM`,chosen)).join('');
  const signed = value => value > 0 ? `+${value}` : `${value}`;
  const change = `Andamento ${signed(newer.bpm - older.bpm)} BPM · Duração ${signed(newer.duration - older.duration)} min`;
  const noiseChange = newer.noise === older.noise ? 'mesmo nível de ruído' :
    newer.noise < older.noise ? 'menos ruído percebido na tentativa B' : 'mais ruído percebido na tentativa B';
  const rows = [
    ['Data',attempt => dateShort(attempt.date)],
    ['Som',attempt => tones[attempt.tone]],
    ['Andamento',attempt => `${attempt.bpm} BPM`],
    ['Duração',attempt => minutes(attempt.duration)],
    ['Dificuldade',attempt => difficulties[attempt.difficulty]],
    ['Ruído percebido',attempt => noiseLevels[attempt.noise]],
    ['Meta da sessão',attempt => attempt.goal],
    ['Meta cumprida',attempt => attempt.goalMet ? 'Sim' : 'Ainda não'],
    ['Erros percebidos',attempt => attempt.errors],
    ['Observações sobre ruído',attempt => attempt.notes]
  ];
  return `${header}
    <label class="field">Exercício ou trecho
      <select id="compare-target">${groups.map(([target,list]) => option(target,attemptTitle(list[0],state.songs),comparison.target)).join('')}</select>
    </label>
    <div class="comparison-selectors">
      <label class="field">Tentativa A<select id="compare-first">${choiceList(older.id)}</select></label>
      <label class="field">Tentativa B<select id="compare-second">${choiceList(newer.id)}</select></label>
    </div>
    <p class="insight">${esc(`${change} · ${noiseChange}.`)}${older.bpm !== newer.bpm || older.tone !== newer.tone ? ' O timbre ou o andamento mudou entre as tentativas.' : ''}</p>
    <div class="card history-wrap">
      <table class="compare-table">
        <thead><tr><th scope="col">Registro</th><th scope="col">Tentativa A</th><th scope="col">Tentativa B</th></tr></thead>
        <tbody>${rows.map(([label,read]) => `<tr><th scope="row">${label}</th><td>${esc(read(older) || '—')}</td><td>${esc(read(newer) || '—')}</td></tr>`).join('')}</tbody>
      </table>
    </div>`;
}

function progressView() {
  const bestBpm = (attempts,tone) => Math.max(0,...attempts.filter(attempt => control(attempt) && attempt.tone === tone).map(attempt => attempt.bpm));
  const bpmText = (attempts,tone) => bestBpm(attempts,tone) ? `${bestBpm(attempts,tone)} BPM` : '—';
  return `
    ${pageHeading('Progresso','Veja em quais técnicas você controla o ruído e quais partes do repertório estão firmes.')}
    <section class="section">
      ${sectionHeading('Por técnica','','Cada barra mostra a proporção de sessões com ruído controlado ou leve. Os maiores BPMs também usam essas sessões.')}
      <div class="progress-grid">
        ${techniques.map(technique => {
          const attempts = state.attempts.filter(attempt => attempt.technique === technique.id);
          const clean = attempts.filter(control).length;
          const text = attempts.length ? `${clean}/${attempts.length} com ruído controlado ou leve` : 'Aguardando a primeira sessão';
          return `<article class="card progress-card">
            <div class="progress-heading">${tile(technique.icon,technique.color)}<div><h3>${esc(technique.name)}</h3><p>${esc(text)}</p></div></div>
            <progress value="${clean}" max="${attempts.length || 1}" aria-label="Sessões com ruído controlado ou leve em ${esc(technique.name)}"></progress>
            <div class="progress-meta"><span>Limpo ${bpmText(attempts,'limpo')}</span><span>Drive ${bpmText(attempts,'drive')}</span></div>
          </article>`;
        }).join('')}
      </div>
    </section>
    <section class="section">
      ${sectionHeading('Por música',link('Ver repertório','repertorio'))}
      ${state.songs.length ? `<div class="progress-grid">
        ${state.songs.map(song => {
          const stats = songStats(song,state.attempts);
          const whole = sortAttempts(state.attempts.filter(attempt => attempt.target === songKey(song.id)))[0];
          return `<article class="card progress-card">
            <div class="progress-heading">${tile('music','violet')}<div><h3>${esc(song.name)}</h3><p>${stats.clean}/${stats.total} trechos sem ruídos excessivos</p></div></div>
            <progress value="${stats.clean}" max="${stats.total || 1}" aria-label="Trechos sem ruídos excessivos de ${esc(song.name)}"></progress>
            <div class="progress-meta"><span>${plural(stats.attempts,'sessão','sessões')}</span><span>${plural(stats.fullAttempts,'tentativa completa','tentativas completas')}</span></div>
            ${whole ? `<div class="progress-meta">Última tentativa completa · ${whole.bpm} BPM · ${esc(tones[whole.tone])} · ruído ${esc(noiseLevels[whole.noise].toLowerCase())}</div>` : ''}
          </article>`;
        }).join('')}
      </div>` : empty('music','Adicione sua primeira música','Marque os trechos que você consegue tocar sem ruídos excessivos para ver o avanço por música.')}
    </section>`;
}

const views = {painel:dashboard,trilha:pathway,teoria:theoryView,afinador:tunerView,repertorio:repertoire,historico:history,comparar:comparisonPage,progresso:progressView};
const currentPage = () => {
  const route = location.hash.slice(1);
  if (route.startsWith('teoria/')) return 'teoria';
  return Object.hasOwn(views, route) ? route : 'painel';
};

function render({focus = false} = {}) {
  const page = currentPage();
  document.querySelector('#breadcrumb').textContent = pages.find(([id]) => id === page)[1];
  document.querySelector('#nav').innerHTML = `<p class="nav-label">PRÁTICA</p>${pages.map(([id,label,symbol]) => `
    <a class="nav-link" href="#${id}" ${id === page ? 'aria-current="page"' : ''} title="${label}" aria-label="${label}">${icon(symbol)}<span>${label}</span></a>`
  ).join('')}`;
  const lessonId = page === 'teoria' ? location.hash.split('/')[1] : undefined;
  stopTheoryAudio();
  stopTuner();
  main.innerHTML = views[page](lessonId);
  if (page === 'teoria') bindTheory(main,lessonId);
  if (page === 'afinador') bindTuner(main);
  if (focus) {
    main.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  syncTutorial(page);
}
function go(page) {
  if (currentPage() === page) render({focus:true});
  else location.hash = page;
}

function modal(title, content) {
  if (!dialog.open) returnFocus = document.activeElement;
  stopSessionTools();
  dialog.innerHTML = `<div class="dialog-head">
    <h2 id="dialog-title">${esc(title)}</h2>
    <button type="button" class="button button-ghost icon-button" data-action="close" aria-label="Fechar">${icon('close')}</button>
  </div>${content}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  const firstField = dialog.querySelector('input:not([type="checkbox"]), select, textarea');
  if (firstField) firstField.focus({preventScroll:true});
  else dialog.querySelector('[data-action="close"]').focus();
}

const formActions = label => `<p class="form-error" role="alert" hidden></p><div class="dialog-actions">
  ${btn('Cancelar','close',{variant:'ghost'})}
  <button class="button button-primary" type="submit">${icon('check')}${esc(label)}</button>
</div>`;
const input = (label, name, value = '', options = '') =>
  `<label class="field">${esc(label)}<input name="${name}" value="${esc(value ?? '')}" ${options}></label>`;
const area = (label, name, value = '', placeholder = '') =>
  `<label class="field">${esc(label)}<textarea name="${name}" maxlength="1200" placeholder="${esc(placeholder)}">${esc(value ?? '')}</textarea></label>`;
const select = (label, name, options) => `<label class="field">${esc(label)}<select name="${name}">${options}</select></label>`;

function exerciseModal(id) {
  const exercise = exerciseById[id];
  if (!exercise) return;
  modal(exercise.name,`<div class="dialog-body">
    <p>${esc(exercise.description)}</p>
    <div class="tags">${tag(techniqueById[exercise.technique].short,'coral')}${tag(`${exercise.minutes} min`)}${tag(`${exercise.bpm} BPM`)}</div>
    <ol class="steps">${exercise.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol>
    <div class="insight"><strong>Critério de avanço</strong><br>${esc(exercise.criterion)} Marque a meta cumprida quando o ruído estiver controlado ou leve${exercise.requiresDrive === false ? '' : ' em uma tentativa com drive'}.</div>
    <div class="dialog-actions">${btn('Iniciar exercício','new-session',{symbol:'play',variant:'primary',attr:attrTarget(exerciseKey(id))})}</div>
  </div>`);
}

function songModal(id = '') {
  const song = state.songs.find(entry => entry.id === id);
  modal(song ? 'Editar música' : 'Cadastrar música',`<form class="dialog-body" data-form="song" data-id="${id}">
    ${input('Nome da música','name',song?.name,'required maxlength="90" placeholder="Ex. Do I Wanna Know?"')}
    ${input('Artista','artist',song?.artist,'maxlength="75" placeholder="Opcional"')}
    <div class="field-row">
      ${select('Estilo','genre',['Rock','Blues','Blues rock','Outro'].map(genre => option(genre,genre,song?.genre)).join(''))}
      ${input('BPM de referência','bpm',song?.bpm,'type="number" min="30" max="300" placeholder="Opcional"')}
    </div>
    ${formActions(song ? 'Salvar alterações' : 'Cadastrar música')}
  </form>`);
}

function partModal(songId, id = '') {
  const song = state.songs.find(entry => entry.id === songId);
  if (!song) return;
  const part = song.parts.find(entry => entry.id === id);
  modal(part ? 'Editar trecho' : 'Adicionar trecho',`<form class="dialog-body" data-form="part" data-song="${songId}" data-id="${id}">
    <p class="description">${esc(song.name)}</p>
    <div class="field-row">
      ${input('Nome do trecho','name',part?.name,'required maxlength="75" placeholder="Ex. Riff principal"')}
      ${input('BPM alvo','bpm',part?.bpm,'type="number" min="30" max="300" placeholder="Opcional"')}
    </div>
    ${area('Meta sugerida por sessão','goal',part?.goal,'Ex. Tocar quatro voltas sem ressonância ao trocar de corda.')}
    ${formActions(part ? 'Salvar alterações' : 'Adicionar trecho')}
  </form>`);
}

function attemptModal(id) {
  const attempt = state.attempts.find(entry => entry.id === id);
  if (!attempt) return;
  const details = [
    ['Data',dateShort(attempt.date)],
    ['Duração',minutes(attempt.duration)],
    ['Som',tones[attempt.tone]],
    ['Andamento',`${attempt.bpm} BPM`],
    ['Dificuldade',difficulties[attempt.difficulty]],
    ['Ruído percebido',noiseLevels[attempt.noise]],
    ['Técnica em foco',techniqueById[attempt.technique]?.name ?? 'Geral'],
    ['Meta cumprida',attempt.goalMet ? 'Sim' : 'Ainda não'],
    ['Meta da sessão',attempt.goal,true],
    ['Erros percebidos',attempt.errors,true],
    ['Observações sobre ruído',attempt.notes,true]
  ];
  modal(attemptTitle(attempt,state.songs),`<div class="dialog-body">
    <dl class="attempt-info">${details.map(([label,value,wide]) => `<div ${wide ? 'class="wide"' : ''}><dt>${label}</dt><dd>${esc(value || '—')}</dd></div>`).join('')}</dl>
    <div class="dialog-actions">
      ${btn('Editar registro','edit-attempt',{symbol:'edit',attr:`data-id="${id}"`})}
      ${btn('Comparar tentativas','compare-attempt',{symbol:'compare',variant:'primary',attr:`data-id="${id}"`})}
    </div>
  </div>`);
}

function suggestedTone(key, previous) {
  return exerciseFor(key)?.requiresDrive === false || previous?.tone !== 'limpo' ? 'limpo' : 'drive';
}

function sessionModal(key, attemptId = '') {
  const attempt = state.attempts.find(entry => entry.id === attemptId);
  const targetKey = attempt?.target ?? key ?? exerciseKey(recommendedExercise(state.attempts).id);
  const target = getTarget(state.songs,targetKey);
  if (!target) return;
  const previous = sortAttempts(state.attempts.filter(entry => entry.target === targetKey))[0];
  const tone = attempt?.tone ?? suggestedTone(targetKey,previous);
  modal(attempt ? 'Editar sessão' : 'Nova sessão',`<form class="dialog-body" data-form="session" data-id="${attemptId}">
    ${select('Exercício ou trecho','target',targetOptions(targetKey))}
    <div class="session-panel" id="session-guide"></div>
    <div class="field-row three">
      ${select('Som','tone',Object.entries(tones).map(([value,label]) => option(value,label,tone)).join(''))}
      ${input('Andamento (BPM)','bpm',attempt?.bpm ?? previous?.bpm ?? target.bpm ?? 60,'type="number" required min="30" max="300"')}
      ${input('Duração (min)','duration',attempt?.duration,'type="number" required min="1" max="720" placeholder="Ex. 8"')}
    </div>
    ${attempt ? '' : `<div class="timer-row">
      <span class="timer-display" id="timer-display" aria-label="Tempo de prática">00:00</span>
      ${btn('Iniciar cronômetro','timer',{symbol:'clock',small:true})}
      ${btn('Ligar metrônomo','metro',{symbol:'metronome',small:true})}
    </div>`}
    <div class="field-row three">
      ${input('Data da sessão','date',attempt?.date ?? today(),`type="date" required max="${today()}"`)}
      ${select('Dificuldade','difficulty',difficulties.map((label,index) => option(index,label,attempt?.difficulty ?? 2)).join(''))}
      ${select('Ruído percebido','noise',option('','Selecione',attempt?.noise ?? '') + noiseLevels.map((label,index) => option(index,label,attempt?.noise)).join(''))}
    </div>
    ${select('Técnica em foco','technique',[option('','Geral',attempt?.technique ?? target.technique),...techniques.map(technique => option(technique.id,technique.name,attempt?.technique ?? target.technique))].join(''))}
    ${area('Meta da sessão','goal',attempt?.goal ?? target.goal,'Ex. Tocar quatro voltas no mesmo andamento.')}
    <label class="clean-toggle"><input type="checkbox" name="goalMet" ${attempt?.goalMet ? 'checked' : ''}> Cumpri a meta desta sessão</label>
    ${area('Erros percebidos','errors',attempt?.errors,'Ex. Palhetada atrasou na troca para a 4ª corda.')}
    ${area('Observações sobre ruído','notes',attempt?.notes,'Ex. Na pausa com drive, a 5ª corda continuou vibrando.')}
    <label class="clean-toggle" id="mark-part" hidden><input type="checkbox" name="markClean"> Marcar este trecho como praticável sem ruídos excessivos</label>
    ${formActions(attempt ? 'Salvar alterações' : 'Salvar sessão')}
  </form>`);
  const form = dialog.querySelector('form');
  form.elements.noise.required = true;
  refreshSessionTarget(form, false);
}

function refreshSessionTarget(form, updateFields) {
  const key = form.elements.target.value;
  const target = getTarget(state.songs,key);
  if (!target) return;
  const exercise = exerciseFor(key);
  const previous = sortAttempts(state.attempts.filter(attempt => attempt.target === key))[0];
  if (updateFields) {
    form.elements.bpm.value = previous?.bpm ?? target.bpm ?? 60;
    form.elements.tone.value = suggestedTone(key,previous);
    form.elements.technique.value = target.technique ?? '';
    form.elements.goal.value = target.goal ?? '';
    form.elements.goalMet.checked = false;
    form.elements.markClean.checked = false;
  }

  const part = getPart(state.songs,key);
  form.querySelector('#mark-part').hidden = !part || part.clean;
  const guide = form.querySelector('#session-guide');
  const hint = updateFields || !form.dataset.id;
  const pair = hint && previous ?
    `<p class="session-guide">Última tentativa: ${previous.bpm} BPM · ${esc(tones[previous.tone])} · ruído ${esc(noiseLevels[previous.noise].toLowerCase())}.</p>` : '';
  guide.innerHTML = exercise ? `
    <p class="session-guide"><strong>Critério de avanço</strong> · ${esc(exercise.criterion)}</p>
    <details><summary>Passos do exercício</summary><ol class="steps">${exercise.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></details>
    ${pair}` : pair;
}

function setFormError(message) {
  const error = dialog.querySelector('.form-error');
  if (!error) return;
  error.textContent = message;
  error.hidden = !message;
}

function storeForm(form) {
  const values = new FormData(form);
  const get = name => String(values.get(name) ?? '').trim();
  const id = form.dataset.id;
  setFormError('');
  if (form.dataset.form === 'song') {
    if (!get('name')) return setFormError('Informe o nome da música.');
    const fields = {name:get('name'),artist:get('artist'),genre:get('genre'),bpm:Number(get('bpm')) || null};
    if (!commit(next => {
      if (id) Object.assign(next.songs.find(song => song.id === id),fields);
      else next.songs.push({id:crypto.randomUUID(),...fields,parts:[]});
    })) return;
    dialog.close();
    render();
    notify(id ? 'Música atualizada.' : 'Música cadastrada. Agora você pode adicionar trechos.');
    return;
  }
  if (form.dataset.form === 'part') {
    if (!get('name')) return setFormError('Informe o nome do trecho.');
    const fields = {name:get('name'),goal:get('goal'),bpm:Number(get('bpm')) || null};
    if (!commit(next => {
      const song = next.songs.find(entry => entry.id === form.dataset.song);
      if (id) Object.assign(song.parts.find(part => part.id === id),fields);
      else song.parts.push({id:crypto.randomUUID(),...fields,clean:false});
    })) return;
    dialog.close();
    render();
    notify(id ? 'Trecho atualizado.' : 'Trecho adicionado.');
    return;
  }

  const target = getTarget(state.songs,get('target'));
  if (!target || get('noise') === '') return setFormError('Selecione o item praticado e o ruído percebido.');
  const part = getPart(state.songs,target.key);
  const fields = {
    target:target.key,
    targetName:target.song ? `${target.song} · ${target.name}` : target.name,
    technique:get('technique'), tone:get('tone'), date:get('date'), bpm:Number(get('bpm')),
    duration:Number(get('duration')), difficulty:Number(get('difficulty')), noise:Number(get('noise')),
    goal:get('goal'), goalMet:values.has('goalMet'), errors:get('errors'), notes:get('notes')
  };
  const mark = part && !part.clean && values.has('markClean');
  if (mark && !control(fields)) return setFormError('Para marcar este trecho, selecione ruído controlado ou leve, ou desmarque a opção.');
  const wasComplete = exerciseFor(target.key) && completedExercise(exerciseFor(target.key),state.attempts);
  if (!commit(next => {
    if (id) Object.assign(next.attempts.find(attempt => attempt.id === id),fields);
    else next.attempts.push({id:crypto.randomUUID(),createdAt:new Date().toISOString(),...fields});
    if (mark) getPart(next.songs,target.key).clean = true;
  })) return;

  const exercise = exerciseFor(target.key);
  const advanced = exercise && !wasComplete && completedExercise(exercise,state.attempts);
  dialog.close();
  render();
  notify(id ? 'Sessão atualizada.' : advanced ? 'Sessão salva. Exercício dominado!' : 'Sessão salva no histórico.');
}

let timerStart = 0;
let timerElapsed = 0;
let timerLoop;
let durationEdited = false;
let audio;
let metroLoop;
let metroOutput;
let metroRun = 0;
let nextTick;
let beat = 0;

function updateTimer() {
  const display = dialog.querySelector('#timer-display');
  if (!display) return;
  const elapsed = timerElapsed + (timerStart ? performance.now() - timerStart : 0);
  const seconds = Math.floor(elapsed / 1000);
  display.textContent = [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2,'0')).join(':');
  if (seconds > 0 && !durationEdited) dialog.querySelector('[name="duration"]').value = Math.min(720,Math.ceil(seconds / 60));
}

function toggleTimer(button) {
  if (timerStart) {
    timerElapsed += performance.now() - timerStart;
    timerStart = 0;
    clearInterval(timerLoop);
    button.innerHTML = icon('clock') + ' Retomar cronômetro';
  } else {
    timerStart = performance.now();
    timerLoop = setInterval(updateTimer,200);
    button.innerHTML = icon('clock') + ' Pausar cronômetro';
  }
  updateTimer();
}

function stopMetronome() {
  metroRun++;
  clearInterval(metroLoop);
  metroLoop = undefined;
  metroOutput?.disconnect();
  metroOutput = undefined;
  if (audio?.state === 'running') audio.suspend().catch(() => {});
}

async function toggleMetronome(button) {
  if (metroLoop) {
    stopMetronome();
    button.innerHTML = icon('metronome') + ' Ligar metrônomo';
    return;
  }
  const field = dialog.querySelector('[name="bpm"]');
  if (!field.reportValidity()) return;
  const run = ++metroRun;
  try {
    audio ??= new AudioContext();
    await audio.resume();
    if (run !== metroRun || !button.isConnected || !dialog.open) return;
    metroOutput = audio.createGain();
    metroOutput.connect(audio.destination);
    beat = 0;
    nextTick = audio.currentTime + .045;
    const schedule = () => {
      const bpm = field.valueAsNumber;
      if (!Number.isFinite(bpm) || bpm < 30 || bpm > 300) return;
      if (nextTick < audio.currentTime) nextTick = audio.currentTime + .02;
      while (nextTick < audio.currentTime + .12) {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.frequency.value = beat % 4 === 0 ? 1160 : 820;
        gain.gain.setValueAtTime(.13,nextTick);
        gain.gain.exponentialRampToValueAtTime(.001,nextTick + .045);
        oscillator.connect(gain).connect(metroOutput);
        oscillator.start(nextTick);
        oscillator.stop(nextTick + .05);
        nextTick += 60 / bpm;
        beat++;
      }
    };
    schedule();
    metroLoop = setInterval(schedule,25);
    button.innerHTML = icon('metronome') + ' Parar metrônomo';
  } catch {
    setFormError('O navegador não conseguiu tocar o metrônomo.');
  }
}

function stopSessionTools() {
  clearInterval(timerLoop);
  timerStart = 0;
  timerElapsed = 0;
  durationEdited = false;
  stopMetronome();
}
function closeDialog() {
  if (dialog.open) dialog.close();
}
function compareAttempt(id) {
  const attempt = state.attempts.find(entry => entry.id === id);
  if (!attempt) return;
  const others = sortAttempts(state.attempts.filter(entry => entry.target === attempt.target && entry.id !== id));
  if (!others.length) {
    if (dialog.open) {
      if (!dialog.querySelector('.compare-feedback')) dialog.querySelector('.dialog-actions').insertAdjacentHTML('beforebegin',
        '<p class="form-error compare-feedback" role="status">Registre mais uma tentativa do mesmo item para comparar.</p>');
    } else notify('Registre mais uma tentativa do mesmo item para comparar.');
    return;
  }
  const ordered = sortAttempts([attempt, others[0]]);
  comparison = {target:attempt.target,first:ordered[1].id,second:ordered[0].id};
  closeDialog();
  go('comparar');
}

document.addEventListener('click',event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action,id,target,song} = button.dataset;
  switch (action) {
    case 'tutorial': openTutorial(); break;
    case 'new-session': sessionModal(target); break;
    case 'exercise': exerciseModal(id); break;
    case 'song': songModal(id); break;
    case 'part': partModal(song,id); break;
    case 'attempt': attemptModal(id); break;
    case 'edit-attempt': sessionModal(undefined,id); break;
    case 'compare-attempt': compareAttempt(id); break;
    case 'close': closeDialog(); break;
    case 'timer': toggleTimer(button); break;
    case 'metro': void toggleMetronome(button); break;
    case 'phase':
    case 'history-filter':
      if (action === 'phase') phaseFilter = id;
      else historyFilter = id;
      render();
      main.querySelector(`[data-action="${action}"][data-id="${id}"]`)?.focus();
      break;
  }
});

document.addEventListener('change',event => {
  const field = event.target;
  if (field.matches('input[data-clean]')) {
    const key = 'song:' + field.dataset.clean;
    if (commit(next => { getPart(next.songs,key).clean = field.checked; })) {
      render();
      main.querySelector(`[data-clean="${field.dataset.clean}"]`)?.focus({preventScroll:true});
      notify(field.checked ? 'Trecho marcado como praticável sem ruídos excessivos.' : 'Marcação de trecho removida.');
    } else field.checked = !field.checked;
  } else if (field.matches('#compare-target,#compare-first,#compare-second')) {
    if (field.id === 'compare-target') comparison = {target:field.value,first:'',second:''};
    if (field.id === 'compare-first') {
      if (field.value === comparison.second) comparison.second = comparison.first;
      comparison.first = field.value;
    }
    if (field.id === 'compare-second') {
      if (field.value === comparison.first) comparison.first = comparison.second;
      comparison.second = field.value;
    }
    render();
    document.getElementById(field.id)?.focus();
  } else if (field.matches('form[data-form="session"] [name="target"]')) {
    refreshSessionTarget(field.form,true);
  }
});

dialog.addEventListener('input',event => {
  if (event.target.name === 'duration') durationEdited = true;
});
dialog.addEventListener('submit',event => {
  event.preventDefault();
  storeForm(event.target);
});
dialog.addEventListener('close',() => {
  stopSessionTools();
  if (returnFocus?.isConnected) returnFocus.focus({preventScroll:true});
});
window.addEventListener('hashchange',() => {
  if (location.hash === '#main') {
    main.focus();
    return;
  }
  closeDialog();
  render({focus:true});
});
window.addEventListener('storage',event => {
  if (event.key !== storageKey || !event.newValue) return;
  try {
    state = JSON.parse(event.newValue);
    render();
  } catch {
    notify('O navegador não conseguiu ler as alterações da outra aba.');
  }
});

document.querySelector('#brand-icon').innerHTML = icon('bolt');
document.querySelector('#studio-icon').innerHTML = icon('headphone');
document.querySelector('#location-icon').innerHTML = icon('home');
document.querySelector('.topbar-action').innerHTML = icon('plus') + ' Nova sessão';
render();
if (loadError) notify('O navegador não conseguiu carregar os registros salvos.');
