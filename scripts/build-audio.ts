// Génère l'audio des noms de lettres et des syllabes (voix neuronale ar-SA via edge-tts + ffmpeg).
// Les voyelles longues sont allongées (≈ 2 temps) pour bien entendre la différence court / long.
// Usage : node scripts/build-audio.ts [--force]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { TOUTES, LETTRES, syllabes } from '../src/data/lettres.ts';

const OUT = 'public/audio/l/';
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'iqra-tts-'));
const FORCE = process.argv.includes('--force');
const VOIX = 'ar-SA-HamedNeural';
fs.mkdirSync(OUT, { recursive: true });

type Job = { texte: string; fichier: string; long: boolean };
const jobs: Job[] = [];
for (const l of TOUTES) jobs.push({ texte: l.ar, fichier: `${l.c.codePointAt(0)!.toString(16)}-nom`, long: false });
for (const l of LETTRES) for (const type of ['fatha', 'kasra', 'damma', 'sukun', 'long', 'tanwin'])
  for (const s of syllabes(l.c, type)) jobs.push({ texte: s.t, fichier: s.audio, long: type === 'long' });

const tts = (t: string) => t.replace(/\u06E1/g, '\u0652'); // sukūn KFGQPC → sukūn standard

let fait = 0;
async function traiter(j: Job) {
  const dest = OUT + j.fichier + '.mp3';
  if (!FORCE && fs.existsSync(dest)) return;
  const brut = path.join(TMP, j.fichier + '.mp3');
  execFileSync('edge-tts', ['--voice', VOIX, '--rate=-25%', '--text', tts(j.texte), '--write-media', brut], { stdio: 'ignore' });
  const log = (await import('node:child_process')).spawnSync('ffmpeg', ['-hide_banner', '-i', brut, '-af', 'silencedetect=n=-40dB:d=0.08', '-f', 'null', '-'], { encoding: 'utf8' }).stderr;
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]);
  const d = Math.max(0, (ends[0] ?? 0) - 0.04);
  const f = (starts.find(s => s > d + 0.1) ?? d + 0.6) + 0.06;
  const filtre = j.long
    // attaque de la consonne intacte, voyelle ralentie ×1,9 (hauteur conservée)
    ? `[0:a]atrim=${d}:${d + 0.09},asetpts=PTS-STARTPTS[a];[0:a]atrim=${d + 0.09}:${f},asetpts=PTS-STARTPTS,atempo=0.53[b];[a][b]concat=n=2:v=0:a=1,afade=t=out:st=${(0.09 + (f - d - 0.09) / 0.53 - 0.06).toFixed(3)}:d=0.06[o]`
    : `[0:a]atrim=${d}:${f},asetpts=PTS-STARTPTS,afade=t=out:st=${(f - d - 0.05).toFixed(3)}:d=0.05[o]`;
  execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', brut, '-filter_complex', filtre, '-map', '[o]', '-ac', '1', '-b:a', '48k', dest]);
  fait++;
}

const file = [...jobs];
await Promise.all(Array.from({ length: 6 }, async () => { while (file.length) { const j = file.shift()!; try { await traiter(j); } catch (e) { console.error('échec', j.fichier, j.texte, String(e).slice(0, 200)); } } }));
console.log(`${jobs.length} clips (${fait} générés) dans ${OUT}`);
