import { grappes, decoupe } from '../engine/analyse.ts';

const NON_LIANTES = new Set(['ا', 'أ', 'إ', 'آ', 'ٱ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى', 'ء']);
const ZWJ = '\u200D';

/** La police coranique dessine le yā’ isolé ou final sans points (convention du mushaf).
 *  Pour apprendre la lettre seule, on l'affiche avec ses points (police système). */
const yaSeul = (t: string) => /^‍?ي[ً-ٰٟۖ-ۭ]*$/.test(t);

export function Ar({ t, taille, className = '' }: { t: string; taille?: number; className?: string }) {
  return <span className={'ar ' + (yaSeul(t) ? 'ar-ya ' : '') + className} dir="rtl" lang="ar" style={taille ? { fontSize: yaSeul(t) ? Math.round(taille * .82) : taille } : undefined}>{t}</span>;
}

/** Mot avec une grappe (lettre + signes) mise en couleur, sans casser les liaisons. */
export function MotSurligne({ f, i, taille }: { f: string; i: number; taille?: number }) {
  const gs = grappes(f);
  const liePrev = i > 0 && !NON_LIANTES.has(gs[i - 1].base);
  const lieNext = i < gs.length - 1 && !NON_LIANTES.has(gs[i].base);
  const avant = gs.slice(0, i).map(g => g.texte).join('');
  const apres = gs.slice(i + 1).map(g => g.texte).join('');
  return (
    <span className="ar" dir="rtl" lang="ar" style={taille ? { fontSize: taille } : undefined}>
      {avant}{liePrev ? ZWJ : ''}
      <span className="surligne">{liePrev ? ZWJ : ''}{gs[i].texte}{lieNext ? ZWJ : ''}</span>
      {lieNext ? ZWJ : ''}{apres}
    </span>
  );
}

/** Mot découpé en syllabes, chaque morceau garde la forme liée de ses lettres. */
export function MotSyllabes({ f, taille }: { f: string; taille?: number }) {
  const gs = grappes(f);
  const d = decoupe(f);
  const parts: { t: string; fin: string }[] = [];
  gs.forEach((g, i) => {
    if (!parts[d[i]]) parts[d[i]] = { t: '', fin: '' };
    parts[d[i]].t += g.texte;
    parts[d[i]].fin = g.base;
  });
  return (
    <span className="syllabes" dir="rtl" lang="ar" style={taille ? { fontSize: taille } : undefined}>
      {parts.map((p, k) => {
        const avant = k > 0 && !NON_LIANTES.has(parts[k - 1].fin);
        const apres = k < parts.length - 1 && !NON_LIANTES.has(p.fin);
        return <span key={k} className={'ar syl' + (k % 2 ? ' syl-b' : '')}>{avant ? ZWJ : ''}{p.t}{apres ? ZWJ : ''}</span>;
      })}
    </span>
  );
}

/** Texte français contenant de l'arabe : les passages arabes sont grossis pour rester lisibles. */
export function Mixte({ t }: { t: string }) {
  const morceaux = t.split(/([؀-ۿݐ-ݿࢠ-ࣿ‍]+(?:\s+[؀-ۿݐ-ݿࢠ-ࣿ‍]+)*)/);
  return <>{morceaux.map((m, i) => i % 2 ? <span key={i} className="ar-in" dir="rtl" lang="ar">{m}</span> : m)}</>;
}
