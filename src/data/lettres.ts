// Les lettres : nom, translittération pour francophone, conseil de prononciation.
export type Lettre = {
  c: string; // la lettre
  nom: string; // nom en français
  ar: string; // nom en arabe vocalisé (pour l'audio)
  tr: string; // consonne translittérée (syllabes)
  astuce: string;
  lie: boolean; // s'attache à la lettre suivante
  proches: string[]; // lettres faciles à confondre (forme ou son)
};

export const LETTRES: Lettre[] = [
  { c: 'ا', nom: 'alif', ar: 'أَلِف', tr: '', lie: false, astuce: 'Ne porte pas de son à elle seule : elle sert de support ou allonge le « a » (بَا = « bâ »).', proches: ['ل', 'ء'] },
  { c: 'ب', nom: 'ba', ar: 'بَاء', tr: 'b', lie: true, astuce: '« b » de bateau. Un point dessous.', proches: ['ت', 'ث', 'ن', 'ي'] },
  { c: 'ت', nom: 'ta', ar: 'تَاء', tr: 't', lie: true, astuce: '« t » léger, langue contre les dents. Deux points dessus.', proches: ['ب', 'ث', 'ن', 'ط'] },
  { c: 'ث', nom: 'tha', ar: 'ثَاء', tr: 'th', lie: true, astuce: '« th » anglais de think : le bout de la langue entre les dents, sans voix. Trois points.', proches: ['ت', 'ب', 'س', 'ذ'] },
  { c: 'ج', nom: 'djim', ar: 'جِيم', tr: 'dj', lie: true, astuce: '« dj » de djinn. Un point dans le ventre.', proches: ['ح', 'خ'] },
  { c: 'ح', nom: 'ha (gorge)', ar: 'حَاء', tr: 'h', lie: true, astuce: '« h » fort soufflé du milieu de la gorge, gorge serrée, sans racler (comme pour embuer une vitre, en plus serré). Aucun point.', proches: ['ج', 'خ', 'ه'] },
  { c: 'خ', nom: 'kha', ar: 'خَاء', tr: 'kh', lie: true, astuce: '« r » raclé au fond du palais, comme la jota espagnole ou le « ch » allemand de Bach. Un point dessus.', proches: ['ح', 'ج', 'غ'] },
  { c: 'د', nom: 'dal', ar: 'دَال', tr: 'd', lie: false, astuce: '« d » de dos. Ne s’attache jamais à la lettre suivante.', proches: ['ذ', 'ر', 'ض'] },
  { c: 'ذ', nom: 'dhal', ar: 'ذَال', tr: 'dh', lie: false, astuce: '« th » anglais de this : langue entre les dents, avec la voix. Un point dessus.', proches: ['د', 'ز', 'ظ'] },
  { c: 'ر', nom: 'ra', ar: 'رَاء', tr: 'r', lie: false, astuce: '« r » roulé : un seul battement du bout de la langue. Descend sous la ligne.', proches: ['ز', 'د', 'و'] },
  { c: 'ز', nom: 'zay', ar: 'زَاي', tr: 'z', lie: false, astuce: '« z » de zèbre. Comme ra avec un point.', proches: ['ر', 'ذ'] },
  { c: 'س', nom: 'sin', ar: 'سِين', tr: 's', lie: true, astuce: '« s » de sac. Trois petites dents.', proches: ['ش', 'ص', 'ث'] },
  { c: 'ش', nom: 'chin', ar: 'شِين', tr: 'ch', lie: true, astuce: '« ch » de chat. Comme sin avec trois points.', proches: ['س', 'ص'] },
  { c: 'ص', nom: 'sad (lourd)', ar: 'صَاد', tr: 's', lie: true, astuce: '« s » emphatique : langue basse, bouche arrondie, son grave et plein. Il assombrit la voyelle (sa sonne presque « so »).', proches: ['س', 'ض'] },
  { c: 'ض', nom: 'dad (lourd)', ar: 'ضَاد', tr: 'd', lie: true, astuce: '« d » emphatique : bord de la langue contre les molaires, son grave. La lettre propre à l’arabe.', proches: ['ص', 'د', 'ظ'] },
  { c: 'ط', nom: 'ta (lourd)', ar: 'طَاء', tr: 't', lie: true, astuce: '« t » emphatique : appuyé, grave, langue plaquée au palais.', proches: ['ظ', 'ت'] },
  { c: 'ظ', nom: 'dha (lourd)', ar: 'ظَاء', tr: 'dh', lie: true, astuce: 'Comme dhal (langue entre les dents) mais grave et emphatique. Un point dessus.', proches: ['ط', 'ذ', 'ض'] },
  { c: 'ع', nom: 'ayn', ar: 'عَيْن', tr: '’', lie: true, astuce: 'Serre le milieu de la gorge en faisant vibrer la voix, comme une plainte étranglée. N’existe pas en français : écoute-la souvent.', proches: ['غ', 'ء'] },
  { c: 'غ', nom: 'ghayn', ar: 'غَيْن', tr: 'gh', lie: true, astuce: '« r » grasseyé à la parisienne, un peu plus profond. Un point dessus.', proches: ['ع', 'خ'] },
  { c: 'ف', nom: 'fa', ar: 'فَاء', tr: 'f', lie: true, astuce: '« f » de fil. Un point dessus.', proches: ['ق'] },
  { c: 'ق', nom: 'qaf', ar: 'قَاف', tr: 'q', lie: true, astuce: '« k » sec tout au fond de la gorge, contre la luette : son grave. Deux points dessus.', proches: ['ف', 'ك'] },
  { c: 'ك', nom: 'kaf', ar: 'كَاف', tr: 'k', lie: true, astuce: '« k » normal de kilo.', proches: ['ق', 'ل'] },
  { c: 'ل', nom: 'lam', ar: 'لَام', tr: 'l', lie: true, astuce: '« l » de lune. Grande hampe.', proches: ['ا', 'ك'] },
  { c: 'م', nom: 'mim', ar: 'مِيم', tr: 'm', lie: true, astuce: '« m » de mer. Petite boucle.', proches: ['ه'] },
  { c: 'ن', nom: 'noun', ar: 'نُون', tr: 'n', lie: true, astuce: '« n » de nez. Un point dessus, forme de bol en fin de mot.', proches: ['ب', 'ت', 'ي'] },
  { c: 'ه', nom: 'ha', ar: 'هَاء', tr: 'h', lie: true, astuce: '« h » léger et aspiré, comme un soupir de soulagement. Change beaucoup de forme selon la position.', proches: ['ح', 'ة', 'م'] },
  { c: 'و', nom: 'waw', ar: 'وَاو', tr: 'w', lie: false, astuce: '« w » de oui, ou « ou » long après une damma. Ne s’attache pas à la suivante.', proches: ['ر', 'د'] },
  { c: 'ي', nom: 'ya', ar: 'يَاء', tr: 'y', lie: true, astuce: '« y » de yeux, ou « i » long après une kasra. Deux points dessous, mais dans le Coran il les perd souvent en fin de mot (فِي).', proches: ['ب', 'ن', 'ى'] },
];

export const EXTRA: Lettre[] = [
  { c: 'ء', nom: 'hamza', ar: 'هَمْزَة', tr: '’', lie: false, astuce: 'Coup de glotte : la petite coupure entre les deux « a » de « a‑ah ». Elle se pose seule ou sur alif, waw ou ya (أ إ ؤ ئ).', proches: ['ع'] },
  { c: 'ة', nom: 'ta marbouta', ar: 'تَاء مَرْبُوطَة', tr: 't', lie: false, astuce: 'Toujours en fin de mot : se lit « t » quand on continue, « h » quand on s’arrête.', proches: ['ه'] },
  { c: 'ى', nom: 'alif maqsoura', ar: 'أَلِف مَقْصُورَة', tr: '', lie: false, astuce: 'Un ya sans points en fin de mot : se lit comme un alif, « â » long.', proches: ['ي'] },
];

export const TOUTES = [...LETTRES, ...EXTRA];
export const lettre = (c: string) => TOUTES.find(l => l.c === c)!;

/** Voyelles de syllabe : signe, translittération française, nom. */
export const VOY = {
  fatha: { s: 'َ', tr: 'a', nom: 'fatha' },
  kasra: { s: 'ِ', tr: 'i', nom: 'kasra' },
  damma: { s: 'ُ', tr: 'ou', nom: 'damma' },
} as const;

/** Formes contextuelles par jointure invisible (ZWJ). */
const ZWJ = '‍';
export function forme(c: string, pos: 'isolee' | 'debut' | 'milieu' | 'fin'): string {
  const l = lettre(c);
  if (pos === 'isolee') return c;
  if (!l.lie && (pos === 'debut')) return c;
  if (pos === 'debut') return c + ZWJ;
  if (pos === 'fin') return ZWJ + c;
  return l.lie ? ZWJ + c + ZWJ : ZWJ + c;
}

/** Les syllabes d'une lettre pour un type de leçon. Clé audio = nom de fichier. */
export type Syllabe = { t: string; tr: string; audio: string };
export function syllabes(c: string, type: string): Syllabe[] {
  const l = lettre(c);
  const base = c === 'ا' ? 'أ' : c; // alif ne porte pas de voyelle : on passe par la hamza
  const tr = c === 'ا' ? '’' : l.tr;
  const code = c.codePointAt(0)!.toString(16);
  const v = (k: keyof typeof VOY) => ({ t: base + VOY[k].s, tr: tr + VOY[k].tr, audio: `${code}-${k}` });
  switch (type) {
    case 'fatha': return [v('fatha')];
    case 'kasra': return [v('kasra')];
    case 'damma': return [v('damma')];
    case 'sukun': return c === 'ا' ? [] : [{ t: 'أَ' + c + 'ۡ', tr: 'a' + l.tr, audio: `${code}-sukun` }];
    case 'long': return [
      { t: base + 'َ' + 'ا', tr: tr + 'â', audio: `${code}-aa` },
      { t: base + 'ِ' + 'ي', tr: tr + 'î', audio: `${code}-ii` },
      { t: base + 'ُ' + 'و', tr: tr + 'oû', audio: `${code}-uu` },
    ];
    case 'tanwin': return [
      { t: base + 'ً' + (c === 'ا' ? '' : 'ا'), tr: tr + 'an', audio: `${code}-an` },
      { t: base + 'ٍ', tr: tr + 'in', audio: `${code}-in` },
      { t: base + 'ٌ', tr: tr + 'oun', audio: `${code}-un` },
    ];
  }
  return [];
}
