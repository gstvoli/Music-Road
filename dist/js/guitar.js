export function guitarNoteUrl(string, fret = 0) {
  return new URL(`../assets/violao/corda-${string}-casa-${fret}.mp3`, import.meta.url).href;
}
