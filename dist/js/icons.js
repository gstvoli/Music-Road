const paths = {
  bolt:'<path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>',
  home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  guitar:'<path d="m11 13 7-7m-1-1 3-3 2 2-3 3m-3 1c-2-1-4-.5-5 1-1 1-2-.4-4 .2-2 .6-2 2-3 3.4-3 3 .5 8 4 8 2 0 3.9-1.3 4.4-3 .6-2 0-3 1.6-4.6 1-1 1.5-2.4 0-4"/><circle cx="10" cy="14" r="1.3"/><path d="m6 15 3 3"/>',
  music:'<path d="M9 18V5l11-2v13M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  history:'<path d="M3 12a9 9 0 1 0 2.4-6.1L3 8m0 0V3m0 5h5m4-1v5l3 2"/>',
  compare:'<path d="M8 3v18M16 3v18M3 7h10m-8-2L3 7l2 2m6 8h10m-2-2 2 2-2 2"/>',
  chart:'<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  play:'<path d="m8 5 12 7-12 7V5Z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  metronome:'<path d="M8 4h8l4 16H4L8 4Zm4 11 5-8m-4 1 2 1"/><circle cx="12" cy="15" r="1"/>',
  wave:'<path d="M2 12h3l2-5 4 10 4-12 3 7h4"/>',
  check:'<path d="m5 12 5 5L19 7"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  hand:'<path d="M7 12V6a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v6a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-2.8l-3-4.5a1.7 1.7 0 0 1 2.7-2l1.3 1.5"/>',
  strings:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14m5-14v14m5-14v14M3 12h18"/>',
  headphone:'<path d="M3 13v-2a9 9 0 0 1 18 0v2m-18 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4Zm13 0a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-4Z"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  edit:'<path d="m13 6 5 5M4 20l5-1L20 8a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15l-1 5Z"/>',
  eq:'<path d="M4 10v4m4-8v12m4-15v18m4-15v12m4-8v4"/>',
  book:'<path d="M12 6a6 6 0 0 0-4-2H3v14h5a6 6 0 0 1 4 2 6 6 0 0 1 4-2h5V4h-5a6 6 0 0 0-4 2Zm0 0v14"/>'
};

export function icon(name) {
  return `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? ''}</svg>`;
}
