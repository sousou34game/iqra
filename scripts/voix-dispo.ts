// Liste les voix dont tous les clips sont présents (public/audio/<voix>/) → src/data/voix-dispo.json
import fs from 'node:fs';
const n = fs.readdirSync('public/audio/l').length;
const dispo = fs.readdirSync('public/audio').filter(d => fs.statSync('public/audio/' + d).isDirectory() && fs.readdirSync('public/audio/' + d).filter(f => f.endsWith('.mp3')).length >= n);
fs.writeFileSync('src/data/voix-dispo.json', JSON.stringify(dispo));
console.log('voix disponibles :', dispo.join(', '));
