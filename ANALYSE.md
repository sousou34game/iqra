# Iqra (اقرأ) : apprendre à lire le Coran couramment

> Analyse et plan du projet. Pas encore de code.
> Nom provisoire : *Iqra*, « Lis », le premier mot révélé.

---

## 1. Le vrai problème à résoudre

Tu reconnais environ 80 % des lettres, mais tu ne lis pas encore couramment. Ce n'est donc pas un problème d'alphabet. C'est un problème de **décodage automatique**. Pour lire couramment, il faut que plusieurs étapes deviennent des réflexes :

1. reconnaître la lettre **dans sa forme liée** (début, milieu, fin), pas seulement isolée ;
2. lire la **voyelle** en même temps que la lettre (بَ = « ba » d'un coup, sans passer par « b » puis « a ») ;
3. voir les **syllabes** d'un mot (بِسْ‑مِ) au lieu de le lire lettre par lettre ;
4. connaître les **particularités de l'écriture du Coran** (écriture uthmani) : petit alif ٰ, alif wasla ٱ, lettres écrites mais non prononcées, signes d'arrêt. Sans elles, on bloque sur des mots qu'on « sait » pourtant lire.

L'app doit donc entraîner **la vitesse et l'automatisme**, pas seulement la connaissance. Elle mesure et fait progresser un temps de lecture, comme une app de sport mesure une allure.

**Périmètre** : uniquement les lettres, mots et versets du Coran, en lecture Hafs ʿan ʿĀṣim (celle des mushafs les plus répandus en France). Aucun vocabulaire arabe extérieur au Coran.

---

## 2. Les idées clés de l'app

| Idée | Ce que ça change pour toi |
|---|---|
| **Moteur de compétences** | Chaque mot et chaque verset du Coran est analysé automatiquement : lettres, voyelles et signes qu'il contient. L'app ne te propose **que ce que tu sais déjà lire**, puis débloque la suite toute seule. |
| **Le Coran comme seul manuel** | Les mots d'exercice viennent du texte coranique, classés par fréquence. Tu t'entraînes d'abord sur ceux que tu croiseras le plus (الله، مِنْ، فِي، الَّذِينَ، قَالَ…). |
| **Révision espacée** | Ce que tu rates revient demain, ce que tu maîtrises revient dans deux semaines. Ça fonctionne comme Anki, mais sans aucun réglage à faire. |
| **Lecture chronométrée** | Tu lis à voix haute, tu touches l'écran quand tu as fini, puis tu écoutes le récitateur et tu notes ta lecture. Ton temps de lecture par mot baisse d'une semaine à l'autre, et un graphique le montre. |
| **Audio partout** | Chaque lettre, syllabe, mot et verset s'écoute en un toucher. Le récitateur par défaut est al‑Ḥuṣarī en lecture *muʿallim* (lente, faite pour apprendre). |
| **Translittération en béquille** | Elle est cachée par défaut et ne s'affiche qu'à la demande, puis disparaît au fil des niveaux. Sinon on lit le français au lieu de l'arabe. |
| **Sessions courtes** | 10 à 15 minutes par jour, avec une série de jours (streak), dans un style sobre façon Apple. Une seule chose à l'écran à la fois. |

---

## 3. Sommaire pédagogique

### Module 0 : diagnostic (≈ 10 min, une seule fois)
- Test rapide des 28 lettres et de leurs formes pour trouver **tes 20 % manquants**.
- Lecture chronométrée de quelques mots pour mesurer ton point de départ.
- L'app te place directement au bon niveau et ne te refait pas tout depuis zéro.

### Module 1 : les lettres (consolidation)
1. **Les 28 lettres par familles de forme** (même tracé, points différents) : ب ت ث ن ي · ج ح خ · د ذ · ر ز · س ش · ص ض · ط ظ · ع غ · ف ق · ك ل م ه و ا
2. **Les sons difficiles pour un francophone**, travaillés par paires à l'oreille : ح/ه · ع/ء · ق/ك · خ/غ · ص/س · ض/د · ط/ت · ظ/ذ/ز · ث/س
3. **Les 4 formes de chaque lettre** (isolée, début, milieu, fin) et les 6 lettres qui ne s'attachent pas à la suivante : ا د ذ ر ز و
4. **Les liaisons de la police du Coran** : لا, les lettres empilées (مح، لم، بج…), qui changent beaucoup l'aspect d'un mot
5. **Les lettres isolées des sourates** : الٓمٓ، كٓهيعٓصٓ, lues par le nom des lettres

### Module 2 : voyelles et signes (lecture syllabique)
1. Fatḥa, kasra, ḍamma : بَ بِ بُ
2. Tanwīn : بً بٍ بٌ
3. Sukūn et syllabes fermées : بَبْ
4. **Voyelles longues** (madd naturel) : بَا بِي بُو. La différence entre court et long est essentielle pour lire couramment.
5. **Alif, yā' et wāw suscrits**, propres au Coran : ذَٰلِكَ، ٱلرَّحْمَٰنِ
6. Shadda : رَبِّ
7. La hamza et ses supports : أ إ ؤ ئ ء, et la madda آ
8. **Ce qui s'écrit mais ne se prononce pas** : alif wasla ٱ, alif après le wāw du pluriel (قَالُوا), lām solaire ou lunaire (ٱلشَّمْس / ٱلْقَمَر)
9. Tā' marbūṭa ة et alif maqṣūra ى

### Module 3 : les mots du Coran
- Tous les exercices utilisent de vrais mots du Coran, choisis automatiquement selon **ce que tu sais lire** et **leur fréquence**.
- **Découpage visuel** : le mot s'affiche syllabe par syllabe, puis en entier.
- **Lecture éclair** : le mot apparaît une seconde, tu le lis, puis tu vérifies avec l'audio.
- **Mots pièges** : paires très proches (عَلِمَ / عَمِلَ, قَالَ / قُلْ).
- **Objectif chiffré** : les 300 mots les plus fréquents lus sans hésitation.

### Module 4 : les versets
- **Ordre conseillé** : al‑Fātiḥa, puis les courtes sourates de Juz ʿAmma. L'app les classe par **score de difficulté calculé** et tu peux aussi choisir librement.
- **Lire à la jonction de deux mots** (*waṣl*) : بِسْمِ ٱللَّهِ, où l'alif wasla tombe.
- **Lire en fin de verset** (*waqf* de base) : la dernière voyelle tombe et le tanwīn fatḥa devient « a ». Puis les **signes de pause** ۚ ۖ ۗ ۘ ۛ.
- **Modes de lecture** :
  - *Karaoké* : le récitateur lit et chaque mot s'allume au fil de l'audio ;
  - *Écho* : tu répètes après lui, verset par verset ;
  - *Seul d'abord* : tu lis et tu t'enregistres, puis tu compares ta voix avec la sienne ;
  - *Mushaf libre* : tu lis n'importe quelle page et touches un mot pour l'entendre.

### Module 5 : le tajwīd
1. Les points d'articulation (*makhārij*) et les qualités des lettres (*ṣifāt*), en version courte et pratique
2. Nūn sākina et tanwīn : iẓhār, idghām (avec et sans ghunna), iqlāb, ikhfā'
3. Mīm sākina : ikhfā' shafawī, idghām shafawī, iẓhār shafawī
4. La ghunna : نّ مّ
5. La qalqala : ق ط ب ج د
6. Les madd : naturel, muttaṣil, munfaṣil, lāzim, ʿāriḍ li‑s‑sukūn, līn, badal, ṣila
7. Tafkhīm et tarqīq : lettres emphatiques, le rā', le lām de « Allah »
8. Arrêt et reprise (*waqf* et *ibtidā'*) en détail
- **Texte coloré selon les règles de tajwīd** (code couleur classique), avec des exercices du type « trouve la règle dans ce verset », toujours tirés de versets que tu sais déjà lire.

---

## 4. Choix techniques (recommandés)

| Sujet | Choix | Pourquoi |
|---|---|---|
| Type d'app | **PWA** : app web installable sur l'écran d'accueil de l'iPhone, qui marche **hors ligne** | Pas d'App Store, pas de Mac. Contrairement à Mange, **le PC n'a pas besoin de rester allumé**. |
| Code | Vite + React + TypeScript | Rapide et léger, une stack que tu connais déjà |
| Données | Fichiers JSON générés à l'avance + IndexedDB pour ta progression | Pas de serveur ni de compte en V1 |
| Hébergement | Site statique (Hostinger, que tu as déjà, ou Cloudflare Pages) | Gratuit ou presque, toujours en ligne |
| Police | KFGQPC Uthmanic Script Hafs (police du mushaf de Médine) | Le texte ressemble exactement à ton mushaf papier |
| Révision | Algorithme FSRS (celui d'Anki moderne) | Révision optimale, sans réglage de ta part |

**Sources de données envisagées** (licences et contenu à vérifier en phase 0) :
- **Texte uthmani** : Tanzil.net (texte de référence, attribution obligatoire)
- **Mot par mot**, avec l'audio de chaque mot et la translittération : API de Quran.com
- **Texte annoté pour le tajwīd**, qui sert au code couleur : Quran.com ou AlQuran.cloud
- **Audio des versets**, avec les timings mot par mot pour le karaoké : EveryAyah et Quran.com (al‑Ḥuṣarī muʿallim, Mishary al‑ʿAfāsī…)

**Le script de préparation des données** est le cœur technique. Il tourne une seule fois et produit :
- la liste de tous les mots, avec leur fréquence, les compétences qu'ils demandent et un score de difficulté ;
- la liste des versets avec leur difficulté ;
- les règles de tajwīd repérées dans chaque mot.

---

## 5. Risques et points durs

1. **L'audio des lettres et des syllabes isolées** (بَ، بِ، بُو…) : c'est le risque n° 1. L'audio des mots et des versets du Coran existe en libre accès, mais pas toujours celui des syllabes avec la bonne prononciation. Pistes, par ordre de préférence :
   1. des enregistrements libres de Qāʿida Nūrāniyya ;
   2. des syllabes découpées automatiquement dans l'audio mot par mot du Coran ;
   3. une voix de synthèse arabe validée à l'oreille.
2. **Vérifier la prononciation automatiquement** : la reconnaissance vocale arabe standard (Safari) est mauvaise sur le Coran. En V1, tu notes toi‑même ta lecture après avoir comparé ta voix à celle du récitateur. Plus tard, un modèle spécialisé Coran (type Tarteel/Whisper) tournerait sur ton PC Shadow ou sur un serveur.
3. **Affichage de l'arabe sur iPhone** : il faut tester tôt que les petits signes uthmani (ٰ ٱ ۟ ۚ) s'affichent correctement avec la police choisie dans Safari.
4. **Respect du texte** : le texte coranique est affiché **sans aucune modification**. Le découpage en syllabes et la mise en couleur se font par surlignage, jamais en changeant les caractères.

---

## 6. Feuille de route

| Phase | Contenu | Résultat utilisable |
|---|---|---|
| **0. Fondations** | Récupérer et vérifier les données (texte, audio, licences), script de préparation, moteur de compétences, test de la police sur iPhone | Un fichier de données du Coran entièrement analysé |
| **1. MVP Lettres** | Squelette de la PWA, diagnostic, modules 1 et 2, révision espacée, sessions du jour | **Tu peux t'entraîner tous les jours** dès cette phase |
| **2. Mots** | Module 3, lecture chronométrée, courbe de progression | Lecture fluide des mots fréquents |
| **3. Versets** | Module 4, karaoké, écho, enregistrement de ta voix, mushaf libre | Lecture de sourates entières |
| **4. Tajwīd** | Module 5, texte coloré, exercices de repérage | Récitation avec les règles |
| **5. Bonus** | Correction vocale automatique, synchronisation entre appareils, statistiques détaillées | — |

---

## 7. Choix par défaut (à changer si tu veux autre chose)

- Lecture **Hafs ʿan ʿĀṣim**, police du mushaf de Médine
- Récitateur d'apprentissage : **al‑Ḥuṣarī muʿallim**, avec un autre au choix dans les réglages
- **Pas de compte** : la progression reste sur ton téléphone (sauvegarde par export possible)
- **Traduction française d'un mot** : cachée, affichée seulement en touchant le mot (option)
- **Interface en français**, style sobre clair et sombre, pensée d'abord pour le mobile
