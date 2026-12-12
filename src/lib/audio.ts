// Lecture audio : un seul élément <audio> réutilisé (indispensable sur iPhone,
// où seul un élément « débloqué » par un toucher peut jouer ensuite tout seul).
import { useSyncExternalStore } from 'react';
import DISPO from '../data/voix-dispo.json';

const BASE = import.meta.env.BASE_URL;

/** Voix des lettres et syllabes : clonée sur un récitateur (OmniVoice) ou synthèse d'origine. */
const TOUTES_VOIX = [
  { id: 'afasy', nom: 'Mishary al‑Afasy' },
  { id: 'minshawi', nom: 'al‑Minshawi' },
  { id: 'abdulbasit', nom: 'Abd al‑Basit' },
  { id: 'maher', nom: 'Maher al‑Mouaiqly' },
  { id: 'dossari', nom: 'Yasser ad‑Dossari' },
  { id: 'suwayd', nom: 'Ayman Souwayd' },
  { id: 'l', nom: 'Synthèse simple' },
] as const;
export type IdVoix = typeof TOUTES_VOIX[number]['id'];
/** Seulement les voix dont les clips sont générés. */
export const VOIX = TOUTES_VOIX.filter(v => (DISPO as string[]).includes(v.id));
const DEFAUT: IdVoix = VOIX[0]?.id ?? 'l';
const CLE_VOIX = 'iqra.voix';
let voix: IdVoix = (() => {
  try { const v = localStorage.getItem(CLE_VOIX); if (VOIX.some(x => x.id === v)) return v as IdVoix; } catch { /* rien */ }
  return DEFAUT;
})();
const abonnes = new Set<() => void>();
export function choisirVoix(v: IdVoix) {
  voix = v;
  try { localStorage.setItem(CLE_VOIX, v); } catch { /* rien */ }
  abonnes.forEach(f => f());
}
export const useVoix = () => useSyncExternalStore(f => { abonnes.add(f); return () => abonnes.delete(f); }, () => voix);
/** Les clips sont référencés sous audio/l/ ; on les lit dans le dossier de la voix choisie. */
const versVoix = (url: string) => url.replace('/audio/l/', `/audio/${voix}/`);

let el: HTMLAudioElement | null = null;
function lecteur() {
  if (!el) { el = new Audio(); el.preload = 'auto'; }
  return el;
}

/** À appeler dans un geste de l'utilisateur (premier toucher). */
export function debloquer() {
  const a = lecteur();
  a.muted = true;
  a.src = versVoix(`${BASE}audio/l/628-fatha.mp3`);
  a.play().then(() => { a.pause(); a.muted = false; }).catch(() => { a.muted = false; });
}

export function jouer(url: string | undefined) {
  if (!url) return;
  const a = lecteur();
  a.pause();
  a.muted = false;
  a.src = versVoix(url);
  a.currentTime = 0;
  a.play().catch(() => {});
}

/** Précharge un fichier pour l'exercice suivant (cache du navigateur / service worker). */
export function precharger(url: string | undefined) {
  if (url) fetch(versVoix(url), { mode: 'no-cors' }).catch(() => {});
}

export const audioLettre = (c: string, k: string) => `${BASE}audio/l/${c.codePointAt(0)!.toString(16)}-${k}.mp3`;
export const audioCle = (cle: string) => `${BASE}audio/l/${cle}.mp3`;

/** Audio d'un mot du Coran (récitation mot par mot de Quran.com). */
export function audioMot(loc: string) {
  const [s, v, w] = loc.split(':').map(n => n.padStart(3, '0'));
  return `https://audio.qurancdn.com/wbw/${s}_${v}_${w}.mp3`;
}
