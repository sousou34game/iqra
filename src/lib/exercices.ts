// Fabrique les exercices d'une leçon, d'une révision ou du diagnostic.
import { LECONS, type Lecon } from '../engine/cursus.ts';
import { grappes, motNu } from '../engine/analyse.ts';
import { LETTRES, EXTRA, TOUTES, lettre, forme, syllabes, type Syllabe } from '../data/lettres.ts';
import { NOTIONS } from '../data/notions.ts';
import { audioCle, audioLettre, audioMot } from './audio.ts';
import { motsLisibles, motsCharges, mot as motDe, trFr, type Mot } from './donnees.ts';
import { lireEtat, acquis } from './progres.ts';

/** Une réponse : texte, arabe, ou un son à écouter (label = transcription montrée après correction). */
export type Option = { label: string; ar?: boolean; audio?: string };
export type Exemple = { ar: string; tr?: string; audio?: string };
export type Ex = { tag?: string; deja?: boolean } & (
  | { t: 'lettre'; c: string }
  | { t: 'notion'; titre: string; texte: string[]; exemples: Exemple[]; paires?: [string, string][]; encadre?: string }
  | { t: 'qcm'; q: string; ar?: string; grand?: boolean; audio?: string; surligne?: { f: string; i: number };
      options: Option[]; bonne: number; item?: string; audioApres?: string; trApres?: string }
  | { t: 'lecture'; ar: string; tr: string; audio: string; item: string }
);

// ── outils
const hasard = <T,>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
export function melange<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
function qcm(bonne: Option, autres: Option[], reste: Omit<Extract<Ex, { t: 'qcm' }>, 't' | 'options' | 'bonne'>): Ex {
  const uniques = autres.filter((o, i) => o.label !== bonne.label && autres.findIndex(p => p.label === o.label) === i).slice(0, 3);
  const options = melange([bonne, ...uniques]);
  return { t: 'qcm', options, bonne: options.indexOf(bonne), ...reste };
}
const POSITIONS = ['isolee', 'debut', 'milieu', 'fin'] as const;
const NOMS_POS = { isolee: 'seule', debut: 'au début', milieu: 'au milieu', fin: 'à la fin' };

/** Distracteurs pour une lettre : lettres proches d'abord, puis d'autres connues. */
function voisines(c: string, pool: string[]): string[] {
  const l = lettre(c);
  const existe = (p: string) => TOUTES.some(x => x.c === p);
  return [...melange(l.proches.filter(p => p !== 'ء' || c === 'ع')), ...melange(pool.filter(p => p !== c))].filter(p => p !== c && existe(p));
}

// ── exercices sur les lettres
export function qNom(c: string, pool: string[], pos?: typeof POSITIONS[number]): Ex {
  const p = pos ?? hasard([...POSITIONS]);
  const opt = (x: string) => ({ label: lettre(x).nom, audio: audioLettre(x, 'nom') });
  return qcm(opt(c), voisines(c, pool).map(opt), {
    q: p === 'isolee' ? 'Écoute les noms : lequel est cette lettre ?' : `Cette lettre (${NOMS_POS[p]} d’un mot) : écoute et choisis son nom`,
    ar: forme(c, p), grand: true, item: 'L:' + c, audioApres: audioLettre(c, 'nom'),
  });
}
export function qSon(c: string, pool: string[]): Ex {
  const son = (x: string) => audioLettre(x === 'ء' ? 'ا' : x, 'fatha');
  return qcm({ label: c, ar: true }, voisines(c, pool).filter(x => x !== 'ا').map(x => ({ label: x, ar: true })), {
    q: 'Quelle lettre entends-tu ?', audio: son(c), item: 'L:' + c, audioApres: son(c),
  });
}
export function qForme(c: string, pool: string[]): Ex {
  const l = lettre(c);
  const p = hasard(l.lie ? ['debut', 'milieu', 'fin'] as const : ['fin'] as const);
  return qcm({ label: c, ar: true }, voisines(c, pool).map(x => ({ label: x, ar: true })), {
    q: `Cette forme (${NOMS_POS[p]} d’un mot) correspond à quelle lettre ?`, ar: forme(c, p), grand: true, item: 'L:' + c, audioApres: audioLettre(c, 'nom'),
  });
}
/** Repérer une lettre en couleur dans un vrai mot du Coran. */
export function qDansMot(c: string, pool: string[]): Ex | null {
  const cands = motsCharges().slice(0, 1500).filter(m => grappes(m.f).some(g => g.base === c) && grappes(m.f).length >= 3);
  if (!cands.length) return null;
  const m = hasard(cands.slice(0, 60));
  const gs = grappes(m.f);
  const i = gs.findIndex(g => g.base === c);
  return qcm({ label: c, ar: true }, voisines(c, pool).map(x => ({ label: x, ar: true })), {
    q: 'Quelle est la lettre en couleur ?', surligne: { f: m.f, i }, item: 'L:' + c, audioApres: audioMot(m.loc), trApres: trFr(m.tr),
  });
}

// ── syllabes
type Kind = 'fatha' | 'kasra' | 'damma' | 'sukun' | 'aa' | 'ii' | 'uu' | 'an' | 'in' | 'un';
const TYPE_DE: Record<Kind, string> = { fatha: 'fatha', kasra: 'kasra', damma: 'damma', sukun: 'sukun', aa: 'long', ii: 'long', uu: 'long', an: 'tanwin', in: 'tanwin', un: 'tanwin' };
const KINDS_LECON: Record<string, Kind[]> = { fatha: ['fatha'], kasra: ['kasra'], damma: ['damma'], sukun: ['sukun'], long: ['aa', 'ii', 'uu'], tanwin: ['an', 'in', 'un'] };
function syl(c: string, k: Kind): Syllabe | undefined {
  return syllabes(c, TYPE_DE[k]).find(s => s.audio.endsWith('-' + k));
}
/** Types de syllabes déjà vus à la leçon donnée (incluse). */
function kindsConnus(jusqua: string): Kind[] {
  const out: Kind[] = [];
  for (const l of LECONS) { for (const s of l.syllabes ?? []) out.push(...KINDS_LECON[s]); if (l.id === jusqua) break; }
  return out;
}
function distracteursSyllabe(c: string, k: Kind, connus: Kind[]): Syllabe[] {
  const memeLettre = connus.filter(x => x !== k).map(x => syl(c, x)).filter(Boolean) as Syllabe[];
  // les paires court / long sont les plus utiles
  const paire: Partial<Record<Kind, Kind>> = { fatha: 'aa', aa: 'fatha', kasra: 'ii', ii: 'kasra', damma: 'uu', uu: 'damma' };
  const p = paire[k] && connus.includes(paire[k]!) ? [syl(c, paire[k]!)!] : [];
  const autres = voisines(c, LETTRES.map(l => l.c)).filter(x => x !== 'ا').slice(0, 4).map(x => syl(x, k)).filter(Boolean) as Syllabe[];
  return [...p, ...melange(memeLettre), ...autres];
}
export function qSyllabeTr(c: string, k: Kind, connus: Kind[]): Ex | null {
  const s = syl(c, k); if (!s) return null;
  const opt = (x: Syllabe) => ({ label: x.tr, audio: audioCle(x.audio) });
  return qcm(opt(s), distracteursSyllabe(c, k, connus).map(opt), {
    q: 'Écoute les sons : lequel correspond ?', ar: s.t, grand: true, item: `S:${c}:${k}`, audioApres: audioCle(s.audio),
  });
}
export function qSyllabeAudio(c: string, k: Kind, connus: Kind[]): Ex | null {
  const s = syl(c, k); if (!s) return null;
  return qcm({ label: s.t, ar: true }, distracteursSyllabe(c, k, connus).map(d => ({ label: d.t, ar: true })), {
    q: 'Quelle syllabe entends-tu ?', audio: audioCle(s.audio), item: `S:${c}:${k}`, audioApres: audioCle(s.audio), trApres: s.tr,
  });
}

// ── mots
export function exLecture(m: Mot): Ex {
  return { t: 'lecture', ar: m.f, tr: trFr(m.tr), audio: audioMot(m.loc), item: 'W:' + m.f };
}
export function qMotTr(m: Mot, acq: Set<string>): Ex {
  const n = grappes(m.f).length;
  const pool = motsLisibles(acq).filter(x => x.f !== m.f && Math.abs(grappes(x.f).length - n) <= 1 && trFr(x.tr) !== trFr(m.tr));
  // distracteurs qui commencent pareil = plus instructifs
  const proches = pool.filter(x => x.f[0] === m.f[0]).slice(0, 30);
  const d = melange(proches.length >= 3 ? proches : pool.slice(0, 60)).slice(0, 3);
  const opt = (x: Mot) => ({ label: trFr(x.tr), audio: audioMot(x.loc) });
  return qcm(opt(m), d.map(opt), {
    q: 'Écoute les lectures : laquelle est la bonne ?', ar: m.f, item: 'W:' + m.f, audioApres: audioMot(m.loc),
  });
}

/** Mots à introduire pour une leçon du module 2. */
function motsPourLecon(l: Lecon, n: number): Mot[] {
  const e = lireEtat();
  const acq = acquis(e); l.apporte.forEach(k => acq.add(k));
  const vus = new Set(Object.keys(e.cartes).filter(k => k.startsWith('W:')).map(k => k.slice(2)));
  const neufs = motsLisibles(acq, l.apporte, vus).filter(m => grappes(m.f).length >= 2);
  const out = neufs.slice(0, n);
  if (out.length < n) out.push(...motsLisibles(acq, l.apporte).filter(m => !out.includes(m)).slice(0, n - out.length));
  if (out.length < n) {
    // lettres pas encore toutes vues : on garde les signes du parcours, on assouplit les lettres
    const souple = new Set([...acq, ...LETTRES.map(x => 'l:' + x.c), 'l:ء', 'l:ة', 'l:ى']);
    out.push(...motsLisibles(souple, l.apporte, vus).filter(m => !out.includes(m) && grappes(m.f).length >= 2).slice(0, n - out.length));
  }
  return out;
}

// ── leçons
export function exosLecon(l: Lecon): Ex[] {
  const e = lireEtat();
  const acq = acquis(e); l.apporte.forEach(k => acq.add(k));
  const lettresConnues = LETTRES.map(x => x.c).filter(c => acq.has('l:' + c));
  const notion = NOTIONS[l.id];
  const ex: Ex[] = [];

  if (l.lettres) {
    const pool = [...new Set([...l.lettres, ...lettresConnues])];
    l.lettres.forEach(c => ex.push({ t: 'lettre', c }));
    const q: Ex[] = [];
    for (const c of l.lettres) {
      q.push(qNom(c, pool, 'isolee'), qSon(c, pool), qForme(c, pool));
      const d = qDansMot(c, pool); if (d) q.push(d);
    }
    // deux tours : les lettres reviennent mélangées
    ex.push(...melange(q.slice(0, q.length)));
    ex.push(...melange(l.lettres.map(c => qNom(c, pool))));
    return ex;
  }

  if (l.paires) {
    ex.push({ t: 'notion', titre: l.titre, texte: notion.texte, exemples: [], paires: l.paires });
    const q: Ex[] = [];
    for (const [a, b] of l.paires) for (const c of melange([a, b])) {
      const son = (x: string) => audioLettre(x === 'ء' ? 'ا' : x, 'fatha');
      const opts = [{ label: a, ar: true }, { label: b, ar: true }];
      q.push({ t: 'qcm', q: 'Quelle lettre entends-tu ?', audio: son(c), options: opts, bonne: c === a ? 0 : 1, item: 'L:' + c, audioApres: son(c) });
    }
    return [...ex, ...melange(q)];
  }

  if (l.id === '1.8') {
    ex.push({ t: 'notion', titre: l.titre, texte: notion.texte, encadre: notion.encadre, exemples: ['ا', 'د', 'ذ', 'ر', 'ز', 'و'].map(c => ({ ar: c, tr: lettre(c).nom, audio: audioLettre(c, 'nom') })) });
    const pool = LETTRES.map(x => x.c);
    const choix = melange(pool).slice(0, 12);
    choix.forEach(c => ex.push(qForme(c, pool)));
    melange(pool).slice(0, 5).forEach(c => { const d = qDansMot(c, pool); if (d) ex.push(d); });
    return ex;
  }

  if (l.id === '1.9') {
    const muq = motsCharges().filter(m => m.k.includes('x:muqattaat'));
    ex.push({ t: 'notion', titre: l.titre, texte: notion.texte, exemples: muq.slice(0, 4).map(m => ({ ar: m.f, tr: trFr(m.tr), audio: audioMot(m.loc) })) });
    muq.forEach(m => ex.push(exLecture(m)));
    return ex;
  }

  // module 2
  const mots = motsPourLecon(l, 8);
  const exemples: Exemple[] = (notion?.exemples ?? []).map(x => {
    const m = motDe(x.ar);
    return { ...x, audio: x.audio ? audioCle(x.audio) : m ? audioMot(m.loc) : undefined };
  });
  for (const m of mots) {
    if (exemples.length >= 4) break;
    // exemples variés : pas deux mots au même début
    if (!exemples.some(x => x.ar === m.f || x.ar.slice(0, 4) === m.f.slice(0, 4))) exemples.push({ ar: m.f, tr: trFr(m.tr), audio: audioMot(m.loc) });
  }
  ex.push({ t: 'notion', titre: l.titre, texte: notion?.texte ?? [], exemples, encadre: notion?.encadre });

  if (l.syllabes) {
    const connus = kindsConnus(l.id);
    const nouveaux = l.syllabes.flatMap(s => KINDS_LECON[s]);
    const lettres = melange(LETTRES.map(x => x.c).filter(c => c !== 'ا')).slice(0, 7);
    const q: Ex[] = [];
    lettres.forEach((c, i) => {
      const k = nouveaux[i % nouveaux.length];
      const a = qSyllabeTr(c, k, connus), b = qSyllabeAudio(lettres[(i + 3) % lettres.length], k, connus);
      if (a) q.push(a); if (b) q.push(b);
    });
    ex.push(...melange(q));
  }
  const lect = mots.map(exLecture);
  const verif = mots.slice(0, 3).map(m => qMotTr(m, acq));
  ex.push(...lect.slice(0, 4), ...verif, ...lect.slice(4));
  return ex;
}

// ── révisions
export function exosRevision(items: string[]): Ex[] {
  const acq = acquis();
  const pool = LETTRES.map(x => x.c).filter(c => acq.has('l:' + c));
  const out: Ex[] = [];
  for (const it of items) {
    const [type, ...r] = it.split(':');
    if (type === 'L') {
      const c = r[0];
      if (!lettre(c)) continue;
      const pp = pool.length >= 4 ? pool : LETTRES.map(x => x.c);
      const f = [() => qNom(c, pp), () => (c === 'ا' ? qNom(c, pp) : qSon(c, pp)), () => qForme(c, pp), () => qDansMot(c, pp) ?? qNom(c, pp)];
      out.push(hasard(f)());
    } else if (type === 'S') {
      const [c, k] = r as [string, Kind];
      const connus = kindsConnus('2.6');
      const x = Math.random() < 0.5 ? qSyllabeTr(c, k, connus) : qSyllabeAudio(c, k, connus);
      if (x) out.push(x);
    } else if (type === 'W') {
      const m = motDe(r.join(':'));
      if (!m) continue;
      out.push(Math.random() < 0.75 ? exLecture(m) : qMotTr(m, acq));
    }
  }
  return out;
}

// ── diagnostic
export function exosDiagnostic(): Ex[] {
  const pool = LETTRES.map(x => x.c);
  const ex: Ex[] = melange(pool).map(c => ({ ...qNom(c, pool), tag: 'L:' + c }));
  const connus = kindsConnus('2.6');
  const tests: [string, Kind][] = [['2.1', 'fatha'], ['2.2', 'kasra'], ['2.3', 'damma'], ['2.4', 'sukun'], ['2.5', 'aa'], ['2.5', 'ii'], ['2.5', 'uu'], ['2.6', 'an'], ['2.6', 'un']];
  const lettres = melange(pool.filter(c => c !== 'ا'));
  tests.forEach(([id, k], i) => { const q = qSyllabeTr(lettres[i], k, connus); if (q) ex.push({ ...q, tag: id }); });
  // une question de lecture par leçon de signes : mot fréquent n'ayant que ce signe « avancé »
  const base = new Set<string>(LECONS.filter(l => l.module === 1 || ['2.1', '2.2', '2.3', '2.4', '2.5', '2.6'].includes(l.id)).flatMap(l => l.apporte));
  for (const id of ['2.7', '2.8', '2.9', '2.10', '2.11', '2.12', '2.13', '2.14']) {
    const l = LECONS.find(x => x.id === id)!;
    const acq = new Set([...base, ...l.apporte]);
    const m = motsLisibles(acq, l.apporte).filter(x => grappes(x.f).length >= 3)[Math.floor(Math.random() * 5)];
    if (m) ex.push({ ...qMotTr(m, acq), tag: id });
    l.apporte.forEach(k => base.add(k));
  }
  return ex;
}

/** Interprète les réponses du diagnostic : leçons acquises + lettres connues. */
export function bilanDiagnostic(rep: { tag?: string; ok: boolean }[]) {
  const ok = (t: string) => rep.filter(r => r.tag === t).every(r => r.ok) && rep.some(r => r.tag === t);
  const lettresOk = LETTRES.map(l => l.c).filter(c => ok('L:' + c));
  const lettresKo = LETTRES.map(l => l.c).filter(c => !ok('L:' + c));
  const faites: string[] = [];
  for (const l of LECONS) {
    if (l.lettres && l.lettres.every(c => lettresOk.includes(c))) faites.push(l.id);
    if (l.module === 2 && ok(l.id)) faites.push(l.id);
  }
  if (lettresOk.length >= 26) faites.push('1.8');
  return { lettresOk, lettresKo, faites };
}

export { EXTRA, motNu };
