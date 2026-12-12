#!/bin/sh
# Construit l'app et la publie sur GitHub Pages (branche gh-pages).
set -e
cd "$(dirname "$0")/.."
npm run build
rm -rf .publier && cp -r dist .publier && touch .publier/.nojekyll
cd .publier
git init -q -b gh-pages
git add -A
git -c core.autocrlf=false commit -qm "Publication $(date +%F_%T)"
git push -q -f https://github.com/sousou34game/iqra.git gh-pages
cd .. && rm -rf .publier
echo "Publié : https://sousou34game.github.io/iqra/"
