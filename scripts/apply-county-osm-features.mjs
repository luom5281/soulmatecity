import fs from 'node:fs/promises';

const CITY_FILE = 'src/data/cities.cn-county.json';
const OSM_FILE = 'scripts/county-osm-features.json';
const BOUNDARY_FILE = 'scripts/county-boundaries.json';
const cities = JSON.parse(await fs.readFile(CITY_FILE, 'utf8'));
const osm = await fs.readFile(OSM_FILE, 'utf8').then(JSON.parse).catch(() => ({}));
const boundaries = JSON.parse(await fs.readFile(BOUNDARY_FILE, 'utf8'));
const clamp = (value) => Math.max(0, Math.min(1, value));
const round = (value) => Math.round(value * 1000) / 1000;
const blend = (current, target, weight) => round(clamp(current * (1 - weight) + clamp(target) * weight));
const percentile = (values, value) => {
  if (values.length < 2) return 0.5;
  let lower = 0;
  let equal = 0;
  for (const other of values) {
    if (other < value) lower += 1;
    else if (other === value) equal += 1;
  }
  return (lower + Math.max(0, equal - 1) * 0.5) / (values.length - 1);
};

const populations = new Map();
const areas = new Map();
for (const city of cities) {
  populations.set(city.id, city.census?.population2020 || city.population || 300000);
  areas.set(city.id, city.area || boundaries[city.id]?.areaKm2 || 1500);
}

const bucketNames = [...new Set(Object.values(osm).flatMap((entry) => Object.keys(entry.counts ?? {})))];
const scoreCache = new Map();
function bucketScore(bucket) {
  if (scoreCache.has(bucket)) return scoreCache.get(bucket);
  const perCapita = new Map();
  const perArea = new Map();
  for (const city of cities) {
    const record = osm[city.id];
    const count = record?.counts?.[bucket] ?? 0;
    const length = record?.lengthsKm?.[bucket] ?? 0;
    const amount = bucket === 'cycleway' || bucket === 'footway' || bucket === 'majorroad' || bucket === 'water' ? length : count;
    const population = Math.max(5000, populations.get(city.id));
    const area = Math.max(25, areas.get(city.id));
    perCapita.set(city.id, Math.log1p(amount) - Math.log1p(population / 100000));
    perArea.set(city.id, Math.log1p(amount) - Math.log1p(area / 100));
  }
  const pcValues = [...perCapita.values()];
  const paValues = [...perArea.values()];
  const scores = new Map(cities.map((city) => [city.id, percentile(pcValues, perCapita.get(city.id)) * 0.62 + percentile(paValues, perArea.get(city.id)) * 0.38]));
  scoreCache.set(bucket, scores);
  return scores;
}

const featureSources = {
  urbanIntensity: ['retail', 'residential', 'government'],
  walkability: ['footway', 'market', 'cafe'],
  compactUrban: ['retail', 'market', 'cafe'],
  transit: ['rail', 'bus'],
  transportHub: ['rail', 'airport', 'bus'],
  nightlife: ['nightlife'],
  food: ['restaurant', 'market'],
  cafeCulture: ['cafe'],
  teaCulture: ['tea'],
  breakfastCulture: ['market', 'restaurant'],
  nightMarketCulture: ['market', 'nightlife'],
  marketCulture: ['market'],
  museumScene: ['museum'],
  performingArts: ['performing'],
  heritage: ['heritage'],
  traditionalArchitecture: ['heritage'],
  religiousHeritage: ['worship'],
  sportsCulture: ['sports'],
  universityCity: ['university'],
  tourismEconomy: ['attraction', 'hotel'],
  portEconomy: ['port'],
  manufacturingEconomy: ['industrial'],
  resourceEconomy: ['mine'],
  techEconomy: ['tech'],
  financialEconomy: ['finance'],
  agricultureEconomy: ['farmland'],
  green: ['park', 'forest'],
  natureAccess: ['park', 'forest', 'peak'],
  publicSpace: ['park'],
  waterfrontLife: ['water'],
  water: ['water'],
  coastal: ['coast'],
  mountain: ['peak'],
  hillTown: ['peak'],
  cyclingCulture: ['cycleway'],
  communityLife: ['community'],
  strongIdentity: ['heritage', 'attraction'],
  planningCulture: ['footway', 'park'],
  greenGovernance: ['park', 'forest'],
  preservationPolicy: ['heritage'],
  modernDistrict: ['retail', 'residential'],
};

let matched = 0;
for (const city of cities) {
  const record = osm[city.id];
  if (!record) continue;
  const objectCount = Object.values(record.counts ?? {}).reduce((sum, value) => sum + value, 0);
  city.osmEvidence = { populationDensity: Math.round((populations.get(city.id) / Math.max(1, areas.get(city.id))) * 100) / 100, objectCount };
  if (objectCount < 20) continue;
  matched += 1;
  const reliability = clamp(0.16 + Math.log10(objectCount + 1) / 18);
  for (const [feature, buckets] of Object.entries(featureSources)) {
    const value = buckets.reduce((sum, bucket) => sum + (bucketScore(bucket).get(city.id) ?? 0.5), 0) / buckets.length;
    city.features[feature] = blend(city.features[feature], value, Math.min(0.42, reliability));
  }
  if (!city.sources.includes('https://www.openstreetmap.org/copyright')) city.sources.push('https://www.openstreetmap.org/copyright');
}
await fs.writeFile(CITY_FILE, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
console.log(`OSM 特征应用 ${matched}/${cities.length}`);
