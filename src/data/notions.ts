// Explications courtes de chaque leçon (affichées en début de leçon).
// `exemples` : écrits ici à la main ; les leçons y ajoutent de vrais mots du Coran choisis automatiquement.
export type Notion = { texte: string[]; encadre?: string; exemples?: { ar: string; tr: string; audio?: string }[] };

export const NOTIONS: Record<string, Notion> = {
  '1.7': { texte: [
    'Certaines lettres n’existent pas en français et se ressemblent à l’oreille. Une mauvaise lettre peut changer le sens d’un mot.',
    'Écoute chaque paire plusieurs fois, puis reconnais-la à l’oreille. Ne lis pas l’arabe comme du français : ح n’est pas ه, et ق n’est pas ك.',
  ] },
  '1.8': { texte: [
    'Une lettre change de forme selon sa place dans le mot : seule, au début, au milieu ou à la fin. Le squelette et les points restent les mêmes.',
    'Six lettres ne s’attachent jamais à la suivante : ا د ذ ر ز و. Après elles, la lettre suivante reprend sa forme de début, même au milieu d’un mot.',
  ], encadre: 'ا د ذ ر ز و' },
  '1.9': { texte: [
    'Au début de 29 sourates, des lettres sont écrites seules, sans voyelles. On les lit par leur nom.',
    'La petite vague au-dessus (ـٓ) indique qu’il faut allonger longtemps : الٓمٓ se lit « alif · lâââm · mîîîm ».',
  ] },
  '2.1': { texte: [
    'La fatha est un petit trait au-dessus de la lettre. Elle ajoute le son « a ».',
    'Lis la lettre et sa voyelle d’un seul coup : بَ se dit « ba », pas « b… a ». C’est ce réflexe qui rend la lecture fluide.',
  ], exemples: [{ ar: 'بَ', tr: 'ba', audio: '628-fatha' }, { ar: 'كَ', tr: 'ka', audio: '643-fatha' }, { ar: 'خَلَقَ', tr: 'khalaqa' }] },
  '2.2': { texte: [
    'La kasra est un petit trait sous la lettre. Elle ajoute le son « i ».',
  ], exemples: [{ ar: 'بِ', tr: 'bi', audio: '628-kasra' }, { ar: 'مِ', tr: 'mi', audio: '645-kasra' }] },
  '2.3': { texte: [
    'La damma est un petit waw au-dessus de la lettre. Elle ajoute le son « ou ».',
  ], exemples: [{ ar: 'بُ', tr: 'bou', audio: '628-damma' }, { ar: 'هُ', tr: 'hou', audio: '647-damma' }] },
  '2.4': { texte: [
    'Le soukoun (ـۡ) indique que la lettre n’a pas de voyelle. Elle se colle à la syllabe d’avant pour la fermer.',
    'أَبۡ se lit « ab » et مِنۡ se lit « min ». Coupe les mots en syllabes : قُلۡ = « qoul ».',
  ], exemples: [{ ar: 'أَبۡ', tr: 'ab', audio: '628-sukun' }, { ar: 'أَمۡ', tr: 'am', audio: '645-sukun' }] },
  '2.5': { texte: [
    'Une voyelle courte dure 1 temps, une voyelle longue en dure 2. C’est la clé d’une lecture juste.',
    'Alif après une fatha donne « â » long, ya après une kasra donne « î » long, et waw après une damma donne « oû » long. Ces lettres n’ont alors pas de voyelle à elles.',
  ], exemples: [{ ar: 'بَا', tr: 'bâ', audio: '628-aa' }, { ar: 'بِي', tr: 'bî', audio: '628-ii' }, { ar: 'بُو', tr: 'boû', audio: '628-uu' }] },
  '2.6': { texte: [
    'Le tanwin, c’est la voyelle doublée : on ajoute un « n » à la fin du mot. بٗا = « ban », بٍ = « bin », بٌ = « boun ».',
    'Avec le tanwin « an », un alif est écrit après. Il ne se prononce pas quand on continue : il donne « â » seulement à l’arrêt.',
  ], exemples: [{ ar: 'بٗا', tr: 'ban', audio: '628-an' }, { ar: 'بٍ', tr: 'bin', audio: '628-in' }, { ar: 'بٌ', tr: 'boun', audio: '628-un' }] },
  '2.7': { texte: [
    'La shadda (ـّ) double la lettre : on l’appuie, comme si elle était écrite deux fois. La première fois sans voyelle, la seconde avec.',
    'رَبِّ se lit « rab‑bi », et إِنَّ se lit « in‑na ».',
  ], exemples: [{ ar: 'رَبِّ', tr: 'rab‑bi' }, { ar: 'إِنَّ', tr: 'in‑na' }, { ar: 'ثُمَّ', tr: 'thoum‑ma' }] },
  '2.8': { texte: [
    'La hamza (ء) est un coup de glotte : une petite coupure nette de la voix. Elle porte sa voyelle comme n’importe quelle lettre.',
    'Elle s’écrit seule (ء) ou posée sur un support : أ إ ؤ ئ. Le support ne se prononce pas, seule compte la hamza et sa voyelle : أَ « a », إِ « i », أُ « ou ».',
  ], exemples: [{ ar: 'أَنتُمۡ', tr: 'antoum' }, { ar: 'يُؤۡمِنُونَ', tr: 'you’minoûna' }, { ar: 'ءَامَنُواْ', tr: '’âmanoû' }] },
  '2.9': { texte: [
    'La ta marbouta (ة) termine souvent un mot. Elle se lit « t » quand on enchaîne et « h » quand on s’arrête.',
    'L’alif maqsoura (ى) est un ya sans points en fin de mot. Il se lit « â », comme un alif.',
    'Attention : dans le Coran, le vrai ya s’écrit lui aussi sans points en fin de mot. Le repère est la voyelle d’avant : après une kasra on lit « î » (فِي = « fî »), après une fatha on lit « â » (عَلَى = « ‘alâ »).',
  ], exemples: [{ ar: 'رَحۡمَةٗ', tr: 'rahmatan' }, { ar: 'فِي', tr: 'fî' }, { ar: 'عَلَى', tr: '‘alâ' }] },
  '2.10': { texte: [
    'Le petit alif (ـٰ), posé au-dessus d’une lettre, remplace un alif long : on allonge en « â ».',
    'ذَٰلِكَ se lit « dhâlika ». On le trouve souvent sur un alif maqsoura : عَلَىٰ = « ‘alâ ».',
  ], exemples: [{ ar: 'ذَٰلِكَ', tr: 'dhâlika' }, { ar: 'عَلَىٰ', tr: '‘alâ' }, { ar: 'مُوسَىٰ', tr: 'moûsâ' }, { ar: 'ٱلرَّحۡمَٰنِ', tr: 'ar‑rahmâni' }] },
  '2.11': { texte: [
    'L’alif wasla (ٱ) ne se prononce pas quand on enchaîne avec le mot d’avant. En début de lecture, on dit « a » devant ٱلۡ.',
    'Quand ٱل est suivi d’une lettre « solaire » portant une shadda, le lam ne se prononce pas : ٱلشَّمۡسِ = « ach‑chamsi ». Devant une lettre « lunaire », le lam a un soukoun et se prononce : ٱلۡقَمَرِ = « al‑qamari ».',
    'Les 14 lettres solaires :',
  ], exemples: [{ ar: 'ٱلشَّمۡسَ', tr: 'ach‑chamsa · lam solaire' }, { ar: 'ٱلۡقَمَرَ', tr: 'al‑qamara · lam lunaire' }, { ar: 'ٱلنَّاسِ', tr: 'an‑nâsi' }, { ar: 'ٱللَّهِ', tr: 'allâhi' }], encadre: 'ت ث د ذ ر ز س ش ص ض ط ظ ل ن' },
  '2.12': { texte: [
    'Le petit rond posé sur une lettre indique qu’elle ne se prononce jamais : قَالُواْ = « qâloû ». Le petit rectangle (ـ۠) indique qu’elle se prononce seulement à l’arrêt : أَنَا۠ = « ana ».',
    'Une lettre sans aucun signe (ni voyelle ni soukoun) se fond dans la lettre suivante : مِن رَّبِّهِمۡ = « mir‑rabbihim ». Seul, le mot مِن se lit simplement « min ».',
  ], exemples: [{ ar: 'قَالُواْ', tr: 'qâloû' }, { ar: 'أَنَا۠', tr: 'ana' }, { ar: 'مِن', tr: 'min' }] },
  '2.13': { texte: [
    'La madda (ـٓ) au-dessus d’une voyelle longue indique qu’il faut l’allonger encore, sur 4 à 5 temps : جَآءَ = « djââ’a ».',
    'Le petit waw (ـۥ) et le petit ya (ـۦ) après un ha allongent sa voyelle : لَهُۥ = « lahoû », بِهِۦ = « bihî ».',
  ], exemples: [{ ar: 'جَآءَ', tr: 'djââ’a' }, { ar: 'لَهُۥ', tr: 'lahoû' }, { ar: 'بِهِۦ', tr: 'bihî' }, { ar: 'ٱلسَّمَآءِ', tr: 'as‑samââ’i' }] },
  '2.14': { texte: [
    'Dans le mushaf de Médine, le tanwin est parfois écrit décalé (ـٗ ـٖ ـٞ). Cela signifie que le « n » se fond ou se nasalise avec la lettre suivante. Seul, le mot se lit normalement : هُدٗى = « houdan ».',
    'Le petit mim (ـۢ) remplace le « n » par un « m » : مِنۢ بَعۡدِ = « mim ba‘di ».',
  ], exemples: [{ ar: 'هُدٗى', tr: 'houdan' }, { ar: 'مِنۢ', tr: 'min → mim' }, { ar: 'عَذَابٌ', tr: '‘adhâboun' }] },
};
