import fs from 'node:fs/promises';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const SOURCE = 'src/data/cities.cn-county.json';
const TARGET_DIR = 'public/data';
const TARGET = path.join(TARGET_DIR, 'cities.cn-county.runtime.json');
const TARGET_GZIP = `${TARGET}.gz`;
const cities = JSON.parse(await fs.readFile(SOURCE, 'utf8'));
const runtimeKeys = [
  'id', 'name', 'country', 'countryCode', 'admin', 'scope', 'latitude', 'longitude',
  'population', 'area', 'imageUrl', 'imageSourceUrl', 'website', 'wikidataId', 'profileLevel',
  'summary', 'highlights', 'identityTags', 'narrative', 'localProfile', 'census', 'climate', 'features', 'boundary', 'dataQuality',
];
const compact = cities.map((city) => {
  const output = Object.fromEntries(runtimeKeys.filter((key) => city[key] !== undefined).map((key) => [key, city[key]]));
  output.sources = [...new Set(city.sources ?? [])].slice(0, 4);
  if (city.osmEvidence) output.osmEvidence = { objectCount: city.osmEvidence.objectCount ?? 0 };
  return output;
});
await fs.mkdir(TARGET_DIR, { recursive: true });
const payload = JSON.stringify(compact);
const compressed = gzipSync(Buffer.from(payload), { level: 9 });
await fs.writeFile(TARGET, payload, 'utf8');
await fs.writeFile(TARGET_GZIP, compressed);
console.log(`县级运行时画像 ${compact.length} 条，${(Buffer.byteLength(payload) / 1024 / 1024).toFixed(1)} MB，gzip ${(Buffer.byteLength(compressed) / 1024 / 1024).toFixed(1)} MB`);
