# Iqra

Application web (PWA, hors ligne) pour apprendre à lire le Coran couramment : lettres, signes, mots, versets, tajwīd.

- En ligne : https://sousou34game.github.io/iqra/ (sur iPhone : Partager → « Sur l’écran d’accueil »)
- Publier : `sh scripts/publier.sh` (branche gh-pages)
- Développement : `npm install`, `npm run dev` ; test complet : `npm run build && npm run preview` puis `node scripts/parcours-test.mjs`
- Données du Coran : `node scripts/fetch-quran.mjs` puis `npm run data`
- Voix des lettres : générées avec OmniVoice (`scripts/jobs-voix.ts`), une par dossier `public/audio/<voix>/`

Le texte et les récitations viennent de Quran.com (police KFGQPC). La progression reste sur l’appareil.
