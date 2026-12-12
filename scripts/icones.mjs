// Génère les icônes PNG de l'app (logo ٱقۡرَأۡ en police KFGQPC) avec Chrome headless.
// Usage : node scripts/icones.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('C:/Users/Shadow/.claude/econome/outils/package.json');
const { chromium } = require('playwright-core');
const font = fs.readFileSync('src/assets/UthmanicHafs.woff2').toString('base64');
const html = (taille, marge) => `<!doctype html><style>
@font-face{font-family:H;src:url(data:font/woff2;base64,${font})}
html,body{margin:0;width:${taille}px;height:${taille}px}
body{display:grid;place-items:center;background:radial-gradient(circle at 30% 20%,#14946c,#0a5c43 75%)}
span{font-family:H;color:#fff;font-size:${taille * marge}px;line-height:1;transform:translateY(-${taille * 0.04}px);
text-shadow:0 ${taille * 0.01}px ${taille * 0.03}px rgba(0,0,0,.25)}
</style><span dir=rtl>ٱقۡرَأۡ</span>`;
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage();
for (const [nom, t, m] of [['pwa-512.png', 512, 0.36], ['pwa-192.png', 192, 0.36], ['apple-touch-icon.png', 180, 0.36], ['favicon.png', 64, 0.42]]) {
  await page.setViewportSize({ width: t, height: t });
  await page.setContent(html(t, m));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: 'public/' + nom });
}
await browser.close();
console.log('icônes OK');
