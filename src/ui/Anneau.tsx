/** Anneau de progression (SVG), comme les anneaux d'activité. */
export function Anneau({ taille, epaisseur, valeur, fond = 'var(--halo)', couleur = 'var(--vert)' }:
  { taille: number; epaisseur: number; valeur: number; fond?: string; couleur?: string }) {
  const r = (taille - epaisseur) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, valeur));
  return (
    <svg className="anneau" width={taille} height={taille} viewBox={`0 0 ${taille} ${taille}`} aria-hidden="true">
      <circle cx={taille / 2} cy={taille / 2} r={r} fill="none" stroke={fond} strokeWidth={v > 0 ? epaisseur : 1} />
      {v > 0 && <circle cx={taille / 2} cy={taille / 2} r={r} fill="none" stroke={couleur} strokeWidth={epaisseur}
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)} style={{ transition: 'stroke-dashoffset .8s ease' }} />}
    </svg>
  );
}
