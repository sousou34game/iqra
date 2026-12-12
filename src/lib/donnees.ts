// Chargement des mots du Coran préparés par scripts/build-data.ts
import { lisible } from '../engine/cursus.ts';

export type Mot = { f: string; n: number; loc: string; tr: string; k: string[]; d: number };
let mots: Mot[] | null = null;
let parForme = new Map<string, Mot>();
let promesse: Promise<Mot[]> | null = null;

export function chargerMots(): Promise<Mot[]> {
  if (mots) return Promise.resolve(mots);
  promesse ??= fetch(`${import.meta.env.BASE_URL}data/mots.json`).then(r => r.json()).then(d => {
    const comp: string[] = d.competences;
    mots = d.mots.map((m: any[]) => ({ f: m[0], n: m[1], loc: m[2], tr: m[3], k: (m[4] as number[]).map(i => comp[i]), d: m[5] }));
    parForme = new Map(mots!.map(m => [cle(m.f), m]));
    return mots!;
  });
  return promesse;
}
export const motsCharges = () => mots ?? [];
/** Clé de recherche : les signes de chaque lettre triés (l'ordre de saisie varie, ex. shadda + kasra). */
function cle(f: string): string {
  const gs: string[][] = [];
  for (const c of f.normalize('NFC')) {
    if (/[ء-يٱـ]/.test(c) || !gs.length) gs.push([c]);
    else gs[gs.length - 1].push(c);
  }
  return gs.map(g => g[0] + g.slice(1).sort().join('')).join('');
}
export const mot = (f: string) => parForme.get(cle(f));

/** Mots lisibles avec ces compétences, contenant au moins une des compétences `avec`, par fréquence. */
export function motsLisibles(acquis: Set<string>, avec: string[] = [], exclure: Set<string> = new Set()): Mot[] {
  return motsCharges().filter(m => !exclure.has(m.f) && lisible(m.k, acquis) && (!avec.length || m.k.some(k => avec.includes(k))));
}

/** Translittération Quran.com adaptée à un lecteur francophone. */
export function trFr(t: string): string {
  let s = t;
  // article isolé « l-… » : en début de lecture on dit « al‑ », ou « a » + lettre doublée devant une lettre solaire
  const art = /^l-(.+)$/.exec(s);
  if (art) {
    const r = art[1];
    const sol = /^(sh|th|dh|[tdrzsṣḍṭẓln])/.exec(r);
    s = sol ? 'a' + sol[1] + '-' + r : 'al-' + r;
  }
  return s
    .replace(/sh/g, 'ch').replace(/j/g, 'dj')
    .replace(/ḥ/g, 'h').replace(/ṣ/g, 's').replace(/ḍ/g, 'd').replace(/ṭ/g, 't').replace(/ẓ/g, 'dh')
    .replace(/[ʿʾ]/g, '’')
    .replace(/ū/g, 'oû').replace(/u/g, 'ou')
    .replace(/ā/g, 'â').replace(/ī/g, 'î')
    .replace(/'/g, '’');
}
