import { useRef } from 'react';
import { exporter, importer, reinitialiser, finirDiag } from '../lib/progres.ts';
import { IconeRetour, IconeChevron, IconeSon, IconeCoche } from '../ui/Icones.tsx';
import { VOIX, useVoix, choisirVoix, jouer, audioCle } from '../lib/audio.ts';

export default function Reglages({ onRetour, onDiag }: { onRetour: () => void; onDiag: () => void }) {
  const fichier = useRef<HTMLInputElement>(null);
  const voix = useVoix();
  function sauvegarder() {
    const url = URL.createObjectURL(new Blob([exporter()], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url; a.download = `iqra-progression-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
  async function restaurer(f: File | undefined) {
    if (!f) return;
    try { importer(await f.text()); alert('Progression restaurée.'); onRetour(); }
    catch { alert('Ce fichier n’est pas une sauvegarde Iqra valide.'); }
  }
  const Ligne = ({ t, s, onClick, danger }: { t: string; s?: string; onClick: () => void; danger?: boolean }) => (
    <button className="rangee" onClick={onClick}>
      <span className="info"><span className={'nomr' + (danger ? ' danger' : '')}>{t}</span>{s && <span className="meta">{s}</span>}</span>
      {!danger && <span className="fleche"><IconeChevron taille={20} /></span>}
    </button>
  );
  return (
    <div className="page" style={{ paddingBottom: 40 }}>
      <header className="topline">
        <button className="rond carte" onClick={onRetour} aria-label="Retour"><IconeRetour /></button>
      </header>
      <h1 className="titre-page" style={{ marginBottom: 20 }}>Réglages</h1>

      <div className="groupe">
        <h3>Voix des lettres</h3>
        {VOIX.map(v => (
          <button key={v.id} className={'rangee voix' + (voix === v.id ? ' actuelle' : '')}
            onClick={() => { choisirVoix(v.id); jouer(audioCle('628-fatha')); setTimeout(() => jouer(audioCle('639-nom')), 700); }}>
            <span className="rond-voix"><IconeSon taille={17} /></span>
            <span className="info"><span className="nomr">{v.nom}</span>{v.id !== 'l' && <span className="meta">Voix inspirée du récitateur</span>}</span>
            {voix === v.id && <span className="fleche"><IconeCoche /></span>}
          </button>
        ))}
        <p className="texte-doux">Touche une voix pour l’écouter et la choisir. Elle sert aux lettres et aux syllabes ; les mots et les versets sont toujours lus par de vrais récitateurs.</p>
      </div>

      <div className="groupe">
        <h3>Progression</h3>
        <Ligne t="Refaire le test de niveau" s="Valide d’office ce que tu sais déjà" onClick={onDiag} />
        <Ligne t="Sauvegarder ma progression" s="Télécharge un fichier de sauvegarde" onClick={sauvegarder} />
        <Ligne t="Restaurer une sauvegarde" onClick={() => fichier.current?.click()} />
        <Ligne t="Tout effacer" danger onClick={() => { if (confirm('Effacer toute ta progression ?')) { reinitialiser(); finirDiag('saute'); onRetour(); } }} />
        <input ref={fichier} type="file" accept="application/json" hidden onChange={e => restaurer(e.target.files?.[0])} />
        <p className="texte-doux">Ta progression reste sur ce téléphone. Aucune donnée n’est envoyée.</p>
      </div>

      <div className="groupe">
        <h3>Sources</h3>
        <p className="texte-doux">
          Texte du Coran : écriture uthmani du Complexe du Roi Fahd (KFGQPC, lecture Hafs ‘an ‘Asim), via Quran.com.
          Récitation mot par mot : Quran.com. Récitations des versets : al‑Husari (mou‘allim), Mishary al‑Afasy.
          Voix des lettres et des syllabes : générées par IA (OmniVoice) à partir d’extraits de récitateurs, ce ne sont pas leurs vraies voix.
        </p>
      </div>
    </div>
  );
}
