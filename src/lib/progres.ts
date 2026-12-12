// Progression de l'élève : leçons faites, cartes de révision (FSRS), série de jours, journal.
// Stockée sur le téléphone (localStorage), avec export / import possible.
import { useSyncExternalStore } from 'react';
import { fsrs, createEmptyCard, Rating, type Card, type Grade } from 'ts-fsrs';
import { LECONS } from '../engine/cursus.ts';

const CLE = 'iqra.v1';
const planif = fsrs({ enable_fuzz: true, request_retention: 0.9 });

export type Note = 'faux' | 'hesite' | 'juste' | 'facile';
export type Jour = { ex: number; ok: number; lus: number; ms: number[] };
export type Etat = {
  faites: string[];
  cartes: Record<string, Card>;
  serie: { dernier: string; n: number; record: number };
  journal: Record<string, Jour>;
  diag: 'non' | 'fait' | 'saute';
  version: number;
};

const vide = (): Etat => ({ faites: [], cartes: {}, serie: { dernier: '', n: 0, record: 0 }, journal: {}, diag: 'non', version: 1 });

function revivre(e: Etat): Etat {
  for (const c of Object.values(e.cartes)) {
    c.due = new Date(c.due);
    if (c.last_review) c.last_review = new Date(c.last_review);
  }
  return e;
}

function charger(): Etat {
  try {
    const t = localStorage.getItem(CLE);
    if (t) return revivre({ ...vide(), ...JSON.parse(t) });
  } catch { /* stockage indisponible : on repart de zéro */ }
  return vide();
}

let etat = charger();
const abonnes = new Set<() => void>();
function sauver() {
  try { localStorage.setItem(CLE, JSON.stringify(etat)); } catch { /* plein ou bloqué */ }
  abonnes.forEach(f => f());
}
function maj(f: (e: Etat) => void) { etat = { ...etat }; f(etat); sauver(); }

export function useEtat(): Etat {
  return useSyncExternalStore(f => { abonnes.add(f); return () => abonnes.delete(f); }, () => etat);
}
export const lireEtat = () => etat;

export function aujourdhui(d = new Date()): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function hier(): string { const d = new Date(); d.setDate(d.getDate() - 1); return aujourdhui(d); }

function compterJour(e: Etat, ok: boolean, ms?: number) {
  const j = aujourdhui();
  const jr = e.journal[j] ? { ...e.journal[j], ms: [...e.journal[j].ms] } : { ex: 0, ok: 0, lus: 0, ms: [] };
  jr.ex++; if (ok) jr.ok++;
  if (ms !== undefined) { jr.lus++; jr.ms.push(Math.round(ms)); }
  e.journal = { ...e.journal, [j]: jr };
  if (e.serie.dernier !== j) {
    const n = e.serie.dernier === hier() ? e.serie.n + 1 : 1;
    e.serie = { dernier: j, n, record: Math.max(e.serie.record, n) };
  }
}

const NOTE: Record<Note, Grade> = { faux: Rating.Again, hesite: Rating.Hard, juste: Rating.Good, facile: Rating.Easy };

/** Enregistre une réponse sur un élément à réviser (lettre, syllabe, mot). */
export function noter(item: string | undefined, note: Note, ms?: number) {
  maj(e => {
    if (item) {
      const carte = e.cartes[item] ?? createEmptyCard(new Date());
      e.cartes = { ...e.cartes, [item]: planif.next(carte, new Date(), NOTE[note]).card };
    }
    compterJour(e, note !== 'faux', ms);
  });
}

/** Marque des éléments comme déjà connus (diagnostic) : révision lointaine. */
export function connus(items: string[]) {
  maj(e => {
    const c = { ...e.cartes };
    const now = new Date();
    for (const it of items) {
      let carte = c[it] ?? createEmptyCard(now);
      carte = planif.next(carte, now, Rating.Easy).card;
      c[it] = carte;
    }
    e.cartes = c;
  });
}

export function terminerLecon(id: string) {
  maj(e => { if (!e.faites.includes(id)) e.faites = [...e.faites, id]; });
}
export function marquerLecons(ids: string[]) {
  maj(e => { e.faites = [...new Set([...e.faites, ...ids])]; });
}
export function finirDiag(statut: 'fait' | 'saute') { maj(e => { e.diag = statut; }); }

export function acquis(e: Etat = etat): Set<string> {
  const k = new Set<string>();
  for (const l of LECONS) if (e.faites.includes(l.id)) l.apporte.forEach(x => k.add(x));
  // une lettre déjà travaillée (leçon ou test de niveau) compte comme connue
  for (const id of Object.keys(e.cartes)) if (id.startsWith('L:')) k.add('l:' + id.slice(2));
  return k;
}

export function prochaineLecon(e: Etat = etat) {
  return LECONS.find(l => !e.faites.includes(l.id));
}

/** Éléments à réviser maintenant, les plus en retard d'abord. */
export function aReviser(e: Etat = etat, max = 20): string[] {
  const now = Date.now();
  return Object.entries(e.cartes)
    .filter(([, c]) => c.due.getTime() <= now)
    .sort((a, b) => a[1].due.getTime() - b[1].due.getTime())
    .slice(0, max)
    .map(([k]) => k);
}

/** Lettres « maîtrisées » : carte en révision avec une stabilité d'au moins 3 jours. */
export function lettresMaitrisees(e: Etat = etat): number {
  return Object.entries(e.cartes).filter(([k, c]) => k.startsWith('L:') && c.state === 2 && c.stability >= 3).length;
}

export function tempsMoyen(e: Etat = etat, jours = 7): number | null {
  const ms: number[] = [];
  for (let i = 0; i < jours; i++) {
    const d = new Date(); d.setDate(d.getDate() - i);
    ms.push(...(e.journal[aujourdhui(d)]?.ms ?? []));
  }
  if (!ms.length) return null;
  ms.sort((a, b) => a - b);
  return ms[Math.floor(ms.length / 2)];
}

export function exporter(): string { return JSON.stringify(etat); }
export function importer(t: string) { etat = revivre({ ...vide(), ...JSON.parse(t) }); sauver(); }
export function reinitialiser() { etat = vide(); sauver(); }
