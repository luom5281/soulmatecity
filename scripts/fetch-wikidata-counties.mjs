import fs from 'node:fs/promises';

const areas = JSON.parse(await fs.readFile('work/data/raw/areas.json', 'utf8'));
const output = 'scripts/wikidata-county.json';
const existing = await fs.readFile(output, 'utf8').then(JSON.parse).catch(() => ({}));
const result = { ...existing };
const formatCode = (code) => `${code.slice(0, 2)} ${code.slice(2, 4)} ${code.slice(4, 6)}`;
const pending = areas.filter((area) => !result[area.code]);
const BATCH_SIZE = 80;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parsePoint(value) {
  const match = /Point\(([-\d.]+) ([-\d.]+)\)/.exec(value ?? '');
  return match ? { longitude: Number(match[1]), latitude: Number(match[2]) } : {};
}

for (let start = 0; start < pending.length; start += BATCH_SIZE) {
  const batch = pending.slice(start, start + BATCH_SIZE);
  const values = batch.map((area) => `"${formatCode(area.code)}"`).join(' ');
  const query = `SELECT ?code ?item ?itemLabel ?description ?population ?area ?elevation ?coord ?adminLabel ?image ?website WHERE {
    VALUES ?code { ${values} }
    ?item wdt:P442 ?code.
    OPTIONAL { ?item wdt:P1082 ?population. }
    OPTIONAL { ?item wdt:P2046 ?area. }
    OPTIONAL { ?item wdt:P2041 ?elevation. }
    OPTIONAL { ?item wdt:P625 ?coord. }
    OPTIONAL { ?item wdt:P131 ?admin. }
    OPTIONAL { ?item wdt:P18 ?image. }
    OPTIONAL { ?item wdt:P856 ?website. }
    SERVICE wikibase:label { bd:serviceParam wikibase:language "zh-hans,zh-cn,zh,en". }
  }`;
  const url = `https://query.wikidata.org/sparql?format=json&query=${encodeURIComponent(query)}`;
  let payload;
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': 'SoulmateCity/1.0 (personal static site)' },
        signal: AbortSignal.timeout(120_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      payload = await response.json();
      break;
    } catch (error) {
      if (attempt === 2) console.warn(`批次 ${batch[0].code} 失败：${error.message}`);
      else await sleep(1500);
    }
  }
  if (!payload) continue;

  const grouped = new Map();
  for (const binding of payload.results?.bindings ?? []) {
    const code = binding.code.value;
    if (!grouped.has(code)) grouped.set(code, []);
    grouped.get(code).push(binding);
  }

  for (const finalCode of grouped.keys()) {
    const rows = grouped.get(finalCode);
    const code = finalCode.replaceAll(' ', '');
    const first = rows[0];
    const populations = rows.map((row) => Number(row.population?.value)).filter(Number.isFinite);
    const elevations = rows.map((row) => Number(row.elevation?.value)).filter(Number.isFinite);
    const areas = rows.map((row) => Number(row.area?.value)).filter(Number.isFinite);
    const coordinates = rows.map((row) => parsePoint(row.coord?.value)).filter((point) => Number.isFinite(point.latitude));
    result[code] = {
      qid: (first.item.value.split('/').at(-1) ?? '').replace('Q', ''),
      label: first.itemLabel?.value ?? '',
      description: first.description?.value ?? '',
      population: populations.length ? Math.max(...populations) : undefined,
      area: areas.length ? Math.max(...areas) : undefined,
      elevation: elevations.length ? elevations[0] : undefined,
      latitude: coordinates[0]?.latitude,
      longitude: coordinates[0]?.longitude,
      admin: first.adminLabel?.value ?? '',
      image: first.image?.value ?? '',
      website: first.website?.value ?? '',
      wikidataUrl: first.item.value,
    };
  }

  await fs.writeFile(output, JSON.stringify(result, null, 2), 'utf8');
  console.log(`已查询 ${Math.min(start + BATCH_SIZE, pending.length)} / ${pending.length}`);
  await sleep(700);
}

await fs.writeFile(output, JSON.stringify(result, null, 2), 'utf8');
console.log(`县级 Wikidata 记录 ${Object.keys(result).length} / ${areas.length}`);

