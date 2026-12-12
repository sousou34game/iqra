import { LETTRES } from '../data/lettres.ts';
import { useEtat, aujourdhui } from '../lib/progres.ts';
import { Ar } from '../ui/Arabe.tsx';

const med = (a: number[]) => { if (!a.length) return null; const b = [...a].sort((x, y) => x - y); return b[Math.floor(b.length / 2)]; };
const sec = (ms: number | null) => ms === null ? '—' : (ms / 1000).toFixed(1).replace('.', ',');

export default function Progres() {
  const e = useEtat();
  const jours = Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 13 + i); return d; });
  const series = jours.map(d => ({ d, m: med(e.journal[aujourdhui(d)]?.ms ?? []) }));
  const max = Math.max(1500, ...series.map(s => s.m ?? 0));
  const tous = Object.values(e.journal).flatMap(j => j.ms);
  const recents = series.slice(-7).flatMap(s => e.journal[aujourdhui(s.d)]?.ms ?? []);
  const anciens = series.slice(0, 7).flatMap(s => e.journal[aujourdhui(s.d)]?.ms ?? []);
  const mR = med(recents), mA = med(anciens);
  const gain = mR !== null && mA !== null && mA > 0 ? Math.round((1 - mR / mA) * 100) : null;
  const niveau = (c: string) => { const k = e.cartes['L:' + c]; return !k ? '' : k.state === 2 && k.stability >= 3 ? 'maitrise' : 'encours'; };
  const maitrisees = LETTRES.filter(l => niveau(l.c) === 'maitrise').length;
  const mots = Object.keys(e.cartes).filter(k => k.startsWith('W:')).length;
  const exTotal = Object.values(e.journal).reduce((s, j) => s + j.ex, 0);
  const initiales = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];

  return (
    <div className="page">
      <header className="topline"><div><div className="marque">IQRA</div><div className="date">Ta progression</div></div></header>
      <h1 className="titre-page">Progrès</h1>
      <p className="intro" style={{ marginBottom: 20 }}>Le temps de lecture par mot est ton meilleur indicateur de fluidité : il doit baisser semaine après semaine.</p>

      <section className="carte-bloc">
        <div className="carte-tete"><span className="carte-label">Vitesse de lecture</span><span className="carte-note">14 derniers jours</span></div>
        <div className="valeur"><b>{sec(mR ?? med(tous))}</b><span>s par mot{gain !== null ? ` · ${gain >= 0 ? '−' : '+'}${Math.abs(gain)} % en 7 j` : ''}</span></div>
        <div className="barres">
          {series.map(({ d, m }, i) => (
            <div key={i}>
              <i className={m === null ? 'zero' : ''} style={{ height: m === null ? 3 : `${Math.max(6, m / max * 100)}%` }} />
              <small>{initiales[d.getDay()]}</small>
            </div>
          ))}
        </div>
      </section>

      <div className="chiffres">
        <div className="chiffre"><b>{e.serie.record}</b><span>record de série</span></div>
        <div className="chiffre"><b>{mots}</b><span>mots appris</span></div>
        <div className="chiffre"><b>{exTotal}</b><span>exercices faits</span></div>
      </div>

      <section className="carte-bloc">
        <div className="carte-tete"><span className="carte-label">Les 28 lettres</span><span className="carte-note">{maitrisees} maîtrisées</span></div>
        <div className="grille-lettres">
          {LETTRES.map(l => <span key={l.c} className={niveau(l.c)} title={l.nom}><Ar t={l.c} /></span>)}
        </div>
        <div className="legende">
          <span><i style={{ background: 'var(--vert)' }} />maîtrisée</span>
          <span><i style={{ background: 'var(--citron)' }} />en cours</span>
          <span><i style={{ background: 'var(--pale)' }} />pas encore vue</span>
        </div>
      </section>
    </div>
  );
}
