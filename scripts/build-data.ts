// Prépare les données de l'app à partir de data/raw (scripts/fetch-quran.mjs).
// Sortie : public/data/mots.json, public/data/sourates.json, public/data/s/NNN.json
import fs from 'node:fs';
import { competences, difficulte, motNu, estMuqattaat, grappes } from '../src/engine/analyse.ts';
import { LECONS, acquisesJusqua, lisible } from '../src/engine/cursus.ts';

const RAW = 'data/raw/';
const OUT = 'public/data/';
fs.mkdirSync(OUT + 's', { recursive: true });

type Mot = { f: string; n: number; loc: string; tr: string; k: string[]; d: number };
const mots = new Map<string, Mot>();
const chapters = JSON.parse(fs.readFileSync(RAW + 'chapters.json', 'utf8'));
const sourates: any[] = [];
const inconnus = new Map<string, number>();

for (let s = 1; s <= 114; s++) {
  const raw = JSON.parse(fs.readFileSync(`${RAW}ch${String(s).padStart(3, '0')}.json`, 'utf8'));
  const audio12 = new Map(raw.audio[12].map((a: any) => [a.verse_key, a]));
  const audio7 = new Map(raw.audio[7].map((a: any) => [a.verse_key, a]));
  const versets: any[] = [];
  const diffs: number[] = [];
  for (const v of raw.verses) {
    const ws = v.words.filter((w: any) => w.char_type_name === 'word');
    const vk = new Set<string>();
    let vd = 0;
    for (const w of ws) {
      const f = motNu(w.text_qpc_hafs);
      const muq = estMuqattaat(w.location);
      const k = competences(w.text_qpc_hafs, muq);
      k.forEach(x => vk.add(x));
      for (const g of grappes(f)) if (!/[\u0600-\u06FF]/.test(g.base)) inconnus.set(g.base, (inconnus.get(g.base) || 0) + 1);
      const m = mots.get(f);
      if (m) m.n++;
      else mots.set(f, { f, n: 1, loc: w.location, tr: w.transliteration?.text || '', k, d: Math.round(difficulte(f, k) * 10) / 10 });
      vd += difficulte(f, k);
    }
    const a = audio12.get(v.verse_key) as any, b = audio7.get(v.verse_key) as any;
    versets.push({
      n: v.verse_number,
      m: ws.map((w: any) => w.text_qpc_hafs), // mots tels qu'affichés (avec signes de pause)
      k: [...vk],
      d: Math.round(vd * 10) / 10,
      a: a ? { u: a.url, s: a.segments } : null,
      b: b ? { u: b.url, s: b.segments } : null,
      tj: v.text_uthmani_tajweed,
      p: v.page_number, j: v.juz_number,
    });
    diffs.push(vd);
  }
  fs.writeFileSync(`${OUT}s/${String(s).padStart(3, '0')}.json`, JSON.stringify({ s, versets }));
  const c = chapters.find((c: any) => c.id === s);
  sourates.push({
    n: s, ar: c.name_arabic, nom: c.name_simple, fr: c.translated_name?.name, nv: c.verses_count,
    lieu: c.revelation_place, d: Math.round(diffs.reduce((x, y) => x + y, 0) / diffs.length * 10) / 10,
  });
}

// Mots triés par fréquence ; compétences codées par index pour alléger le fichier
const liste = [...mots.values()].sort((a, b) => b.n - a.n || a.d - b.d);
const toutes = [...new Set(liste.flatMap(m => m.k))].sort();
const idx = new Map(toutes.map((k, i) => [k, i]));
fs.writeFileSync(OUT + 'mots.json', JSON.stringify({
  competences: toutes,
  mots: liste.map(m => [m.f, m.n, m.loc, m.tr, m.k.map(k => idx.get(k)), m.d]),
}));
fs.writeFileSync(OUT + 'sourates.json', JSON.stringify(sourates));

// ── Rapport
const total = liste.reduce((s, m) => s + m.n, 0);
console.log(`${liste.length} formes de mots, ${total} occurrences ; compétences : ${toutes.join(' ')}`);
if (inconnus.size) console.log('bases inattendues :', [...inconnus]);
const horsCursus = toutes.filter(k => !LECONS.some(l => l.apporte.includes(k)));
console.log('compétences hors parcours :', horsCursus.join(' ') || 'aucune');
for (const l of LECONS) {
  const acq = acquisesJusqua(l.id);
  const ok = liste.filter(m => lisible(m.k, acq));
  const occ = ok.reduce((s, m) => s + m.n, 0);
  console.log(`après ${l.id.padEnd(4)} ${String(ok.length).padStart(6)} mots lisibles  (${(occ / total * 100).toFixed(1).padStart(5)} % du texte)  ex: ${ok.slice(0, 6).map(m => m.f).join(' ')}`);
}
