// Le parcours : modules → leçons. Chaque leçon apporte des compétences.
// Un mot ou un verset est « lisible » quand toutes ses compétences sont acquises.

export type Lecon = {
  id: string;
  module: number;
  titre: string;
  sousTitre: string;
  apporte: string[]; // compétences débloquées à la fin de la leçon
  lettres?: string[]; // lettres travaillées (module 1)
  paires?: [string, string][]; // sons à distinguer
  syllabes?: string[]; // signes travaillés en syllabes (module 2)
};

export type Module = { n: number; titre: string; resume: string };

export const MODULES: Module[] = [
  { n: 1, titre: 'Les lettres', resume: 'Les 28 lettres, leurs formes et les sons difficiles' },
  { n: 2, titre: 'Voyelles et signes', resume: 'Lire une lettre et sa voyelle d’un seul coup' },
  { n: 3, titre: 'Les mots du Coran', resume: 'Lire les mots les plus fréquents sans hésiter' },
  { n: 4, titre: 'Les versets', resume: 'Lire des sourates entières' },
  { n: 5, titre: 'Le tajwid', resume: 'Réciter avec les règles' },
];

export const LECONS: Lecon[] = [
  // ── Module 1 : les lettres
  { id: '1.1', module: 1, titre: 'Alif, ba et ses sœurs', sousTitre: 'ا ب ت ث ن ي', lettres: ['ا', 'ب', 'ت', 'ث', 'ن', 'ي'], apporte: ['l:ا', 'l:ب', 'l:ت', 'l:ث', 'l:ن', 'l:ي'] },
  { id: '1.2', module: 1, titre: 'La famille du djim', sousTitre: 'ج ح خ', lettres: ['ج', 'ح', 'خ'], apporte: ['l:ج', 'l:ح', 'l:خ'] },
  { id: '1.3', module: 1, titre: 'Les lettres qui ne s’attachent pas', sousTitre: 'د ذ ر ز و', lettres: ['د', 'ذ', 'ر', 'ز', 'و'], apporte: ['l:د', 'l:ذ', 'l:ر', 'l:ز', 'l:و'] },
  { id: '1.4', module: 1, titre: 'Sin, sad et leurs sœurs', sousTitre: 'س ش ص ض', lettres: ['س', 'ش', 'ص', 'ض'], apporte: ['l:س', 'l:ش', 'l:ص', 'l:ض'] },
  { id: '1.5', module: 1, titre: 'Ta et ayn', sousTitre: 'ط ظ ع غ', lettres: ['ط', 'ظ', 'ع', 'غ'], apporte: ['l:ط', 'l:ظ', 'l:ع', 'l:غ'] },
  { id: '1.6', module: 1, titre: 'Les dernières lettres', sousTitre: 'ف ق ك ل م ه', lettres: ['ف', 'ق', 'ك', 'ل', 'م', 'ه'], apporte: ['l:ف', 'l:ق', 'l:ك', 'l:ل', 'l:م', 'l:ه'] },
  {
    id: '1.7', module: 1, titre: 'Les sons difficiles', sousTitre: 'ح ه · ع ء · ق ك · ص س', apporte: [],
    paires: [['ح', 'ه'], ['ع', 'ء'], ['ق', 'ك'], ['خ', 'غ'], ['ص', 'س'], ['ض', 'د'], ['ط', 'ت'], ['ظ', 'ذ'], ['ث', 'س'], ['ذ', 'ز']],
  },
  { id: '1.8', module: 1, titre: 'Les formes des lettres', sousTitre: 'Début, milieu, fin', apporte: [] },
  { id: '1.9', module: 1, titre: 'Les lettres isolées des sourates', sousTitre: 'الٓمٓ · كٓهيعٓصٓ · يسٓ', apporte: ['x:muqattaat'] },

  // ── Module 2 : voyelles et signes
  { id: '2.1', module: 2, titre: 'La fatha', sousTitre: 'بَ  « ba »', syllabes: ['fatha'], apporte: ['v:fatha'] },
  { id: '2.2', module: 2, titre: 'La kasra', sousTitre: 'بِ  « bi »', syllabes: ['kasra'], apporte: ['v:kasra'] },
  { id: '2.3', module: 2, titre: 'La damma', sousTitre: 'بُ  « bou »', syllabes: ['damma'], apporte: ['v:damma'] },
  { id: '2.4', module: 2, titre: 'Le soukoun', sousTitre: 'أَبۡ  « ab »', syllabes: ['sukun'], apporte: ['v:sukun'] },
  { id: '2.5', module: 2, titre: 'Les voyelles longues', sousTitre: 'بَا بِي بُو', syllabes: ['long'], apporte: ['v:madd'] },
  { id: '2.6', module: 2, titre: 'Le tanwin', sousTitre: 'بً بٍ بٌ', syllabes: ['tanwin'], apporte: ['v:tanwin'] },
  { id: '2.7', module: 2, titre: 'La shadda', sousTitre: 'رَبِّ  la lettre doublée', apporte: ['v:shadda'] },
  { id: '2.8', module: 2, titre: 'La hamza', sousTitre: 'ء أ إ ؤ ئ', apporte: ['l:ء'] },
  { id: '2.9', module: 2, titre: 'Ta marbouta et alif maqsoura', sousTitre: 'ة ى', apporte: ['l:ة', 'l:ى'] },
  { id: '2.10', module: 2, titre: 'Le petit alif', sousTitre: 'ذَٰلِكَ  « dhâlika »', apporte: ['v:alif-suscrit'] },
  { id: '2.11', module: 2, titre: 'Alif wasla et lam solaire', sousTitre: 'ٱلشَّمۡسِ  « ach-chamsi »', apporte: ['v:wasla', 'v:lam-solaire'] },
  { id: '2.12', module: 2, titre: 'Lettres muettes ou fondues', sousTitre: 'قَالُواْ · مِن رَّبِّ', apporte: ['v:muet', 'v:sans-signe'] },
  { id: '2.13', module: 2, titre: 'La madda et les petites lettres', sousTitre: 'جَآءَ · بِهِۦ · لَهُۥ', apporte: ['v:madda', 'v:petits'] },
  { id: '2.14', module: 2, titre: 'Tanwin décalé et petit mim', sousTitre: 'هُدٗى · مِنۢ بَعۡدِ', apporte: ['v:tanwin-decale', 'v:iqlab'] },
];

/** Compétences acquises une fois toutes les leçons jusqu'à `id` (inclus) terminées. */
export function acquisesJusqua(id: string): Set<string> {
  const k = new Set<string>();
  for (const l of LECONS) { l.apporte.forEach(x => k.add(x)); if (l.id === id) break; }
  return k;
}

export function lisible(comp: string[], acquis: Set<string>): boolean {
  return comp.every(c => acquis.has(c));
}
