import { icon } from '../icons.js';
import { createPitchDetector, describePitch, noteForMidi, standardStrings } from './pitch.js';

const hzFormat = new Intl.NumberFormat('pt-BR', {minimumFractionDigits:2, maximumFractionDigits:2});
const centsFormat = new Intl.NumberFormat('pt-BR', {maximumFractionDigits:1, signDisplay:'exceptZero'});
const tuneTolerance = 4;
const qualityMessages = {
  low:'Abaixo da nota',
  tuned:'Afinado',
  high:'Acima da nota'
};

export function tunerView() {
  return `
    <header class="page-header">
      <div><h1>Afinador</h1><p class="description">Afine guitarra ou violão pelo microfone do navegador.</p></div>
    </header>
    <div class="tuner-layout">
      <section class="card tuner-card" aria-label="Afinador">
        <div class="tuner-settings">
          <label class="field" for="tuner-target">Modo de afinação
            <select id="tuner-target">
              <option value="auto">Cromático · nota mais próxima</option>
              ${standardStrings.map(({string, midi, label}) => `<option value="${midi}">${string}ª corda · ${label} (${noteForMidi(midi).code})</option>`).join('')}
            </select>
          </label>
          <div class="tuner-reference" id="tuner-reference">Referência Lá4 = 440 Hz</div>
        </div>

        <div class="tuner-reading" data-tuner-reading>
          <p class="tuner-caption">Nota detectada</p>
          <div class="tuner-note" data-tuner-note>—</div>
          <p class="tuner-frequency" data-tuner-frequency>— Hz</p>
          <div class="tuner-scale" data-tuner-scale role="meter" aria-label="Desvio em cents" aria-valuemin="-50" aria-valuemax="50" aria-valuenow="0" aria-valuetext="Aguardando nota">
            <div class="tuner-track" aria-hidden="true"><span class="tuner-pointer"></span></div>
            <div class="tuner-ticks" aria-hidden="true"><span>−50</span><span>−25</span><span>0</span><span>+25</span><span>+50</span></div>
          </div>
          <p class="tuner-result" data-tuner-result>Aguardando nota</p>
        </div>

        <div class="tuner-actions">
          <button class="button button-primary" type="button" data-tuner-start>${icon('wave')} Iniciar microfone</button>
          <button class="button button-secondary" type="button" data-tuner-stop disabled>Parar microfone</button>
          <button class="button button-ghost" type="button" data-tuner-play disabled>${icon('headphone')} Ouvir referência</button>
        </div>
        <p class="tuner-status" role="status" data-tuner-status>O navegador pedirá acesso ao microfone ao iniciar.</p>
        <a class="button button-secondary" href="#afinador" target="_blank" rel="noopener" data-tuner-open hidden>Abrir afinador em nova aba</a>
      </section>

      <aside class="card tuner-guide">
        <div class="tile-icon mint">${icon('target')}</div>
        <h2>Como usar</h2>
        <ol>
          <li>Inicie o microfone e permita o acesso no navegador.</li>
          <li>Toque uma corda solta por vez. Com guitarra elétrica, use som limpo.</li>
          <li>Ajuste a tarraxa até o indicador ficar perto de zero e mostrar <strong>Afinado</strong>.</li>
        </ol>
        <p>Escolha uma corda para fixar sua nota de referência. Com o microfone parado, você também pode ouvi-la pelo botão <strong>Ouvir referência</strong>.</p>
        <p>O áudio é analisado neste navegador, sem gravação ou envio.</p>
      </aside>
    </div>`;
}

function microphoneError(error) {
  switch (error.name) {
    case 'NotAllowedError':
    case 'PermissionDeniedError':
    case 'SecurityError':
      return 'O microfone foi bloqueado. Confira a permissão do site no navegador.';
    case 'NotFoundError':
    case 'DevicesNotFoundError':
      return 'Nenhum microfone foi encontrado. Conecte um microfone ou uma interface de áudio.';
    case 'NotReadableError':
    case 'TrackStartError':
      return 'O microfone está indisponível. Confira o dispositivo e tente fechar outros aplicativos de áudio.';
    default:
      return 'Não foi possível iniciar o áudio. Confira o microfone e tente novamente.';
  }
}

const releaseTracks = stream => stream?.getTracks().forEach(track => track.stop());

function closeContext(context) {
  if (context.state !== 'closed') void context.close().catch(() => {});
}

let disposeTuner;

export function stopTuner() {
  const dispose = disposeTuner;
  disposeTuner = undefined;
  dispose?.();
}

export function bindTuner(root) {
  const view = root.querySelector('.tuner-card');
  const select = view.querySelector('#tuner-target');
  const referenceLabel = view.querySelector('#tuner-reference');
  const startButton = view.querySelector('[data-tuner-start]');
  const stopButton = view.querySelector('[data-tuner-stop]');
  const referenceButton = view.querySelector('[data-tuner-play]');
  const openLink = view.querySelector('[data-tuner-open]');
  const status = view.querySelector('[data-tuner-status]');
  const reading = view.querySelector('[data-tuner-reading]');
  const note = view.querySelector('[data-tuner-note]');
  const measured = view.querySelector('[data-tuner-frequency]');
  const scale = view.querySelector('[data-tuner-scale]');
  const result = view.querySelector('[data-tuner-result]');
  const Audio = window.AudioContext ?? window.webkitAudioContext;
  const embedded = window.self !== window.top;
  const targetMidi = () => select.value === 'auto' ? null : Number(select.value);
  let capture;
  let reference;
  let lastFrequency = null;
  let disposed = false;

  function showReading(frequency) {
    lastFrequency = frequency;
    const pitch = frequency == null ? null : describePitch(frequency, targetMidi());
    const target = targetMidi() == null ? pitch?.target : noteForMidi(targetMidi());
    referenceLabel.textContent = target
      ? `Alvo ${target.name} (${target.code}) · ${hzFormat.format(target.frequency)} Hz`
      : 'Referência Lá4 = 440 Hz';
    note.textContent = pitch ? `${pitch.detected.name} (${pitch.detected.code})` : '—';
    measured.textContent = pitch ? `${hzFormat.format(frequency)} Hz` : '— Hz';

    const cents = pitch?.cents ?? 0;
    const quality = pitch && (Math.abs(cents) <= tuneTolerance ? 'tuned' : cents < 0 ? 'low' : 'high');
    const display = quality ? `${qualityMessages[quality]} · ${centsFormat.format(cents)} cents` : 'Aguardando nota';
    const limited = Math.min(50, Math.max(-50, cents));
    reading.dataset.quality = quality || 'waiting';
    scale.style.setProperty('--tuner-position', `${limited + 50}%`);
    scale.setAttribute('aria-valuenow', String(Math.round(limited)));
    scale.setAttribute('aria-valuetext', display);
    result.textContent = display;
  }

  function setControls() {
    startButton.disabled = Boolean(capture);
    stopButton.disabled = !capture;
    stopButton.textContent = capture && !capture.stream ? 'Cancelar microfone' : 'Parar microfone';
    referenceButton.disabled = Boolean(capture || reference || targetMidi() == null);
  }

  function clearCapture() {
    const previous = capture;
    capture = undefined;
    if (previous) {
      if (previous.frame) cancelAnimationFrame(previous.frame);
      releaseTracks(previous.stream);
      closeContext(previous.context);
    }
  }

  function clearReference() {
    const previous = reference;
    reference = undefined;
    if (previous) closeContext(previous);
  }

  function stopCapture(message) {
    clearCapture();
    showReading(null);
    setControls();
    status.textContent = message;
  }

  function followSignal(session, analyser) {
    const samples = new Float32Array(analyser.fftSize);
    const detectPitch = createPitchDetector(session.context.sampleRate, samples.length);
    const history = [];
    let lastCheck = -Infinity;
    let lastGood = -Infinity;

    function tick(now) {
      if (capture !== session) return;
      if (now - lastCheck >= 75) {
        lastCheck = now;
        analyser.getFloatTimeDomainData(samples);
        const frequency = detectPitch(samples);
        if (frequency != null) {
          if (history.length && Math.abs(1200 * Math.log2(frequency / history.at(-1))) > 65) history.length = 0;
          history.push(frequency);
          if (history.length > 3) history.shift();
          lastGood = now;
          if (history.length >= 2) {
            const sorted = [...history].sort((a, b) => a - b);
            showReading(sorted[Math.floor(sorted.length / 2)]);
          }
        } else if (now - lastGood > 280) {
          history.length = 0;
          if (lastFrequency != null) showReading(null);
        }
      }
      session.frame = requestAnimationFrame(tick);
    }

    session.frame = requestAnimationFrame(tick);
  }

  async function startCapture() {
    if (capture) return;
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || !Audio) {
      status.textContent = 'O microfone precisa de um navegador compatível e de uma página em HTTPS ou localhost.';
      openLink.hidden = !embedded;
      return;
    }
    const policy = document.permissionsPolicy ?? document.featurePolicy;
    if (policy?.allowsFeature?.('microphone') === false) {
      status.textContent = embedded
        ? 'Esta visualização bloqueia o microfone. Abra o afinador em uma aba própria.'
        : 'O navegador ou a página bloquearam o uso do microfone.';
      openLink.hidden = !embedded;
      return;
    }

    clearReference();
    let session;
    try {
      session = {context:new Audio()};
      capture = session;
      setControls();
      openLink.hidden = true;
      status.textContent = 'Aguardando permissão para usar o microfone…';
      const ready = session.context.resume().then(() => true, () => false);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio:{channelCount:1, echoCancellation:false, noiseSuppression:false, autoGainControl:false}
      });
      if (capture !== session) {
        releaseTracks(stream);
        return;
      }
      session.stream = stream;
      if (!await ready && capture === session) throw new Error('AudioContext não iniciado');
      if (capture !== session) return;

      const context = session.context;
      const analyser = context.createAnalyser();
      analyser.fftSize = Math.min(16384, Math.max(4096, 2 ** Math.ceil(Math.log2(context.sampleRate * .08))));
      context.createMediaStreamSource(stream).connect(analyser);
      for (const track of stream.getAudioTracks()) {
        track.addEventListener('ended', () => {
          if (capture === session) stopCapture('O microfone foi desconectado. Você pode iniciar novamente.');
        }, {once:true});
      }
      setControls();
      status.textContent = 'Microfone ativo. Toque uma corda solta por vez.';
      followSignal(session, analyser);
    } catch (error) {
      if (disposed || capture !== session) return;
      stopCapture(microphoneError(error));
      openLink.hidden = !embedded;
    }
  }

  async function playReference() {
    if (capture || reference || targetMidi() == null) return;
    let context;
    const target = noteForMidi(targetMidi());
    try {
      if (!Audio) throw new Error('Web Audio indisponível');
      context = new Audio();
      reference = context;
      setControls();
      await context.resume();
      if (reference !== context) return;

      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(target.frequency, now);
      gain.gain.setValueAtTime(.001, now);
      gain.gain.exponentialRampToValueAtTime(.16, now + .03);
      gain.gain.exponentialRampToValueAtTime(.001, now + 1.8);
      oscillator.connect(gain).connect(context.destination);
      oscillator.onended = () => {
        if (reference !== context) return;
        clearReference();
        setControls();
        status.textContent = `Referência ${target.name} concluída.`;
      };
      oscillator.start(now);
      oscillator.stop(now + 1.8);
      status.textContent = `Tocando ${target.name} (${target.code}) como referência.`;
    } catch {
      if (disposed || reference !== context) return;
      clearReference();
      setControls();
      status.textContent = 'O navegador não conseguiu reproduzir a referência.';
    }
  }

  select.addEventListener('change', () => {
    if (reference) {
      clearReference();
      status.textContent = 'Escolha Ouvir referência para tocar a nova nota.';
    }
    showReading(lastFrequency);
    setControls();
  });
  startButton.addEventListener('click', startCapture);
  stopButton.addEventListener('click', () => stopCapture('Microfone parado.'));
  referenceButton.addEventListener('click', playReference);

  const onPageHide = () => {
    clearReference();
    stopCapture('Microfone parado.');
  };
  window.addEventListener('pagehide', onPageHide);
  disposeTuner = () => {
    disposed = true;
    window.removeEventListener('pagehide', onPageHide);
    clearReference();
    clearCapture();
  };
  showReading(null);
  setControls();
}
