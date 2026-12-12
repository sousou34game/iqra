import { LECONS } from '../engine/cursus.ts';
import { useEtat, aReviser, prochaineLecon, aujourdhui } from '../lib/progres.ts';
import { dateDuJour, salutation } from '../lib/dates.ts';
import { Ar } from '../ui/Arabe.tsx';
import { Anneau } from '../ui/Anneau.tsx';
import { IconeReglages, IconeCoche } from '../ui/Icones.tsx';

export const OBJECTIF = 30; // exercices par jour

type Props = { onSession: () => void; onParcours: () => void; onReglages: () => void };

export default function Accueil({ onSession, onParcours, onReglages }: Props) {
  const e = useEtat();
  const dues = aReviser(e, 999).length;
  const suite = prochaineLecon(e);
  const jour = e.journal[aujourdhui()];
  const faits = jour?.ex ?? 0;
  const avancement = Math.min(1, faits / OBJECTIF);
  const rien = dues === 0 && !suite;
  const minutes = Math.max(3, Math.round((Math.min(dues, 12) * 9 + (suite ? 200 : 0)) / 60));
  const objectifAtteint = faits >= OBJECTIF;

  const intro = rien ? 'Tout est à jour. Les modules suivants arrivent bientôt.'
    : objectifAtteint ? 'Objectif du jour atteint. Tu peux continuer si tu veux.'
    : dues && suite ? `${dues} révision${dues > 1 ? 's' : ''} puis la leçon ${suite.id} t’attendent.`
    : dues ? `${dues} révision${dues > 1 ? 's' : ''} t’attend${dues > 1 ? 'ent' : ''}.`
    : `La leçon ${suite!.id} t’attend : ${suite!.titre.toLowerCase()}.`;

  return (
    <div className="page">
      <header className="topline">
        <div><div className="marque">IQRA</div><div className="date">{dateDuJour()}</div></div>
        <button className="rond" onClick={onReglages} aria-label="Réglages"><IconeReglages taille={20} /></button>
      </header>

      <h1 className="salut">{salutation()}</h1>
      <p className="intro">{intro}</p>

      <div className="disque-zone">
        <button className={'disque' + (objectifAtteint ? ' fini' : '')} onClick={onSession} disabled={rien} aria-label="Lancer la session du jour">
          <Anneau taille={188} epaisseur={7} valeur={avancement} />
          <span className="coeur">{objectifAtteint ? <IconeCoche taille={56} /> : <Ar t="ٱقۡرَأۡ" />}</span>
        </button>
        <div className="disque-titre">{rien ? 'Rien à faire aujourd’hui' : faits ? 'Continuer la session' : 'Session du jour'}</div>
        <div className="disque-aide">{rien ? 'Reviens demain pour tes révisions.' : `Environ ${minutes} min · touche le cercle pour commencer`}</div>
      </div>

      <section className="carte-bloc">
        <div className="carte-tete"><span className="carte-label">Objectif du jour</span><span className="carte-note">{OBJECTIF} exercices</span></div>
        <div className="valeur"><b>{faits}</b><span>exercice{faits > 1 ? 's' : ''} aujourd’hui</span></div>
        <div className="piste"><div style={{ width: `${avancement * 100}%` }} /></div>
        <div className="carte-pied"><span>Série : <b>{e.serie.dernier === aujourdhui() || e.serie.n === 0 ? e.serie.n : e.serie.n} jour{e.serie.n > 1 ? 's' : ''}</b></span><b>{Math.round(avancement * 100)} %</b></div>
      </section>

      {suite && (
        <button className="bandeau" onClick={onParcours}>
          <span>
            <span className="t" style={{ display: 'block' }}>Leçon {suite.id} · {suite.titre}</span>
            <span className="s" style={{ display: 'block' }}>{LECONS.filter(l => e.faites.includes(l.id)).length} leçons terminées sur {LECONS.length}</span>
          </span>
          <span className="pilule">Parcours</span>
        </button>
      )}
    </div>
  );
}
