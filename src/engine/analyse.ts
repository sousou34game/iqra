// Analyse d'un mot du Coran (texte KFGQPC Hafs, champ text_qpc_hafs de Quran.com).
// Découpe en « grappes » (lettre + signes) et en déduit les compétences nécessaires pour le lire.
// TypeScript « effaçable » uniquement : ce fichier est aussi exécuté directement par Node (scripts/).

export type Grappe = { base: string; signes: string[]; texte: string };

// Codes KFGQPC (vérifiés sur le corpus complet, voir ANALYSE.md)
export const S = {
  FATHA: 'َ', KASRA: 'ِ', DAMMA: 'ُ',
  SUKUN: 'ۡ', // tête de kha : soukoun du mushaf de Médine
  SHADDA: 'ّ',
  FATHATAN: 'ً', DAMMATAN: 'ٌ', KASRATAN: 'ٍ', // tanwin « empilé » (izhar)
  FATHATAN_D: 'ٗ', DAMMATAN_D: 'ٞ', KASRATAN_D: 'ٖ', // tanwin « décalé » (idgham / ikhfa)
  MIM_HAUT: 'ۢ', MIM_BAS: 'ۭ', // iqlab
  MUET: 'ْ', // petit rond : lettre jamais prononcée
  MUET_WASL: '۠', // rectangle : muet en continuant, prononcé à l'arrêt
  ALIF_SUSCRIT: 'ٰ',
  PETIT_WAW: 'ۥ', PETIT_YA: 'ۦ', PETIT_YA_HAUT: 'ۧ', PETIT_NUN: 'ۨ',
  MADDA: 'ٓ', MADDA_PETITE: 'ۤ',
  HAMZA_HAUT: 'ٔ', HAMZA_BAS: 'ٕ',
  TATWEEL: 'ـ',
} as const;

export const SIGNES_PAUSE = new Set(['ۖ', 'ۗ', 'ۘ', 'ۙ', 'ۚ', 'ۛ']);
const HORS_MOT = new Set([...SIGNES_PAUSE, '۞', '۩', ' ', '‏']);
const RARES = new Set(['ۜ', '۪', '۫', '۬', 'ۣ']);
const VOYELLES = new Set<string>([S.FATHA, S.KASRA, S.DAMMA]);
const TANWIN_FATH = new Set<string>([S.FATHATAN, S.FATHATAN_D]);
const TANWINS = new Set<string>([S.FATHATAN, S.DAMMATAN, S.KASRATAN, S.FATHATAN_D, S.DAMMATAN_D, S.KASRATAN_D]);

/** Lettres de base (y compris formes de hamza, ta marbouta, alif maqsoura, alif wasla). */
export const LETTRES = 'اأإآٱءؤئبتثجحخدذرزسشصضطظعغفقكلمنهويةىى';

export function estLettre(c: string): boolean {
  return LETTRES.includes(c) || c === S.TATWEEL;
}

/** Retire ce qui n'appartient pas au mot lui-même (signes de pause, ۞, ۩, espaces). */
export function motNu(t: string): string {
  return [...t].filter(c => !HORS_MOT.has(c)).join('');
}

export function grappes(mot: string): Grappe[] {
  const out: Grappe[] = [];
  for (const c of motNu(mot)) {
    if (estLettre(c) || out.length === 0) out.push({ base: c, signes: [], texte: c });
    else { const g = out[out.length - 1]; g.signes.push(c); g.texte += c; }
  }
  return out;
}

const LETTRE_SIMPLE: Record<string, string[]> = {
  'أ': ['l:ا', 'l:ء'], 'إ': ['l:ا', 'l:ء'], 'آ': ['l:ا', 'v:madda'], 'ٱ': ['v:wasla'],
  'ء': ['l:ء'], 'ؤ': ['l:و', 'l:ء'], 'ئ': ['l:ء'], 'ة': ['l:ة'],
};

/** Compétences nécessaires pour lire ce mot. */
export function competences(mot: string, muqattaat = false): string[] {
  if (muqattaat) return ['x:muqattaat'];
  const gs = grappes(mot);
  const k = new Set<string>();
  gs.forEach((g, i) => {
    const prev = gs[i - 1];
    const sig = new Set(g.signes);
    // la lettre elle‑même
    if (g.base === S.TATWEEL) { /* simple support */ }
    else if (LETTRE_SIMPLE[g.base]) LETTRE_SIMPLE[g.base].forEach(x => k.add(x));
    else k.add('l:' + g.base);

    if (sig.has(S.MUET) || sig.has(S.MUET_WASL)) { k.add('v:muet'); return; }

    for (const s of g.signes) {
      if (s === S.FATHA) k.add('v:fatha');
      else if (s === S.KASRA) k.add('v:kasra');
      else if (s === S.DAMMA) k.add('v:damma');
      else if (s === S.SUKUN) k.add('v:sukun');
      else if (s === S.SHADDA) k.add('v:shadda');
      else if (s === S.FATHATAN || s === S.DAMMATAN || s === S.KASRATAN) k.add('v:tanwin');
      else if (s === S.FATHATAN_D || s === S.DAMMATAN_D || s === S.KASRATAN_D) { k.add('v:tanwin'); k.add('v:tanwin-decale'); }
      else if (s === S.MIM_HAUT || s === S.MIM_BAS) k.add('v:iqlab');
      else if (s === S.ALIF_SUSCRIT) k.add('v:alif-suscrit');
      else if (s === S.PETIT_WAW || s === S.PETIT_YA || s === S.PETIT_YA_HAUT || s === S.PETIT_NUN) k.add('v:petits');
      else if (s === S.MADDA || s === S.MADDA_PETITE) k.add('v:madda');
      else if (s === S.HAMZA_HAUT || s === S.HAMZA_BAS) k.add('l:ء');
      else if (RARES.has(s)) k.add('v:rare');
    }

    // lettre sans aucun signe : voyelle longue, alif du tanwin, ou lettre assimilée
    const sansVoyelle = ![...sig].some(s => VOYELLES.has(s) || s === S.SUKUN || s === S.SHADDA ||
      s === S.FATHATAN || s === S.DAMMATAN || s === S.KASRATAN || TANWIN_FATH.has(s) ||
      s === S.DAMMATAN_D || s === S.KASRATAN_D || s === S.MIM_HAUT || s === S.MIM_BAS);
    if (!sansVoyelle || g.base === S.TATWEEL || g.base === 'ٱ' || g.base === 'آ') return;
    const pv = prev ? new Set(prev.signes) : new Set<string>();
    const prevTanwinFath = [...pv].some(s => TANWIN_FATH.has(s));
    const madd =
      ((g.base === 'ا' || g.base === 'ى' || g.base === 'ى') && pv.has(S.FATHA)) ||
      (g.base === 'و' && pv.has(S.DAMMA)) ||
      ((g.base === 'ي' || g.base === 'ى') && pv.has(S.KASRA));
    if (madd) k.add('v:madd');
    else if (prevTanwinFath && (g.base === 'ا' || g.base === 'ى')) k.add('v:tanwin');
    else if (g.base === 'ل' && prev?.base === 'ٱ') k.add('v:lam-solaire');
    else if (i === 0 && gs.length > 1 && g.base === 'ا') { /* alif initial de lettres isolées */ }
    else if (g.signes.length === 0) k.add('v:sans-signe');
  });
  return [...k];
}

/** Difficulté « brute » d'un mot : longueur + signes lourds. */
export function difficulte(mot: string, comp: string[]): number {
  const gs = grappes(mot);
  const lourds = ['v:shadda', 'v:sukun', 'v:tanwin-decale', 'v:iqlab', 'v:muet', 'v:sans-signe', 'v:petits', 'v:madda', 'v:rare'];
  return gs.length + comp.filter(c => lourds.includes(c)).length * 0.7;
}

/** Positions des lettres isolées des sourates (al‑houroûf al‑mouqatta‘a) : premier mot du verset 1. */
export const SOURATES_MUQATTAAT = [2, 3, 7, 10, 11, 12, 13, 14, 15, 19, 20, 26, 27, 28, 29, 30, 31, 32, 36, 38,
  40, 41, 42, 43, 44, 45, 46, 50, 68];
export function estMuqattaat(loc: string): boolean {
  const [s, v, w] = loc.split(':').map(Number);
  if (s === 42 && v === 2 && w === 1) return true;
  return v === 1 && w === 1 && SOURATES_MUQATTAAT.includes(s);
}

/** Découpe en syllabes : pour chaque grappe, l'index de sa syllabe.
 *  Une syllabe commence à une lettre portant une voyelle (ou tanwin) ; les lettres sans voyelle
 *  (soukoun, voyelle longue, lettre muette ou fondue) se rattachent à la syllabe précédente. */
export function decoupe(mot: string): number[] {
  const gs = grappes(mot);
  const out: number[] = [];
  let n = -1;
  let ouverte = false; // la syllabe en cours a déjà sa voyelle
  gs.forEach((g, i) => {
    const aVoy = (x?: Grappe) => !!x && x.base !== S.TATWEEL && x.signes.some(s => VOYELLES.has(s) || TANWINS.has(s));
    // ٱ initial suivi d'une lettre sans voyelle (ٱلۡ, ٱل‑solaire) porte la voyelle d'attaque « a/i »
    const voyellee = aVoy(g) || (i === 0 && g.base === 'ٱ' && !aVoy(gs[1]));
    // une lettre sans voyelle en tête (ٱ) se rattache à la première vraie syllabe
    if (i === 0 || (voyellee && ouverte)) { n++; ouverte = false; }
    if (voyellee) ouverte = true;
    out.push(n);
  });
  return out;
}
