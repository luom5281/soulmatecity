import fs from 'node:fs/promises';
import path from 'node:path';

const SOURCE = 'src/data/cities.cn-county.json';
const TARGET_DIR = 'public/data';
const TARGET = path.join(TARGET_DIR, 'cities.cn-county.runtime.json');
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
await fs.writeFile(TARGET, JSON.stringify(compact), 'utf8');
console.log(`县级运行时画像 ${compact.length} 条，${(Buffer.byteLength(JSON.stringify(compact)) / 1024 / 1024).toFixed(1)} MB`);
