import { readFile, writeFile, mkdir } from 'node:fs/promises';

const src = process.argv[2] || 'quran.json';
const out = process.argv[3] || 'apidata/v1/surah';

const json = JSON.parse(await readFile(src, 'utf8'));
const surahs = (json.data && json.data.surahs) || json.surahs || json;

await mkdir(out, { recursive: true });

for (let i = 0; i < surahs.length; i++) {
  const s = surahs[i];
  const n = s.number || i + 1;
  const body = {
    api: 'Al-Fath API',
    version: 'v1',
    resource: 'surah',
    data: { number: n, name: s.name, count: (s.ayahs || []).length, ayahs: s.ayahs }
  };
  await writeFile(`${out}/${n}.json`, JSON.stringify(body));
}

console.log(`done: ${surahs.length} surahs -> ${out}`);
