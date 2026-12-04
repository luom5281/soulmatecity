import fs from 'node:fs/promises';

const FILES = [
  'src/data/cities.global.json',
  'src/data/cities.cn-prefecture.json',
];
const climates = JSON.parse(await fs.readFile('scripts/global-climate.json', 'utf8'));
const clamp = (value) => Math.max(0, Math.min(1, value));
const round = (value) => Math.round(value * 1000) / 1000;
const blend = (current, target, weight) => round(clamp(current * (1 - weight) + clamp(target) * weight));

for (const file of FILES) {
  const cities = JSON.parse(await fs.readFile(file, 'utf8'));
  let matched = 0;
  for (const city of cities) {
    const climate = climates[city.id];
    if (!climate) continue;
    matched += 1;
    const f = city.features;
    const tempRange = (climate.maxMonthTemp ?? 0) - (climate.minMonthTemp ?? 0);
    const solar = climate.solarRadiation ?? 14500;
    const vapor = climate.vaporPressure ?? 1.4;
    const elevation = climate.elevation ?? 0;
    f.warmth = round(clamp(((climate.meanTemp ?? 12) + 6) / 31));
    f.seasonality = round(clamp((tempRange - 2) / 24));
    f.sunshine = round(clamp((solar - 8500) / 13500));
    f.humidity = blend(f.humidity, clamp((vapor - 0.25) / 2.25), 0.55);
    f.desert = blend(f.desert, clamp((340 - (climate.annualPrecip ?? 700)) / 300) * clamp((2.2 - vapor) / 1.7), 0.22);
    f.plateau = blend(f.plateau, clamp((elevation - 900) / 2200), 0.18);
    f.mountain = blend(f.mountain, clamp((elevation - 150) / 1800) * 0.75, 0.1);
    f.green = blend(f.green, clamp(((climate.annualPrecip ?? 700) - 250) / 1500) * 0.8, 0.08);
    city.climate = {
      meanTemp: round(climate.meanTemp),
      tempSeasonality: round(climate.tempSeasonality),
      maxMonthTemp: round(climate.maxMonthTemp),
      minMonthTemp: round(climate.minMonthTemp),
      annualPrecip: Math.round(climate.annualPrecip),
      wettestMonthPrecip: Math.round(climate.wettestMonthPrecip),
      driestMonthPrecip: Math.round(climate.driestMonthPrecip),
      precipSeasonality: round(climate.precipSeasonality),
      solarRadiation: Math.round(climate.solarRadiation),
      vaporPressure: round(climate.vaporPressure),
      windSpeed: round(climate.windSpeed),
      elevation: Math.round(climate.elevation),
      period: climate.period,
      source: 'WorldClim 2.1',
    };
    const source = 'https://www.worldclim.org/data/worldclim21.html';
    if (!city.sources.includes(source)) city.sources.push(source);
  }
  await fs.writeFile(file, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
  console.log(`${file} 气候特征应用 ${matched}/${cities.length}`);
}
