import fs from 'node:fs/promises';

const CITY_FILE = 'src/data/cities.global.json';
const OVERRIDES_FILE = 'scripts/global-name-overrides.json';
const [cities, overrides] = await Promise.all([
  fs.readFile(CITY_FILE, 'utf8').then(JSON.parse),
  fs.readFile(OVERRIDES_FILE, 'utf8').then(JSON.parse),
]);
let applied = 0;
const replaceName = (value, previousName, nextName, englishName) => {
  if (!value) return value;
  let result = String(value);
  if (englishName && englishName.length >= 2 && englishName !== nextName) result = result.split(englishName).join(nextName);
  if (previousName && previousName !== nextName) {
    if (previousName.length === 1) {
      if (result.startsWith(previousName)) result = nextName + result.slice(1);
    } else {
      result = result.split(previousName).join(nextName);
    }
  }
  return result;
};
for (const city of cities) {
  const name = overrides[city.id];
  if (!name) continue;
  const previousName = city.name;
  city.name = name;
  city.summary = replaceName(city.summary, previousName, name, city.nameEn);
  city.narrative = replaceName(city.narrative, previousName, name, city.nameEn);
  city.highlights = (city.highlights ?? []).map((item) => replaceName(item, previousName, name, city.nameEn));
  applied += 1;
}
await fs.writeFile(CITY_FILE, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({ applied, total: cities.length, output: CITY_FILE }));
