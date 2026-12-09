import { exercises, techniques } from './data.js';

export const exerciseById = Object.fromEntries(exercises.map(exercise => [exercise.id, exercise]));
export const techniqueById = Object.fromEntries(techniques.map(technique => [technique.id, technique]));
export const exerciseKey = id => `exercise:${id}`;
export const songKey = (id, part = 'whole') => `song:${id}:${part}`;
export const exerciseFor = key => key?.startsWith('exercise:') ? exerciseById[key.split(':')[1]] : undefined;
export const control = attempt => attempt.noise <= 1;
export const completedExercise = (exercise, attempts) => attempts.some(attempt =>
  attempt.target === exerciseKey(exercise.id) &&
  (exercise.requiresDrive === false || attempt.tone === 'drive') && attempt.goalMet && control(attempt));

export function recommendedExercise(attempts) {
  const uncompleted = exercises.find(exercise => !completedExercise(exercise, attempts));
  if (uncompleted) return uncompleted;
  return exercises.reduce((oldest, exercise) =>
    lastPracticeDate(exercise, attempts) < lastPracticeDate(oldest, attempts) ? exercise : oldest);
}

function lastPracticeDate(exercise, attempts) {
  return attempts.reduce((latest, attempt) => attempt.target === exerciseKey(exercise.id) && attempt.date > latest ? attempt.date : latest, '');
}

export function targets(songs) {
  return [
    {
      label:'Exercícios',
      items:exercises.map(exercise => ({
        key:exerciseKey(exercise.id), name:exercise.name, bpm:exercise.bpm, goal:exercise.goal, technique:exercise.technique
      }))
    },
    ...songs.map(song => ({
      label:song.name,
      items:[
        {key:songKey(song.id), name:'Música inteira', bpm:song.bpm,
          goal:'Toque a estrutura inteira no mesmo pulso e anote as transições que precisam de prática.', technique:'integracao'},
        ...song.parts.map(part => ({
          key:songKey(song.id, part.id), name:part.name, bpm:part.bpm || song.bpm, goal:part.goal
        }))
      ]
    }))
  ];
}

export function getTarget(songs, key) {
  for (const {label, items} of targets(songs)) {
    const item = items.find(entry => entry.key === key);
    if (item) return {...item, song: key.startsWith('song:') ? label : ''};
  }
}

export function getPart(songs, key) {
  const [kind, songId, partId] = key.split(':');
  if (kind !== 'song' || partId === 'whole') return;
  return songs.find(song => song.id === songId)?.parts.find(part => part.id === partId);
}

export function songStats(song, attempts) {
  return {
    total:song.parts.length,
    clean:song.parts.filter(part => part.clean).length,
    attempts:attempts.filter(attempt => attempt.target.startsWith(`song:${song.id}:`)).length,
    fullAttempts:attempts.filter(attempt => attempt.target === songKey(song.id)).length
  };
}

export function attemptTitle(attempt, songs) {
  const target = getTarget(songs, attempt.target);
  return target?.song ? `${target.song} · ${target.name}` : target?.name ?? attempt.targetName;
}

export function sortAttempts(attempts) {
  return [...attempts].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}
