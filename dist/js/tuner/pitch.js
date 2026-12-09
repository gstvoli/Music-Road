const noteNames = ['Dó', 'Dó♯/Ré♭', 'Ré', 'Ré♯/Mi♭', 'Mi', 'Fá', 'Fá♯/Sol♭', 'Sol', 'Sol♯/Lá♭', 'Lá', 'Lá♯/Si♭', 'Si'];
const noteCodes = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'];
const minimumHz = 55;
const maximumHz = 1500;

export const standardStrings = [
  {string:6, midi:40, label:'Mi grave'},
  {string:5, midi:45, label:'Lá'},
  {string:4, midi:50, label:'Ré'},
  {string:3, midi:55, label:'Sol'},
  {string:2, midi:59, label:'Si'},
  {string:1, midi:64, label:'Mi agudo'}
];

export function noteForMidi(midi) {
  const pitch = ((midi % 12) + 12) % 12;
  const octave = Math.floor(midi / 12) - 1;
  const code = noteCodes[pitch].split('/').map(name => name + octave).join('/');
  return {name:noteNames[pitch], code, frequency:440 * 2 ** ((midi - 69) / 12)};
}

export function describePitch(frequency, targetMidi) {
  const nearestMidi = Math.round(69 + 12 * Math.log2(frequency / 440));
  const detected = noteForMidi(nearestMidi);
  const target = targetMidi == null ? detected : noteForMidi(targetMidi);
  return {detected, target, cents:1200 * Math.log2(frequency / target.frequency)};
}

export function createPitchDetector(sampleRate, frameSize) {
  const stride = Math.max(1, Math.floor(sampleRate / 20000));
  const analysisRate = sampleRate / stride;
  const samples = new Float32Array(Math.floor(frameSize / stride));
  const firstLag = Math.max(2, Math.floor(analysisRate / maximumHz));
  const lastLag = Math.min(Math.ceil(analysisRate / minimumHz), Math.floor(samples.length / 2) - 2);
  const differences = new Float32Array(lastLag + 2);
  const normalized = new Float32Array(lastLag + 2);
  const compareLength = samples.length - lastLag - 1;

  return function detectPitch(buffer) {
    let sum = 0;
    let power = 0;
    for (let i = 0; i < samples.length; i++) {
      let filtered = 0;
      for (let j = 0; j < stride; j++) filtered += buffer[i * stride + j];
      const sample = filtered / stride;
      samples[i] = sample;
      sum += sample;
      power += sample * sample;
    }

    const mean = sum / samples.length;
    const rms = Math.sqrt(Math.max(0, power / samples.length - mean * mean));
    if (rms < .004) return null;

    // YIN: cumulative-mean normalized difference, using the same window for each lag.
    let cumulative = 0;
    normalized[0] = 1;
    for (let lag = 1; lag <= lastLag + 1; lag++) {
      let difference = 0;
      for (let i = 0; i < compareLength; i++) {
        const delta = samples[i] - samples[i + lag];
        difference += delta * delta;
      }
      differences[lag] = difference;
      cumulative += difference;
      normalized[lag] = cumulative ? difference * lag / cumulative : 1;
    }

    for (let lag = firstLag; lag <= lastLag; lag++) {
      if (normalized[lag] >= .17) continue;
      while (lag < lastLag && normalized[lag + 1] < normalized[lag]) lag++;
      const left = differences[lag - 1];
      const center = differences[lag];
      const right = differences[lag + 1];
      const span = left + right - 2 * center;
      const offset = span > 0 ? Math.max(-1, Math.min(1, .5 * (left - right) / span)) : 0;
      const frequency = analysisRate / (lag + offset);
      return frequency >= minimumHz && frequency <= maximumHz ? frequency : null;
    }
    return null;
  };
}
