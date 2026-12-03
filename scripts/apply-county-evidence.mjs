import fs from 'node:fs/promises';

const CITY_FILE = 'src/data/cities.cn-county.json';
const [cities, boundaries, climates, officialCache, osm] = await Promise.all([
  fs.readFile(CITY_FILE, 'utf8').then(JSON.parse),
  fs.readFile('scripts/county-boundaries.json', 'utf8').then(JSON.parse),
  fs.readFile('scripts/county-climate.json', 'utf8').then(JSON.parse),
  fs.readFile('scripts/official-county-facts.json', 'utf8').then(JSON.parse),
  fs.readFile('scripts/county-osm-features.json', 'utf8').then(JSON.parse).catch(() => ({})),
]);
const official = Object.fromEntries((officialCache.records ?? []).map((record) => [record.cityId, record]));
const round = (value) => Math.round(value * 1000) / 1000;
function usableOfficialPages(entry, cityName = '') {
  const nameStem = String(cityName).replace(/(特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区|省|市|区|县|旗|地区|盟)$/u, '');
  const cityRelevant = (text) => !nameStem || nameStem.length < 2 || text.includes(nameStem);
  const negative = /(通知|公告|会议|常委会|学习贯彻|责任单位|工作职责|招聘|采购|招标|调研|活动|公示|印发|办公室|分局|领导小组)/u;
  const profileTerm = /(位于|地处|地形|地貌|气候|历史|文化|资源|产业|面积|人口|旅游|生态|境内|概况|县情|市情|区情|自然地理)/u;
  return (entry?.pages ?? []).filter((page) => {
    if ((page.charCount ?? 0) < 180) return false;
    const categories = Object.keys(page.categorySnippets ?? {}).length;
    const matched = page.matchedTerms?.length ?? 0;
    const label = `${page.anchorLabel ?? ''} ${page.title ?? ''}`;
    if (negative.test(label) && !/概况|走进|县情|市情|区情|自然地理/u.test(label)) return false;
    const excerpt = `${page.excerpt ?? ''} ${Object.values(page.categorySnippets ?? {}).flat().join(' ')}`;
    if (!profileTerm.test(excerpt)) return false;
    const newsHits = (excerpt.match(/推进会|常委会|学习贯彻|调研|召开|活动|荣誉|表彰|会议|公告|征求意见|政协|项目|施工/gu) ?? []).length;
    const dateHits = (excerpt.match(/\[\s*20\d{2}-\d{2}-\d{2}\s*\]/gu) ?? []).length;
    const navigationHits = (excerpt.match(/您当前所在的位置|首页\s*>|文旅资讯|景区介绍|上一篇|下一篇|主办单位|网站地图|ICP备|政府网站|法律声明|网站首页|联系我们/gu) ?? []).length;
    if (newsHits >= 2 || dateHits >= 2 || navigationHits >= 2) return false;
    if (/主要职责|单位概况|部门决算|工作职责|机构职能|内设机构|办公时间|通讯地址/u.test(`${label} ${excerpt}`)) return false;
    if (!cityRelevant(`${label} ${excerpt}`)) return false;
    return (categories >= 2 && matched >= 4) || /概况|走进|县情|市情|区情|自然地理|历史沿革/u.test(label);
  });
}
let officialCount = 0;
for (const city of cities) {
  const boundary = boundaries[city.id];
  if (boundary) {
    city.boundary = {
      shapeId: boundary.shapeId,
      shapeName: boundary.shapeName,
      matchMode: boundary.matchMode,
      distanceKm: boundary.distanceKm,
      bounds: boundary.bounds,
    };
  }
  const climate = climates[city.id];
  if (climate) {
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
      source: climate.source,
    };
  }
  const officialEntry = official[city.id];
  const officialPages = usableOfficialPages(officialEntry, city.name);
  const officialProfile = officialPages.length > 0;
  if (officialProfile) officialCount += 1;
  const recording = osm[city.id];
  const osmObjects = recording ? Object.values(recording.counts ?? {}).reduce((sum, value) => sum + value, 0) : 0;
  const osmScore = Math.min(1, Math.log1p(osmObjects) / Math.log1p(1200));
  const score = (boundary ? 0.15 : 0) + (climate ? 0.2 : 0) + (city.census?.population2020 ? 0.2 : 0) + (officialProfile ? 0.25 : 0) + 0.2 * osmScore;
  city.dataQuality = {
    boundary: Boolean(boundary),
    climate: Boolean(climate),
    census: Boolean(city.census?.population2020),
    officialProfile,
    osmObjects,
    score: round(score),
  };
  const sources = new Set(city.sources ?? []);
  if (boundary) sources.add('https://www.geoboundaries.org/');
  if (climate) sources.add('https://www.worldclim.org/data/worldclim21.html');
  if (osmObjects) sources.add('https://www.openstreetmap.org/copyright');
  for (const page of officialPages) if (page.url) sources.add(page.url);
  city.sources = [...sources];
}
await fs.writeFile(CITY_FILE, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
console.log(JSON.stringify({
  total: cities.length,
  boundaries: cities.filter((city) => city.dataQuality?.boundary).length,
  climates: cities.filter((city) => city.dataQuality?.climate).length,
  officialProfiles: officialCount,
  osmRecords: cities.filter((city) => city.dataQuality?.osmObjects).length,
  averageQuality: round(cities.reduce((sum, city) => sum + (city.dataQuality?.score ?? 0), 0) / cities.length),
}, null, 2));
