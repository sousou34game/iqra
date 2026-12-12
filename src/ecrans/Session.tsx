import { decoupe as decouper } from '../engine/analyse.ts';
import { useEffect, useRef, useState } from 'react';
import type { Ex } from '../lib/exercices.ts';
import { jouer, precharger, audioLettre } from '../lib/audio.ts';
import { noter, type Note } from '../lib/progres.ts';
import { lettre, forme } from '../data/lettres.ts';
import { Ar, MotSurligne, MotSyllabes } from '../ui/Arabe.tsx';
import { Anneau } from '../ui/Anneau.tsx';
import { IconeFermer, IconeSon, IconeCoche, IconeChrono } from '../ui/Icones.tsx';

export type Reponse = { tag?: string; item?: string; ok: boolean; ms?: number };
type Mode = 'lecon' | 'revision' | 'diag';
type Props = { exos: Ex[]; mode: Mode; onFin: (r: Reponse[]) => void; onQuitter: () => void };

const audioDe = (e: Ex) => e.t === 'qcm' ? (e.audio ?? e.audioApres) : e.t === 'lecture' ? e.audio : undefined;
const sec = (ms: number) => (ms / 1000).toFixed(1).replace('.', ',');

function etiquette(e: Ex, mode: Mode): string {
  if (mode === 'diag') return 'Test de niveau';
  if (e.t === 'lettre') return 'Nouvelle lettre';
  if (e.t === 'notion') return 'À savoir';
  if (e.t === 'lecture') return 'Lecture';
  if (e.deja) return 'Encore une fois';
  return e.item?.startsWith('W:') ? 'Mot du Coran' : e.item?.startsWith('S:') ? 'Syllabe' : 'Lettre';
}

export default function Session({ exos, mode, onFin, onQuitter }: Props) {
  const [file, setFile] = useState<Ex[]>(exos);
  const [i, setI] = useState(0);
  const [reps, setReps] = useState<Reponse[]>([]);
  const [fini, setFini] = useState(false);
  const ex = file[i];

  useEffect(() => { const s = file[i + 1]; if (s) precharger(audioDe(s)); }, [i, file]);

  function suivant(r?: Reponse, remettre = false) {
    const nr = r ? [...reps, r] : reps;
    if (r) setReps(nr);
    let nf = file;
    if (remettre && mode !== 'diag' && !ex.deja) { nf = [...file, { ...ex, deja: true }]; setFile(nf); }
    if (i + 1 >= nf.length) { setFini(true); if (mode === 'diag') onFin(nr); }
    else setI(i + 1);
  }

  if (fini && mode !== 'diag') return <Bilan reps={reps} mode={mode} onFin={() => onFin(reps)} />;
  if (!ex) return null;

  return (
    <div className="session">
      <div className="barre-haut">
        <button className="rond carte" onClick={onQuitter} aria-label="Quitter"><IconeFermer taille={20} /></button>
        <div className="progression"><div style={{ width: `${(i / file.length) * 100}%` }} /></div>
        <span className="compteur">{i + 1}/{file.length}</span>
      </div>
      {ex.t === 'lettre' && <FicheLettre key={i} c={ex.c} onSuite={() => suivant()} />}
      {ex.t === 'notion' && <Notion key={i} ex={ex} onSuite={() => suivant()} />}
      {ex.t === 'qcm' && <Qcm key={i} ex={ex} mode={mode} etiq={etiquette(ex, mode)} onSuite={(ok) => suivant({ tag: ex.tag, item: ex.item, ok }, !ok)} />}
      {ex.t === 'lecture' && <Lecture key={i} ex={ex} onSuite={(ok, ms) => suivant({ item: ex.item, ok, ms }, !ok)} />}
    </div>
  );
}

function FicheLettre({ c, onSuite }: { c: string; onSuite: () => void }) {
  const l = lettre(c);
  useEffect(() => { jouer(audioLettre(c, 'nom')); }, [c]);
  const pos = [['isolee', 'seule'], ['debut', 'début'], ['milieu', 'milieu'], ['fin', 'fin']] as const;
  return (
    <>
      <div className="contenu">
        <span className="etiquette">Nouvelle lettre</span>
        <div className="scene fiche">
          <button onClick={() => jouer(audioLettre(c, 'nom'))} aria-label="Écouter le nom"><Ar t={c} className="geant" /></button>
          <div className="nom"><b>{l.nom}</b></div>
          <div className="formes">{pos.map(([p, n]) => <div key={p}><Ar t={forme(c, p)} /><small>{n}</small></div>)}</div>
          <div className="sons">
            <button className="puce-son" onClick={() => jouer(audioLettre(c, 'nom'))}><IconeSon taille={17} /> Son du nom</button>
            <button className="puce-son" onClick={() => jouer(audioLettre(c, 'fatha'))}><IconeSon taille={17} /> « {c === 'ا' ? '’a' : l.tr + 'a'} »</button>
          </div>
          <p className="astuce">{l.astuce}</p>
        </div>
      </div>
      <div className="pied"><button className="btn btn-plein" onClick={onSuite}>Continuer</button></div>
    </>
  );
}

function Notion({ ex, onSuite }: { ex: Extract<Ex, { t: 'notion' }>; onSuite: () => void }) {
  return (
    <>
      <div className="contenu" style={{ justifyContent: 'flex-start' }}>
        <div className="notion">
          <span className="etiquette" style={{ alignSelf: 'flex-start' }}>À savoir</span>
          <h2>{ex.titre}</h2>
          {ex.texte.map((p, k) => <p key={k}>{p}</p>)}
          {ex.encadre && <div className="encadre"><Ar t={ex.encadre} /></div>}
          {ex.paires && (
            <div className="exemples">
              {ex.paires.map(([a, b]) => (
                <div className="paire" key={a + b}>
                  {[a, b].map(x => (
                    <button key={x} className="exemple" onClick={() => jouer(audioLettre(x === 'ء' ? 'ا' : x, 'fatha'))}>
                      <Ar t={x} /><span className="tr">{lettre(x).nom}</span><span className="ic"><IconeSon taille={18} /></span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          )}
          {ex.exemples.length > 0 && (
            <div className="exemples">
              {ex.exemples.map((e, k) => (
                <button key={k} className="exemple" onClick={() => jouer(e.audio)} disabled={!e.audio}>
                  <Ar t={e.ar} /><span className="tr">{e.tr}</span>{e.audio && <span className="ic"><IconeSon taille={18} /></span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="pied"><button className="btn btn-plein" onClick={onSuite}>J’ai compris</button></div>
    </>
  );
}

function Qcm({ ex, mode, etiq, onSuite }: { ex: Extract<Ex, { t: 'qcm' }>; mode: Mode; etiq: string; onSuite: (ok: boolean) => void }) {
  const [choix, setChoix] = useState<number | null>(null);
  const [ecoute, setEcoute] = useState<number | null>(null);
  const sons = ex.options.some(o => o.audio);
  useEffect(() => { if (ex.audio) jouer(ex.audio); }, [ex]);
  const ok = choix === ex.bonne;
  const corrige = choix !== null && mode !== 'diag';
  function choisir(k: number) {
    if (choix !== null) return;
    setChoix(k);
    if (mode !== 'diag') { jouer(ex.audioApres); noter(ex.item, k === ex.bonne ? 'juste' : 'faux'); }
    else setTimeout(() => onSuite(k === ex.bonne), 220); // diagnostic : pas de correction, on enchaîne
  }
  const bonne = ex.options[ex.bonne];
  const sonSeul = ex.audio && !ex.ar && !ex.surligne;
  return (
    <>
      <div className="contenu">
        <span className="etiquette">{etiq}</span>
        <p className="consigne">{ex.q}</p>
        <div className={'scene' + (corrige ? (ok ? ' reussi' : ' secoue') : '')}>
          {sonSeul ? (
            <div>
              <button className="halo-son" onClick={() => jouer(ex.audio)} aria-label="Réécouter"><span className="disc"><IconeSon taille={42} /></span></button>
              <p className="aide-son">Touche pour réécouter</p>
            </div>
          ) : ex.surligne ? <MotSurligne f={ex.surligne.f} i={ex.surligne.i} taille={66} />
            : <Ar t={ex.ar ?? ''} taille={ex.grand ? 100 : 56} />}
          {corrige && ex.audioApres && !sonSeul && <button className="mini-son" onClick={() => jouer(ex.audioApres)} aria-label="Écouter"><IconeSon taille={19} /></button>}
        </div>
        <div className="options">
          {ex.options.map((o, k) => {
            const cl = choix === null ? '' : mode === 'diag' ? (k === choix ? 'choisie' : '') : k === ex.bonne ? 'bonne' : k === choix ? 'fausse' : 'terne';
            if (o.audio) return (
              <button key={k} className={'option option-son ' + cl + (choix === null && ecoute === k ? ' ecoutee' : '')}
                onClick={() => { jouer(o.audio); if (choix === null) setEcoute(k); }} aria-label={`Son ${k + 1}`}>
                <span className="ic"><IconeSon taille={20} /></span>
                <span className="nb">Son {k + 1}</span>
                {corrige && <small>{o.label}</small>}
              </button>
            );
            return <button key={k} className={'option ' + cl} onClick={() => choisir(k)} disabled={choix !== null}>
              {o.ar ? <Ar t={o.label} /> : o.label}
            </button>;
          })}
        </div>
      </div>
      {sons && choix === null && (
        <div className="pied">
          <p className="aide-son" style={{ textAlign: 'center', margin: 0 }}>{ecoute === null ? 'Touche chaque son pour l’écouter' : `Son ${ecoute + 1} choisi : tu peux encore changer`}</p>
          <button className="btn btn-plein" disabled={ecoute === null} onClick={() => ecoute !== null && choisir(ecoute)}><IconeCoche /> Valider</button>
        </div>
      )}
      {/* réserve la place de la feuille pour que rien ne soit caché dessous */}
      <div style={{ height: corrige ? 150 : 0 }} />
      {corrige && (
        <div className="feuille-voile">
          <div className={'feuille ' + (ok ? 'ok' : 'ko')}>
            <div className="poignee" />
            <div className="feuille-tete">
              <div>
                <b>{ok ? 'Bien joué !' : 'Pas tout à fait'}</b>
                <small>{ok ? (ex.trApres ? `Ça se lit « ${ex.trApres} »` : 'Écoute encore une fois pour l’ancrer.')
                  : <>Bonne réponse : {bonne.audio ? <b style={{ display: 'inline', fontSize: 'inherit' }}>Son {ex.bonne + 1}</b> : bonne.ar ? <Ar t={bonne.label} taille={24} /> : <b style={{ display: 'inline', fontSize: 'inherit' }}>{bonne.label}</b>}{ex.trApres ? ` · « ${ex.trApres} »` : bonne.audio ? ` · « ${bonne.label} »` : ''}</>}</small>
              </div>
              {ex.audioApres && <button className="rond" onClick={() => jouer(ex.audioApres)} aria-label="Écouter"><IconeSon taille={20} /></button>}
            </div>
            <button className="btn" onClick={() => onSuite(ok)}><span>Continuer</span></button>
          </div>
        </div>
      )}
    </>
  );
}

function Lecture({ ex, onSuite }: { ex: Extract<Ex, { t: 'lecture' }>; onSuite: (ok: boolean, ms: number) => void }) {
  const t0 = useRef(performance.now());
  const [ms, setMs] = useState<number | null>(null);
  const [aide, setAide] = useState(false);
  function lu() { setMs(performance.now() - t0.current); jouer(ex.audio); }
  function note(n: Note) {
    const m = ms ?? 0;
    // avec l'aide des syllabes, une lecture juste compte comme « hésitée »
    const finale: Note = aide && n === 'juste' ? 'hesite' : n === 'juste' && m < 1800 ? 'facile' : n;
    noter(ex.item, finale, m);
    onSuite(n !== 'faux', m);
  }
  const taille = ex.ar.length > 14 ? 60 : 76;
  const plusieurs = new Set(decouper(ex.ar)).size > 1;
  const decoupe = plusieurs && (aide || ms !== null);
  return (
    <>
      <div className="contenu">
        <span className="etiquette">Lecture</span>
        <p className="consigne">{ms === null ? 'Lis ce mot à voix haute' : 'Compare avec le récitateur'}</p>
        <div className="scene" style={{ minHeight: 240 }}>
          <div>
            <button onClick={() => ms !== null && jouer(ex.audio)} aria-label="Mot"><Ar t={ex.ar} taille={taille} /></button>
            {decoupe && <div className="decoupe"><MotSyllabes f={ex.ar} taille={Math.round(taille * 0.5)} /></div>}
            {ms !== null && <div className="revele">« {ex.tr} »</div>}
          </div>
          {ms !== null && <button className="mini-son" onClick={() => jouer(ex.audio)} aria-label="Réécouter"><IconeSon taille={19} /></button>}
        </div>
        {ms !== null ? <span className="chrono"><IconeChrono taille={15} /> Lu en {sec(ms)} s</span>
          : aide ? <p className="aide-son" style={{ textAlign: 'center', margin: 0 }}>Lis syllabe par syllabe, puis le mot d’un trait.</p>
          : !plusieurs ? <p className="aide-son" style={{ textAlign: 'center', margin: 0 }}>Le chrono tourne : lis d’un trait.</p>
          : <div className="ligne-aide">
              <p className="aide-son" style={{ margin: 0 }}>Le chrono tourne : lis d’un trait.</p>
              <button className="lien-aide" onClick={() => setAide(true)}>Découper</button>
            </div>}
      </div>
      <div className="pied">
        {ms === null
          ? <button className="btn btn-plein" onClick={lu}><IconeCoche /> J’ai lu</button>
          : <>
              <p className="aide-son" style={{ textAlign: 'center', margin: 0 }}>Comment s’est passée ta lecture ?</p>
              <div className="notes">
                <button className="btn n-faux" onClick={() => note('faux')}>Faux<small>à revoir</small></button>
                <button className="btn n-hesite" onClick={() => note('hesite')}>Hésité<small>presque</small></button>
                <button className="btn n-juste" onClick={() => note('juste')}>Juste<small>du 1er coup</small></button>
              </div>
            </>}
      </div>
    </>
  );
}

function Bilan({ reps, mode, onFin }: { reps: Reponse[]; mode: Mode; onFin: () => void }) {
  const notees = reps.filter(r => r.item || r.tag);
  const ok = notees.filter(r => r.ok).length;
  const pct = notees.length ? Math.round(ok / notees.length * 100) : 100;
  const lus = reps.filter(r => r.ms !== undefined).map(r => r.ms!).sort((a, b) => a - b);
  const med = lus.length ? lus[Math.floor(lus.length / 2)] : null;
  return (
    <div className="session">
      <div className="contenu bilan">
        <span className="etiquette">{mode === 'lecon' ? 'Session terminée' : 'Révisions terminées'}</span>
        <div className="anneau-bilan"><Anneau taille={168} epaisseur={9} valeur={pct / 100} couleur="var(--citron-fort)" fond="var(--pale)" /><b>{pct}<small>%</small></b></div>
        <h2>{pct >= 85 ? 'Excellent !' : pct >= 60 ? 'Bon travail' : 'Continue, ça rentre'}</h2>
        <p>{pct >= 85 ? 'Tu lis de plus en plus sûrement. Continue demain pour garder ta série.' : 'Ce que tu as raté reviendra en révision au bon moment. C’est en répétant qu’on lit couramment.'}</p>
        <div className="chiffres">
          <div className="chiffre"><b>{ok}/{notees.length}</b><span>réponses justes</span></div>
          <div className="chiffre"><b>{lus.length}</b><span>mots lus</span></div>
          <div className="chiffre"><b>{med !== null ? sec(med) + ' s' : '—'}</b><span>par mot</span></div>
        </div>
      </div>
      <div className="pied"><button className="btn btn-plein" onClick={onFin}>Terminer</button></div>
    </div>
  );
}
