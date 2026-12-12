// Parcours automatique de l'app (mobile) : diagnostic, accueil, leçons. Rapporte les erreurs et prend des captures.
// Usage : node scripts/parcours-test.mjs [url] [dossierCaptures]
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('C:/Users/Shadow/.claude/econome/outils/package.json');
const { chromium } = require('playwright-core');
const URL = process.argv[2] || 'http://localhost:4173/';
const DIR = process.argv[3] || 'C:/Users/Shadow/AppData/Local/Temp/iqra-captures';
fs.mkdirSync(DIR, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage();
const erreurs = [];
p.on('pageerror', e => erreurs.push('exception: ' + e.message));
p.on('console', m => { if (m.type() === 'error') erreurs.push('console: ' + m.text()); });
const cap = async n => p.screenshot({ path: `${DIR}/${n}.png` });
const etape = async () => p.evaluate(() => {
  const q = document.querySelector('.consigne')?.textContent || document.querySelector('h2')?.textContent || '';
  const opts = [...document.querySelectorAll('.option')].length;
  return { q, opts, btn: [...document.querySelectorAll('.pied .btn, .notes .btn')].map(b => b.textContent) };
});
await p.goto(URL); await p.waitForTimeout(800);
await p.getByText('Faire le test').click(); await p.waitForTimeout(300);
let n = 0, vus = new Set();
// diagnostic : réponses justes pour les lettres sauf 4, au hasard ensuite
while (n++ < 80) {
  const e = await etape();
  if (!e.opts) break;
  const type = e.q.slice(0, 22);
  if (!vus.has(type)) { vus.add(type); await cap('diag-' + vus.size); }
  const juste = await p.evaluate(() => { const s = document.querySelector('.scene .ar')?.textContent || ''; return s; });
  // choisir la 1re option (hasard) – on ne connaît pas la bonne réponse côté test
  await p.locator('.option').nth(n % 4 === 0 ? 1 : 0).click();
  if (await p.locator('.option-son').count()) { if (!vus.has('son-choisi')) { vus.add('son-choisi'); await cap('diag-son-choisi'); } await p.getByText('Valider').click(); }
  await p.waitForTimeout(320);
}
await cap('diag-bilan'); console.log('bilan diag :', (await p.locator('.bilan').innerText()).replace(/\n+/g, ' | '));
await p.getByText('C’est parti').click(); await p.waitForTimeout(400);
await cap('jour');
await p.getByText('Parcours', { exact: true }).last().click(); await p.waitForTimeout(300); await cap('parcours');
// leçons à tester
for (const id of (process.env.LECONS || '1.2,1.7,2.1,2.5,2.11').split(',')) {
  await p.locator('.onglets button', { hasText: 'Parcours' }).click(); await p.waitForTimeout(250);
  await p.locator('section').nth(+id.split('.')[0] - 1).locator('.rangee').nth(+id.split('.')[1] - 1).click(); await p.waitForTimeout(400);
  const types = new Set(); let k = 0;
  while (k++ < 60) {
    const e = await etape();
    const t = await p.evaluate(() => document.querySelector('.fiche') ? 'fiche' : document.querySelector('.notion') ? 'notion' : document.querySelector('.notes, .btn-plein')?.textContent?.includes('J’ai lu') ? 'lecture' : document.querySelector('.option') ? 'qcm' : document.querySelector('.bilan') ? 'bilan' : '?');
    const sous = t === 'qcm' ? e.q.slice(0, 18) : t;
    if (!types.has(sous)) { types.add(sous); await cap(`l${id}-${types.size}-${t}`); }
    if (t === 'bilan') { await p.getByText('Terminer').click(); break; }
    if (t === 'fiche' || t === 'notion') { await p.locator('.pied .btn').click(); }
    else if (t === 'lecture') { await p.getByText('J’ai lu').click(); await p.waitForTimeout(150); if (!types.has('lect2')) { types.add('lect2'); await cap(`l${id}-lecture-revele`); } await p.locator('.n-juste').click(); }
    else if (t === 'qcm') { await p.locator('.option').first().click(); if (await p.locator('.option-son').count()) await p.getByText('Valider').click(); await p.waitForTimeout(150); if (!types.has('retour')) { types.add('retour'); await cap(`l${id}-qcm-retour`); } await p.locator('.feuille .btn').click(); }
    else { console.log('état inconnu', e); break; }
    await p.waitForTimeout(120);
  }
  console.log(`leçon ${id} : ${k} écrans, types ${[...types].join(', ')}`);
  await p.waitForTimeout(300);
}
await p.locator('.onglets button', { hasText: 'Progrès' }).click(); await p.waitForTimeout(300); await cap('progres');
await p.locator('.onglets button', { hasText: 'Aujourd' }).click(); await p.waitForTimeout(300); await cap('jour-fin');
const etat = await p.evaluate(() => JSON.parse(localStorage.getItem('iqra.v1')));
console.log('faites', etat.faites.join(' '), '· cartes', Object.keys(etat.cartes).length, '· série', etat.serie.n);
console.log(erreurs.length ? 'ERREURS :\n' + [...new Set(erreurs)].join('\n') : 'aucune erreur');
await b.close();
