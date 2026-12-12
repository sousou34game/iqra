// Liste des clips (noms de lettres + syllabes) pour la génération OmniVoice.
// Usage : node scripts/jobs-voix.ts > jobs.json
import { TOUTES, LETTRES, syllabes } from '../src/data/lettres.ts';
const tts = (t: string) => t.replace(/\u06E1/g, '\u0652');
const DUREE: Record<string, number> = { fatha: .55, kasra: .55, damma: .55, sukun: .75, long: 1.0, tanwin: .8 };
const jobs: { id: string; texte: string; duree: number }[] = [];
for (const l of TOUTES) {
  const n = [...l.ar].filter(c => c >= '\u0621' && c <= '\u064A').length;
  jobs.push({ id: `${l.c.codePointAt(0)!.toString(16)}-nom`, texte: tts(l.ar), duree: +(0.45 + 0.2 * n).toFixed(2) });
}
for (const l of LETTRES) for (const type of Object.keys(DUREE))
  for (const s of syllabes(l.c, type)) jobs.push({ id: s.audio, texte: tts(s.t), duree: DUREE[type] });
console.log(JSON.stringify(jobs));
