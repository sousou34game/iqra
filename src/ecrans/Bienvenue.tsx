import { Ar } from '../ui/Arabe.tsx';
import { Anneau } from '../ui/Anneau.tsx';
import { lettre } from '../data/lettres.ts';
import { LECONS } from '../engine/cursus.ts';

export function Bienvenue({ onTest, onDebut }: { onTest: () => void; onDebut: () => void }) {
  return (
    <div className="bienvenue">
      <div className="marque">IQRA</div>
      <div className="milieu">
        <div className="halo"><div><Ar t="ٱقۡرَأۡ" /></div></div>
        <h1>Apprends à lire le Coran couramment</h1>
        <p className="intro">Uniquement des lettres et des mots du Coran, la voix d’un récitateur, et 10 minutes par jour.</p>
        <div className="etapes"><span>Lettres</span><i>›</i><span>Mots</span><i>›</i><span>Versets</span><i>›</i><span>Tajwid</span></div>
      </div>
      <div className="actions">
        <button className="btn btn-plein" onClick={onTest}>Faire le test de niveau · 4 min</button>
        <button className="btn btn-ligne" onClick={onDebut}>Commencer depuis le début</button>
      </div>
    </div>
  );
}

export function BilanDiag({ lettresOk, lettresKo, faites, onSuite }: { lettresOk: string[]; lettresKo: string[]; faites: string[]; onSuite: () => void }) {
  const suite = LECONS.find(l => !faites.includes(l.id));
  return (
    <div className="session">
      <div className="contenu bilan">
        <span className="etiquette">Ton niveau</span>
        <div className="anneau-bilan"><Anneau taille={168} epaisseur={9} valeur={lettresOk.length / 28} couleur="var(--citron-fort)" fond="var(--pale)" /><b>{lettresOk.length}<small>/28</small></b></div>
        <h2>lettres reconnues</h2>
        {lettresKo.length > 0 ? (
          <>
            <p>À retravailler en priorité :</p>
            <div className="chips">{lettresKo.map(c => <span key={c} className="chip" title={lettre(c).nom}><Ar t={c} /></span>)}</div>
          </>
        ) : <p>Toutes les lettres sont reconnues. Bravo !</p>}
        <p>{faites.length} leçon{faites.length > 1 ? 's' : ''} validée{faites.length > 1 ? 's' : ''} d’office.{suite ? <> Tu commences à la leçon <b style={{ color: 'var(--encre)' }}>{suite.id} · {suite.titre}</b>.</> : ''}</p>
      </div>
      <div className="pied"><button className="btn btn-plein" onClick={onSuite}>C’est parti</button></div>
    </div>
  );
}
