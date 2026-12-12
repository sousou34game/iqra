import { useEffect, useState } from 'react';
import Accueil from './ecrans/Accueil.tsx';
import Parcours from './ecrans/Parcours.tsx';
import Progres from './ecrans/Progres.tsx';
import Session, { type Reponse } from './ecrans/Session.tsx';
import Reglages from './ecrans/Reglages.tsx';
import { Bienvenue, BilanDiag } from './ecrans/Bienvenue.tsx';
import { LECONS } from './engine/cursus.ts';
import { chargerMots } from './lib/donnees.ts';
import { exosLecon, exosRevision, exosDiagnostic, bilanDiagnostic, type Ex } from './lib/exercices.ts';
import { useEtat, aReviser, prochaineLecon, terminerLecon, marquerLecons, connus, finirDiag } from './lib/progres.ts';
import { debloquer } from './lib/audio.ts';
import { IconeSoleil, IconeChemin, IconeCourbe } from './ui/Icones.tsx';

type Onglet = 'jour' | 'parcours' | 'progres';
type Vue =
  | { v: 'onglets' } | { v: 'reglages' }
  | { v: 'session'; mode: 'lecon' | 'revision' | 'diag'; exos: Ex[]; lecon?: string }
  | { v: 'bilanDiag'; lettresOk: string[]; lettresKo: string[]; faites: string[] };

export default function App() {
  const e = useEtat();
  const [vue, setVue] = useState<Vue>({ v: 'onglets' });
  const [onglet, setOnglet] = useState<Onglet>('jour');
  const [pret, setPret] = useState(false);
  useEffect(() => { chargerMots().then(() => setPret(true)); }, []);
  useEffect(() => { window.scrollTo(0, 0); }, [vue.v, onglet]);

  if (!pret) return <div className="bienvenue" />;

  const lancer = (mode: 'lecon' | 'revision' | 'diag', exos: Ex[], lecon?: string) => { debloquer(); setVue({ v: 'session', mode, exos, lecon }); };
  const lecon = (id: string) => lancer('lecon', exosLecon(LECONS.find(l => l.id === id)!), id);
  // session du jour : révisions dues, puis la prochaine leçon, d'un seul trait
  const sessionDuJour = () => {
    const exos = exosRevision(aReviser(e, 12));
    const suite = prochaineLecon(e);
    if (suite) exos.push(...exosLecon(suite));
    lancer(suite ? 'lecon' : 'revision', exos, suite?.id);
  };
  const diag = () => lancer('diag', exosDiagnostic());
  const retour = () => setVue({ v: 'onglets' });

  if (e.diag === 'non' && vue.v === 'onglets') return <Bienvenue onTest={diag} onDebut={() => finirDiag('saute')} />;

  switch (vue.v) {
    case 'session':
      return <Session key={String(vue.lecon) + vue.mode + vue.exos.length} exos={vue.exos} mode={vue.mode} onQuitter={retour}
        onFin={(r: Reponse[]) => {
          if (vue.mode === 'diag') {
            const b = bilanDiagnostic(r);
            marquerLecons(b.faites);
            connus(b.lettresOk.map(c => 'L:' + c));
            finirDiag('fait');
            setVue({ v: 'bilanDiag', ...b });
            return;
          }
          if (vue.lecon) terminerLecon(vue.lecon);
          retour();
        }} />;
    case 'bilanDiag':
      return <BilanDiag {...vue} onSuite={() => { setOnglet('jour'); retour(); }} />;
    case 'reglages':
      return <Reglages onRetour={retour} onDiag={diag} />;
  }

  return (
    <>
      {onglet === 'jour' && <Accueil onSession={sessionDuJour} onParcours={() => setOnglet('parcours')} onReglages={() => setVue({ v: 'reglages' })} />}
      {onglet === 'parcours' && <Parcours onLecon={lecon} />}
      {onglet === 'progres' && <Progres />}
      <div className="onglets">
        <nav>
          {([['jour', 'Aujourd’hui', IconeSoleil], ['parcours', 'Parcours', IconeChemin], ['progres', 'Progrès', IconeCourbe]] as const).map(([id, nom, Ic]) => (
            <button key={id} className={onglet === id ? 'actif' : ''} onClick={() => setOnglet(id)}>
              <span className="ic"><Ic taille={21} /></span>{nom}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
}
