import fs from 'node:fs/promises';

const path = 'src/data/cities.global.json';
const cities = JSON.parse(await fs.readFile(path, 'utf8'));
let normalized = 0;

for (const city of cities) {
  const oldArea = Number(city.area);
  if (!(oldArea > 1_000_000)) continue;
  const newArea = Math.round((oldArea / 1_000_000) * 100) / 100;
  const oldText = oldArea.toLocaleString('zh-CN');
  city.area = newArea;
  city.summary = String(city.summary ?? '').replace(`面积约${oldText}平方公里`, `面积约${newArea}平方公里`);
  city.narrative = String(city.narrative ?? '').replace(`面积约${oldText}平方公里`, `面积约${newArea}平方公里`);
  normalized += 1;
}

await fs.writeFile(path, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
console.log(`已修正全球城市面积单位 ${normalized} 条`);
