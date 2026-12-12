import { Mixte } from '../ui/Arabe.tsx';
import { LECONS, MODULES } from '../engine/cursus.ts';
import { useEtat, prochaineLecon } from '../lib/progres.ts';
import { IconeCoche, IconeChevron, IconeCadenas } from '../ui/Icones.tsx';

export default function Parcours({ onLecon }: { onLecon: (id: string) => void }) {
  const e = useEtat();
  const suite = prochaineLecon(e);
  return (
    <div className="page">
      <header className="topline"><div><div className="marque">IQRA</div><div className="date">Lettres · mots · versets · tajwid</div></div></header>
      <h1 className="titre-page">Parcours</h1>
      <p className="intro">Touche une leçon pour la faire ou la refaire. La session du jour choisit pour toi.</p>
      {MODULES.map(m => {
        const ls = LECONS.filter(l => l.module === m.n);
        const faites = ls.filter(l => e.faites.includes(l.id)).length;
        return (
          <section key={m.n}>
            <div className="section-tete"><h2 className="section-titre">{m.n}. {m.titre}</h2>{ls.length > 0 && <span className="section-compte">{faites}/{ls.length}</span>}</div>
            <p className="section-resume">{m.resume}</p>
            {ls.length > 0 ? (
              <>
                <div className="section-piste"><div style={{ width: `${faites / ls.length * 100}%` }} /></div>
                {ls.map(l => {
                  const fait = e.faites.includes(l.id);
                  const actuel = suite?.id === l.id;
                  return (
                    <button key={l.id} className={'rangee' + (actuel ? ' actuelle' : '')} onClick={() => onLecon(l.id)}>
                      <span className={'num' + (fait ? ' fait' : actuel ? ' actuel' : '')}>{fait ? <IconeCoche taille={17} /> : l.id.split('.')[1]}</span>
                      <span className="info"><span className="nomr">{l.titre}</span><span className="meta"><Mixte t={l.sousTitre} /></span></span>
                      <span className="fleche"><IconeChevron taille={20} /></span>
                    </button>
                  );
                })}
              </>
            ) : (
              <div className="vide"><IconeCadenas /><span><b>En préparation</b>Arrive dans une prochaine version, après les modules précédents.</span></div>
            )}
          </section>
        );
      })}
    </div>
  );
}
