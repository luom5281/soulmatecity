import fs from 'node:fs/promises';

const cities = JSON.parse(await fs.readFile('src/data/cities.global.json', 'utf8'));
const ids = cities.map((city) => city.id.replace('global-', ''));
const output = 'scripts/wikidata-global.json';
const result = {};
const BATCH_SIZE = 50;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parsePoint(value) {
  const match = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(value ?? '');
  return match ? { longitude: Number(match[1]), latitude: Number(match[2]) } : {};
}

for (let start = 0; start < ids.length; start += BATCH_SIZE) {
  const values = ids.slice(start, start + BATCH_SIZE).map((id) => `"${id}"`).join(' ');
  const query = `SELECT ?geo ?item ?itemLabel ?population ?area ?coord ?image ?website WHERE {
    VALUES ?geo { ${values} }
    ?item wdt:P1566 ?geo.
    OPTIONAL { ?item wdt:P1082 ?population. }
    OPTIONAL { ?item wdt:P2046 ?area. }
    OPTIONAL { ?item wdt:P625 ?coord. }
    OPTIONAL { ?item wdt:P18 ?image. }
    OPTIONAL { ?item wdt:P856 ?website. }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "zh-hans,zh-cn,zh,en". }
  }`;
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`;
  let payload;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(url, { headers: { 'User-Agent': 'SoulmateCity/1.0 (personal static site)' }, signal: AbortSignal.timeout(120_000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      payload = await response.json();
      break;
    } catch (error) {
      if (attempt === 2) console.warn(`全球批次 ${start} 失败：${error.message}`);
      else await sleep(1200);
    }
  }
  if (!payload) continue;

  const grouped = new Map();
  for (const row of payload.results?.bindings ?? []) {
    const id = row.geo.value;
    if (!grouped.has(id)) grouped.set(id, []);
    grouped.get(id).push(row);
  }
  for (const [geo, rows] of grouped) {
    const first = rows[0];
    const populations = rows.map((row) => Number(row.population?.value)).filter(Number.isFinite);
    const areas = rows.map((row) => Number(row.area?.value)).filter(Number.isFinite);
    const point = rows.map((row) => parsePoint(row.coord?.value)).find((item) => Number.isFinite(item.latitude));
    result[`global-${geo}`] = {
      qid: (first.item.value.split('/').at(-1) ?? '').replace('Q', ''),
      label: first.itemLabel?.value ?? '',
      population: populations.length ? Math.max(...populations) : undefined,
      area: areas.length ? areas[0] : undefined,
      latitude: point?.latitude,
      longitude: point?.longitude,
      image: first.image?.value ?? '',
      website: first.website?.value ?? '',
    };
  }
  console.log(`全球 Wikidata ${Math.min(start + BATCH_SIZE, ids.length)} / ${ids.length}`);
  await sleep(500);
}

await fs.writeFile(output, JSON.stringify(result, null, 2), 'utf8');
console.log(`全球 Wikidata 记录 ${Object.keys(result).length} / ${ids.length}`);
