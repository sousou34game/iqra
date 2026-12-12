// Télécharge le Coran complet (texte uthmani, tajwid, mots, timings audio) depuis l'API Quran.com.
// Usage : node scripts/fetch-quran.mjs   → data/raw/ch001.json … ch114.json + chapters.json
import fs from 'node:fs/promises';
const API = 'https://api.quran.com/api/v4';
const OUT = new URL('../data/raw/', import.meta.url);
const RECITERS = [12, 7]; // 12 = Husary Muallim, 7 = Afasy
await fs.mkdir(OUT, { recursive: true });

async function get(url, tries = 4) {
  for (let i = 0; ; i++) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(r.status + ' ' + url);
      return await r.json();
    } catch (e) {
      if (i >= tries) throw e;
      await new Promise(r => setTimeout(r, 1000 * (i + 1)));
    }
  }
}

const chapters = (await get(`${API}/chapters?language=fr`)).chapters;
await fs.writeFile(new URL('chapters.json', OUT), JSON.stringify(chapters));

async function chapter(n) {
  const file = new URL(`ch${String(n).padStart(3, '0')}.json`, OUT);
  try { await fs.access(file); return; } catch {}
  const verses = [];
  for (let page = 1; ; page++) {
    const d = await get(`${API}/verses/by_chapter/${n}?words=true&per_page=50&page=${page}` +
      `&word_fields=text_uthmani,text_qpc_hafs,location,char_type_name,audio_url&fields=text_uthmani,text_uthmani_tajweed,text_qpc_hafs`);
    verses.push(...d.verses);
    if (!d.pagination.next_page) break;
  }
  const audio = {};
  for (const id of RECITERS) {
    audio[id] = [];
    for (let page = 1; ; page++) {
      const d = await get(`${API}/recitations/${id}/by_chapter/${n}?fields=segments&per_page=50&page=${page}`);
      audio[id].push(...d.audio_files);
      if (!d.pagination.next_page) break;
    }
  }
  await fs.writeFile(file, JSON.stringify({ chapter: n, verses, audio }));
  process.stdout.write(n + ' ');
}

const queue = Array.from({ length: 114 }, (_, i) => i + 1);
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) await chapter(queue.shift()); }));
console.log('\nOK');
