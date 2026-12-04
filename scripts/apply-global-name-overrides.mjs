import fs from 'node:fs/promises';

const CITY_FILE = 'src/data/cities.global.json';
const OVERRIDES_FILE = 'scripts/global-name-overrides.json';
const [cities, overrides] = await Promise.all([
  fs.readFile(CITY_FILE, 'utf8').then(JSON.parse),
  fs.readFile(OVERRIDES_FILE, 'utf8').then(JSON.parse),
]);
let applied = 0;
for (const city of cities) {
  const name = overrides[city.id];
  if (!name) continue;
  city.name = name;
  applied += 1;
}
await fs.writeFile(CITY_FILE, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({ applied, total: cities.length, output: CITY_FILE }));
