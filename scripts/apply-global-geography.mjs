import fs from 'node:fs/promises';

const FILES = ['src/data/cities.global.json', 'src/data/cities.cn-prefecture.json'];
const geography = JSON.parse(await fs.readFile('scripts/global-geography.json', 'utf8'));
const clamp = (value) => Math.max(0, Math.min(1, value));
const round = (value) => Math.round(value * 1000) / 1000;
const blend = (current, target, weight) => round(clamp(current * (1 - weight) + clamp(target) * weight));

for (const file of FILES) {
  const cities = JSON.parse(await fs.readFile(file, 'utf8'));
  let matched = 0;
  for (const city of cities) {
    const geo = geography[city.id];
    if (!geo) continue;
    matched += 1;
    const f = city.features;
    f.coastal = blend(f.coastal, geo.coastScore, 0.72);
    f.water = blend(f.water, geo.waterScore, 0.7);
    f.waterfrontLife = blend(f.waterfrontLife ?? f.water, Math.max(geo.coastScore, geo.lakeScore, geo.riverScore * 0.72), 0.55);
    f.lake = blend(f.lake ?? 0.2, geo.lakeScore, 0.55);
    city.geography = geo;
    const source = 'https://www.naturalearthdata.com/downloads/50m-physical-vectors/';
    if (!city.sources.includes(source)) city.sources.push(source);
  }
  await fs.writeFile(file, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
  console.log(`${file} 地理特征应用 ${matched}/${cities.length}`);
}
