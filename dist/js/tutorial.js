const steps = [
  ['.hero [data-action="exercise"]','Conheça o exercício','Em “Ver instruções”, confira a meta e os movimentos do exercício recomendado para sua próxima prática.'],
  ['.hero [data-action="new-session"]','Comece a praticar','“Iniciar exercício” abre uma sessão com esse exercício já selecionado. Use o metrônomo para tocar no pulso.'],
  ['#nav [href="#trilha"]','Escolha o que treinar','Na Trilha de prática, escolha uma etapa e veja as instruções de cada exercício.'],
  ['#nav [href="#teoria"]','Estude teoria musical','Aqui ficam as aulas de acordes, mãos e dedos, ritmo e outros temas, com exemplos para tocar.'],
  ['#nav [href="#afinador"]','Afine o instrumento','No Afinador, toque uma corda por vez e acompanhe a afinação pelo microfone.'],
  ['#nav [href="#repertorio"]','Monte seu repertório','Cadastre uma música e divida-a em trechos para praticar as partes que pedem mais atenção.'],
  ['.topbar-action','Registre uma sessão','Em “Nova sessão”, escolha um exercício ou trecho e registre quanto tempo tocou, o andamento e como foi a tentativa.'],
  ['#nav [href="#historico"]','Relembre sua prática','No Histórico, consulte as sessões registradas e as observações de cada tentativa.'],
  ['#nav [href="#comparar"]','Compare tentativas','Escolha dois registros do mesmo exercício ou trecho para comparar andamento, dificuldade e ruído.'],
  ['#nav [href="#progresso"]','Acompanhe seu progresso','Veja os exercícios dominados e o avanço nas músicas. Para rever este guia, use “Ver tutorial” no Painel.']
];

const preference = 'music-road-tutorial-v1';
const dialog = document.querySelector('#tutorial');
const card = dialog.querySelector('.tutorial-card');
const spotlight = dialog.querySelector('.tutorial-spotlight');
const next = dialog.querySelector('#tutorial-next');
const nav = document.querySelector('#nav');
let step = 0;
let firstPanelVisit = true;
let savedPosition;

function target() {
  return document.querySelector(steps[step][0]);
}

function position() {
  if (!dialog.open) return;
  const rect = target().getBoundingClientRect();
  const width = dialog.clientWidth;
  const height = dialog.clientHeight;
  const margin = 12;
  const gap = 14;
  Object.assign(spotlight.style, {
    left:`${rect.left - 3}px`, top:`${rect.top - 3}px`,
    width:`${rect.width + 6}px`, height:`${rect.height + 6}px`
  });

  const cardWidth = card.offsetWidth;
  let left = rect.right + gap;
  let top;
  if (left + cardWidth <= width - margin) {
    card.style.maxHeight = `${height - 2 * margin}px`;
    top = Math.max(margin, Math.min(height - card.offsetHeight - margin, rect.top + (rect.height - card.offsetHeight) / 2));
  } else {
    left = Math.max(margin, Math.min(width - cardWidth - margin, rect.left));
    const below = height - rect.bottom - gap - margin;
    const above = rect.top - gap - margin;
    const placeBelow = below >= above;
    card.style.maxHeight = `${Math.max(0, above, below)}px`;
    top = placeBelow ? rect.bottom + gap : rect.top - gap - card.offsetHeight;
  }
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
}

function revealTarget() {
  if (!dialog.open) return;
  target().scrollIntoView({block:'nearest',inline:'center',behavior:'instant'});
  position();
}

function showStep() {
  const [,title,text] = steps[step];
  dialog.querySelector('#tutorial-step').textContent = `Passo ${step + 1}/${steps.length}`;
  dialog.querySelector('#tutorial-title').textContent = title;
  dialog.querySelector('#tutorial-text').textContent = text;
  next.textContent = step === steps.length - 1 ? 'Concluir' : 'Avançar';
  if (!dialog.open) dialog.showModal();
  card.scrollTop = 0;
  revealTarget();
}

export function openTutorial() {
  if (dialog.open) return;
  savedPosition = {x:window.scrollX, y:window.scrollY, navX:nav.scrollLeft, navY:nav.scrollTop};
  step = 0;
  showStep();
}

function finish() {
  try {
    localStorage.setItem(preference,'visto');
  } catch {
    // O tutorial continua disponível mesmo sem armazenamento.
  }
  dialog.close();
  nav.scrollTo(savedPosition.navX, savedPosition.navY);
  window.scrollTo(savedPosition.x, savedPosition.y);
  document.querySelector('[data-action="tutorial"]').focus({preventScroll:true});
}

export function syncTutorial(page) {
  if (page !== 'painel') {
    if (dialog.open) dialog.close();
    return;
  }
  if (dialog.open) return revealTarget(); // O painel pode ter sido atualizado por outra aba.
  if (!firstPanelVisit) return;
  firstPanelVisit = false;
  try {
    if (localStorage.getItem(preference) === 'visto') return;
  } catch {
    return; // Com a leitura bloqueada, oferecer apenas a abertura manual.
  }
  openTutorial();
}

next.addEventListener('click',() => {
  if (step === steps.length - 1) return finish();
  step++;
  showStep();
});
dialog.querySelector('#tutorial-skip').addEventListener('click',finish);
dialog.addEventListener('cancel',event => {
  event.preventDefault();
  finish();
});
window.addEventListener('scroll',position,true);
window.addEventListener('resize',revealTarget);
