import fs from 'node:fs/promises';

const FILES = ['src/data/cities.global.json', 'src/data/cities.cn-prefecture.json'];
const clamp = (value) => Math.max(0, Math.min(1, value));
const round = (value) => Math.round(value * 1000) / 1000;
const mix = (f, ...pairs) => pairs.reduce((sum, [key, weight]) => sum + clamp(Number(f[key] ?? 0.5)) * weight, 0);
const blend = (current, target, weight) => round(clamp(Number(current ?? 0.5) * (1 - weight) + clamp(target) * weight));

function rawProxy(f) {
  return {
    marketCulture: mix(f, ['food', 0.35], ['oldTownFabric', 0.24], ['walkability', 0.2], ['nightMarketCulture', 0.21]),
    communityLife: mix(f, ['familyFriendly', 0.28], ['slowPace', 0.24], ['marketCulture', 0.18], ['safety', 0.16], ['publicSpace', 0.14]),
    publicSpace: mix(f, ['green', 0.28], ['walkability', 0.24], ['familyFriendly', 0.2], ['slowPace', 0.14], ['tourismEconomy', 0.14]),
    sportsCulture: mix(f, ['urbanIntensity', 0.3], ['communityLife', 0.25], ['openness', 0.2], ['transit', 0.15], ['familyFriendly', 0.1]),
    festivalCulture: mix(f, ['heritage', 0.3], ['creativity', 0.28], ['communityLife', 0.22], ['diversity', 0.2]),
    cafeCulture: mix(f, ['creativity', 0.35], ['walkability', 0.25], ['urbanIntensity', 0.22], ['openness', 0.18]),
    universityCity: mix(f, ['techEconomy', 0.42], ['openness', 0.2], ['creativity', 0.2], ['transit', 0.18]),
    internationalLinks: mix(f, ['transportHub', 0.35], ['openness', 0.25], ['diversity', 0.2], ['tourismEconomy', 0.2]),
    tourismEconomy: mix(f, ['heritage', 0.35], ['creativity', 0.25], ['natureAccess', 0.25], ['festivalCulture', 0.15]),
    religiousHeritage: mix(f, ['heritage', 0.4], ['traditionalArchitecture', 0.25], ['oldTownFabric', 0.2], ['diversity', 0.15]),
    industrialHeritage: mix(f, ['manufacturingEconomy', 0.45], ['transportHub', 0.25], ['oldTownFabric', 0.18], ['creativity', 0.12]),
    preservationPolicy: mix(f, ['heritage', 0.42], ['oldTownFabric', 0.24], ['traditionalArchitecture', 0.18], ['planningCulture', 0.16]),
    planningCulture: mix(f, ['gridStreet', 0.28], ['transit', 0.26], ['publicSpace', 0.24], ['greenGovernance', 0.22]),
    greenGovernance: mix(f, ['green', 0.4], ['natureAccess', 0.26], ['safety', 0.2], ['planningCulture', 0.14]),
    cyclingCulture: mix(f, ['green', 0.32], ['walkability', 0.26], ['natureAccess', 0.22], ['transit', 0.2]),
    nightMarketCulture: mix(f, ['food', 0.4], ['nightlife', 0.25], ['marketCulture', 0.2], ['openness', 0.15]),
    breakfastCulture: mix(f, ['food', 0.38], ['marketCulture', 0.26], ['oldTownFabric', 0.2], ['slowPace', 0.16]),
    teaCulture: mix(f, ['slowPace', 0.4], ['oldTownFabric', 0.24], ['communityLife', 0.22], ['heritage', 0.14]),
    strongIdentity: mix(f, ['heritage', 0.27], ['natureAccess', 0.2], ['creativity', 0.18], ['festivalCulture', 0.15], ['sportsCulture', 0.1], ['traditionalArchitecture', 0.1]),
    arcadeArchitecture: mix(f, ['traditionalArchitecture', 0.38], ['oldTownFabric', 0.24], ['walkability', 0.2], ['humidity', 0.18]),
    oldTownFabric: mix(f, ['heritage', 0.34], ['traditionalArchitecture', 0.26], ['walkability', 0.22], ['marketCulture', 0.18]),
    nightlife: mix(f, ['urbanIntensity', 0.34], ['openness', 0.22], ['creativity', 0.22], ['cafeCulture', 0.22]),
    museumScene: mix(f, ['heritage', 0.34], ['creativity', 0.22], ['tourismEconomy', 0.2], ['universityCity', 0.14], ['publicSpace', 0.1]),
    performingArts: mix(f, ['creativity', 0.34], ['urbanIntensity', 0.24], ['tourismEconomy', 0.2], ['openness', 0.22]),
    indieCulture: mix(f, ['creativity', 0.4], ['openness', 0.22], ['universityCity', 0.2], ['urbanIntensity', 0.18]),
    adaptiveReuse: mix(f, ['oldTownFabric', 0.32], ['industrialHeritage', 0.26], ['creativity', 0.22], ['preservationPolicy', 0.2]),
    traditionalArchitecture: mix(f, ['oldTownFabric', 0.38], ['heritage', 0.29], ['preservationPolicy', 0.2], ['religiousHeritage', 0.13]),
    familyFriendly: mix(f, ['safety', 0.28], ['natureAccess', 0.22], ['affordability', 0.22], ['slowPace', 0.14], ['publicSpace', 0.14]),
    safety: mix(f, ['affordability', 0.3], ['slowPace', 0.24], ['publicSpace', 0.22], ['familyFriendly', 0.24]),
    manufacturingEconomy: mix(f, ['industrialHeritage', 0.32], ['transportHub', 0.24], ['portEconomy', 0.22], ['opportunity', 0.22]),
    techEconomy: mix(f, ['universityCity', 0.35], ['openness', 0.24], ['opportunity', 0.21], ['transportHub', 0.2]),
    organicStreet: mix(f, ['oldTownFabric', 0.35], ['hillTown', 0.24], ['traditionalArchitecture', 0.22], ['walkability', 0.19]),
    gridStreet: mix(f, ['planningCulture', 0.34], ['modernDistrict', 0.26], ['transit', 0.22], ['compactUrban', 0.18]),
  };
}

function percentileTargets(rows, key) {
  const ordered = rows.map((row, index) => ({ index, value: row.raw[key] })).sort((a, b) => a.value - b.value);
  const targets = new Array(rows.length);
  ordered.forEach((entry, rank) => {
    targets[entry.index] = 0.08 + (rank / Math.max(1, ordered.length - 1)) * 0.84;
  });
  return targets;
}

for (const file of FILES) {
  const cities = JSON.parse(await fs.readFile(file, 'utf8'));
  const rows = cities.map((city) => ({ city, raw: rawProxy(city.features) }));
  const keys = Object.keys(rows[0].raw);
  const targets = Object.fromEntries(keys.map((key) => [key, percentileTargets(rows, key)]));
  rows.forEach(({ city }, index) => {
    for (const key of keys) city.features[key] = blend(city.features[key], targets[key][index], 0.72);
    city.derivedProfile = 'global-proxy-v2';
  });
  await fs.writeFile(file, `${JSON.stringify(cities, null, 2)}\n`, 'utf8');
  console.log(`${file} 派生社会文化画像已应用 ${cities.length}`);
}
