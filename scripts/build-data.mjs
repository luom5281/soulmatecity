import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GEONAMES_DUMP_URL,
  clamp,
  createFeatures,
  ensureDownload,
  normalizeName,
  parseGeoNames,
  round,
  topFeatureLabels,
  writeJson,
} from './data-utils.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RAW_DIR = join(ROOT, 'work', 'data', 'raw');
const ZIP_PATH = join(RAW_DIR, 'cities15000.zip');
const EXTRACT_DIR = join(RAW_DIR, 'geonames-cities15000');
const CITIES_PATH = join(EXTRACT_DIR, 'cities15000.txt');
const COUNTRY_INFO_PATH = join(RAW_DIR, 'countryInfo.txt');
const OUTPUT_PATH = join(ROOT, 'src', 'data', 'cities.global.json');

const CITIES_URL = `${GEONAMES_DUMP_URL}cities15000.zip`;
const COUNTRY_INFO_URL = `${GEONAMES_DUMP_URL}countryInfo.txt`;

// 生活方式城市按主题分组，同一城市可获得多个标签；最终选取由首都、生活方式城市与人口枢纽组合到 500。
const LIFESTYLE_GROUPS = [
  {
    tags: ['heritage', 'food', 'walkable'],
    cities: [
      ['Lisbon', 'PT'], ['Porto', 'PT'], ['Barcelona', 'ES'], ['Sevilla', 'ES'], ['Málaga', 'ES'],
      ['Bilbao', 'ES'], ['Palma', 'ES'], ['Milan', 'IT'], ['Florence', 'IT'], ['Bologna', 'IT'],
      ['Naples', 'IT'], ['Turin', 'IT'], ['Verona', 'IT'], ['Nice', 'FR'], ['Lyon', 'FR'],
      ['Bordeaux', 'FR'], ['Strasbourg', 'FR'], ['Prague', 'CZ'], ['Brno', 'CZ'], ['Budapest', 'HU'],
      ['Kraków', 'PL'], ['Warsaw', 'PL'], ['Gdańsk', 'PL'], ['Wrocław', 'PL'], ['Ljubljana', 'SI'],
      ['Zagreb', 'HR'], ['Split', 'HR'], ['Dubrovnik', 'HR'], ['Athens', 'GR'], ['Thessaloníki', 'GR'],
      ['Istanbul', 'TR'], ['Jerusalem', 'IL'], ['Kyoto', 'JP'], ['Seoul', 'KR'], ['Xi’an', 'CN'],
      ['Nanjing', 'CN'], ['Suzhou', 'CN'], ['Hangzhou', 'CN'], ['Chengdu', 'CN'], ['Guilin', 'CN'],
    ],
  },
  {
    tags: ['creative', 'nightlife', 'urban'],
    cities: [
      ['Berlin', 'DE'], ['Amsterdam', 'NL'], ['Rotterdam', 'NL'], ['Copenhagen', 'DK'], ['Stockholm', 'SE'],
      ['Helsinki', 'FI'], ['Oslo', 'NO'], ['Reykjavík', 'IS'], ['Montréal', 'CA'], ['Toronto', 'CA'],
      ['New York City', 'US'], ['San Francisco', 'US'], ['Los Angeles', 'US'], ['Austin', 'US'],
      ['Portland', 'US'], ['Seattle', 'US'], ['Chicago', 'US'], ['New Orleans', 'US'], ['Miami', 'US'],
      ['Melbourne', 'AU'], ['Sydney', 'AU'], ['Auckland', 'NZ'], ['Wellington', 'NZ'], ['Tel Aviv', 'IL'],
      ['Tokyo', 'JP'], ['Osaka', 'JP'], ['Taipei', 'TW'], ['Hong Kong', 'HK'], ['Macau', 'MO'],
      ['Shanghai', 'CN'], ['Shenzhen', 'CN'], ['Beijing', 'CN'], ['Bangkok', 'TH'], ['Singapore', 'SG'],
      ['Mexico City', 'MX'], ['São Paulo', 'BR'], ['Buenos Aires', 'AR'], ['Cape Town', 'ZA'],
    ],
  },
  {
    tags: ['slow', 'nature', 'affordable'],
    cities: [
      ['Valencia', 'ES'], ['Gent', 'BE'], ['Brugge', 'BE'], ['Salzburg', 'AT'], ['Zürich', 'CH'],
      ['Geneva', 'CH'], ['Basel', 'CH'], ['Lausanne', 'CH'], ['Bergen', 'NO'], ['Cluj-Napoca', 'RO'],
      ['Sofia', 'BG'], ['Tbilisi', 'GE'], ['Yerevan', 'AM'], ['Kathmandu', 'NP'], ['Udaipur', 'IN'],
      ['Kochi', 'IN'], ['Chiang Mai', 'TH'], ['George Town', 'MY'], ['Yogyakarta', 'ID'], ['Denpasar', 'ID'],
      ['Hoi An', 'VN'], ['Da Nang', 'VN'], ['Luang Prabang', 'LA'], ['Kigali', 'RW'], ['Zanzibar', 'TZ'],
      ['Oaxaca', 'MX'], ['Mérida', 'MX'], ['Medellín', 'CO'], ['Quito', 'EC'], ['Cusco', 'PE'],
      ['La Paz', 'BO'], ['Valparaíso', 'CL'], ['Florianópolis', 'BR'], ['Dali', 'CN'], ['Lijiang', 'CN'],
      ['Kunming', 'CN'], ['Sapporo', 'JP'], ['Fukuoka', 'JP'], ['Jeju City', 'KR'],
    ],
  },
  {
    tags: ['coastal'],
    cities: [
      ['Marseille', 'FR'], ['Palermo', 'IT'], ['Izmir', 'TR'], ['Antalya', 'TR'], ['Haifa', 'IL'],
      ['Beirut', 'LB'], ['Dubai', 'AE'], ['Abu Dhabi', 'AE'], ['Doha', 'QA'], ['Muscat', 'OM'],
      ['Casablanca', 'MA'], ['Accra', 'GH'], ['Dakar', 'SN'], ['Lagos', 'NG'], ['Dar es Salaam', 'TZ'],
      ['Cartagena', 'CO'], ['Salvador', 'BR'], ['Recife', 'BR'], ['San Diego', 'US'], ['Honolulu', 'US'],
      ['Brisbane', 'AU'], ['Perth', 'AU'], ['Jakarta', 'ID'], ['Ho Chi Minh City', 'VN'], ['Colombo', 'LK'],
      ['Mumbai', 'IN'], ['Chennai', 'IN'], ['Busan', 'KR'], ['Kaohsiung', 'TW'], ['Xiamen', 'CN'],
      ['Qingdao', 'CN'], ['Sanya', 'CN'], ['Haikou', 'CN'], ['Shanghai', 'CN'], ['Guangzhou', 'CN'], ['Shenzhen', 'CN'], ['Ningbo', 'CN'], ['Fuzhou', 'CN'],
    ],
  },
  {
    tags: ['urban', 'opportunity', 'transit', 'expensive'],
    cities: [
      ['Boston', 'US'], ['Washington, D.C.', 'US'], ['Munich', 'DE'], ['Hamburg', 'DE'],
      ['Frankfurt am Main', 'DE'], ['New Delhi', 'IN'], ['Bengaluru', 'IN'], ['Guangzhou', 'CN'],
    ],
  },
  {
    tags: ['nature', 'mountain', 'green'],
    cities: [['Denver', 'US'], ['Thimphu', 'BT'], ['Bogotá', 'CO'], ['Baku', 'AZ']],
  },
  {
    tags: ['food', 'walkable'],
    cities: [['Hanoi', 'VN'], ['Taichung', 'TW'], ['Changsha', 'CN'], ['Lima', 'PE'], ['Marrakesh', 'MA']],
  },
];

const TAG_HIGHLIGHTS = {
  heritage: '旧城肌理与历史街区是画像中的主要线索',
  creative: '当代创意与夜间城市生活权重较高',
  food: '饮食文化是理解日常生活的入口',
  coastal: '海岸与滨水空间构成生活方式背景',
  mountain: '山地地形与自然可达性较突出',
  water: '江河水系对城市生活有明显影响',
  slow: '日常节奏更偏向留白与慢行',
  nature: '自然空间可达性较突出',
  nightlife: '夜间活力与社交场景较丰富',
  transit: '公共交通与步行便利度较高',
  urban: '城市密度与机会集中度较高',
  affordable: '生活成本友好度相对较高',
  expensive: '机会密集但生活成本压力较大',
  walkable: '适合以步行方式理解城市',
};

function loadCountryInfo(text) {
  const result = new Map();
  for (const line of text.split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue;
    const columns = line.split('\t');
    result.set(columns[0], {
      name: columns[4],
      continent: columns[8],
    });
  }
  return result;
}

function extractCitiesText() {
  if (existsSync(CITIES_PATH)) return;
  if (!existsSync(ZIP_PATH)) throw new Error('缺少 cities15000.zip，无法提取城市文本');
  mkdirSync(EXTRACT_DIR, { recursive: true });
  if (process.platform === 'win32') {
    const escapedZip = ZIP_PATH.replaceAll("'", "''");
    const escapedDirectory = EXTRACT_DIR.replaceAll("'", "''");
    execFileSync('powershell.exe', [
      '-NoProfile',
      '-Command',
      `Expand-Archive -LiteralPath '${escapedZip}' -DestinationPath '${escapedDirectory}' -Force`,
    ], { stdio: 'inherit' });
    return;
  }
  execFileSync('unzip', ['-qo', ZIP_PATH, '-d', EXTRACT_DIR], { stdio: 'inherit' });
}

function buildSeedIndex(cities) {
  const index = new Map();
  for (const city of cities) {
    for (const alias of [city.name, city.asciiName, ...city.alternates]) {
      const key = `${city.countryCode}:${normalizeName(alias)}`;
      const current = index.get(key);
      if (!current || city.population > current.population) index.set(key, city);
    }
  }
  return index;
}

function globalBaseFeatures(row, tags) {
  const absoluteLatitude = Math.abs(row.latitude);
  const populationScore = clamp((Math.log10(row.population + 1) - 4) / 3.6);
  const elevationFactor = clamp(row.dem / 3200);
  const coastal = tags.has('coastal') || tags.has('island') || tags.has('beach');
  const mountain = tags.has('mountain');
  const capital = row.featureCode === 'PPLC';
  const humidity = clamp(0.48 + (1 - absoluteLatitude / 65) * 0.25 + (coastal ? 0.12 : 0) - elevationFactor * 0.08);
  const warmth = clamp(1 - Math.max(absoluteLatitude - 8, 0) / 52 + (coastal ? 0.04 : 0));
  const water = clamp(0.22 + (coastal ? 0.42 : 0) + (tags.has('river') ? 0.24 : 0));
  const nature = clamp(0.28 + (coastal ? 0.16 : 0) + (mountain ? 0.3 : 0) + elevationFactor * 0.12);
  const urban = clamp(0.16 + populationScore * 0.68 + (capital ? 0.1 : 0));
  const safety = clamp(0.58 + populationScore * 0.1 + (absoluteLatitude > 45 ? 0.06 : 0));
  const affordability = clamp(0.93 - populationScore * 0.44 - (capital ? 0.04 : 0) + (absoluteLatitude > 55 ? 0.04 : 0));
  return {
    warmth,
    seasonality: clamp(0.2 + Math.max(absoluteLatitude - 10, 0) / 60),
    sunshine: clamp(0.68 - humidity * 0.18 + (1 - absoluteLatitude / 90) * 0.1),
    humidity,
    coastal: coastal ? 0.72 : clamp(0.1 + humidity * 0.15),
    mountain: mountain ? 0.68 : clamp(0.16 + elevationFactor * 0.55),
    water,
    green: clamp(0.34 + humidity * 0.2 + (mountain ? 0.12 : 0)),
    urbanIntensity: urban,
    slowPace: clamp(0.78 - urban * 0.5),
    walkability: clamp(0.26 + populationScore * 0.42 + (capital ? 0.08 : 0)),
    transit: clamp(0.18 + populationScore * 0.55 + (capital ? 0.12 : 0)),
    nightlife: clamp(0.18 + populationScore * 0.5 + (capital ? 0.06 : 0)),
    heritage: clamp(0.3 + populationScore * 0.12 + (capital ? 0.1 : 0) + (absoluteLatitude < 55 ? 0.05 : 0)),
    creativity: clamp(0.26 + populationScore * 0.36 + (capital ? 0.07 : 0)),
    food: clamp(0.43 + populationScore * 0.17 + (coastal ? 0.05 : 0)),
    openness: clamp(0.34 + urban * 0.2 + (coastal ? 0.08 : 0)),
    diversity: clamp(0.34 + (capital ? 0.16 : 0) + populationScore * 0.14),
    affordability,
    safety,
    opportunity: clamp(0.16 + populationScore * 0.67 + (capital ? 0.08 : 0)),
    natureAccess: nature,
    quietness: clamp(0.82 - urban * 0.45 + (mountain ? 0.05 : 0)),
    familyFriendly: clamp(0.43 + safety * 0.2 + nature * 0.18 + affordability * 0.16),
  };
}

function makeHighlights(tags, features) {
  const highlights = [];
  for (const tag of tags) {
    const text = TAG_HIGHLIGHTS[tag];
    if (text && !highlights.includes(text)) highlights.push(text);
    if (highlights.length === 3) break;
  }
  const traits = topFeatureLabels(features, 3);
  if (highlights.length < 2) highlights.push(`画像中相对突出的维度：${traits.join('、')}`);
  while (highlights.length < 2) {
    highlights.push(`适合结合${traits[highlights.length] ?? '城市节奏'}理解这座城市`);
  }
  return highlights.slice(0, 3);
}

async function main() {
  await ensureDownload(CITIES_URL, ZIP_PATH, 'GeoNames cities15000', 1_000_000);
  extractCitiesText();
  if (!existsSync(CITIES_PATH)) throw new Error('GeoNames 城市文本解压失败');
  await ensureDownload(COUNTRY_INFO_URL, COUNTRY_INFO_PATH, 'GeoNames countryInfo', 10_000);

  const countryInfo = loadCountryInfo(await readFile(COUNTRY_INFO_PATH, 'utf8'));
  const cities = parseGeoNames(CITIES_PATH).filter((row) =>
    row.featureCode.startsWith('PPL') && row.featureCode !== 'PPLX',
  );
  const seedIndex = buildSeedIndex(cities);

  // 同名种子按国家合并标签，避免同一城市重复入选。
  const requestedSeeds = new Map();
  for (const group of LIFESTYLE_GROUPS) {
    for (const [name, countryCode] of group.cities) {
      const key = `${countryCode}:${normalizeName(name)}`;
      const current = requestedSeeds.get(key) ?? { name, countryCode, tags: new Set() };
      for (const tag of group.tags) current.tags.add(tag);
      requestedSeeds.set(key, current);
    }
  }

  const seedById = new Map();
  for (const request of requestedSeeds.values()) {
    const city = seedIndex.get(`${request.countryCode}:${normalizeName(request.name)}`);
    if (!city) {
      console.warn(`未匹配生活方式种子：${request.name} (${request.countryCode})`);
      continue;
    }
    const current = seedById.get(city.id) ?? { city, tags: new Set() };
    for (const tag of request.tags) current.tags.add(tag);
    seedById.set(city.id, current);
  }

  const selected = new Map();
  for (const city of cities.filter((row) => row.featureCode === 'PPLC')) selected.set(city.id, city);
  for (const seed of seedById.values()) selected.set(seed.city.id, seed.city);

  const countryCounts = new Map();
  for (const city of selected.values()) {
    countryCounts.set(city.countryCode, (countryCounts.get(city.countryCode) ?? 0) + 1);
  }

  const populationPool = cities
    .filter((city) => !selected.has(city.id))
    .sort((a, b) => b.population - a.population || a.id - b.id);

  // 首轮每个国家最多补 20 个，避免单一大国挤占全球池。
  for (const city of populationPool) {
    if (selected.size >= 500) break;
    const count = countryCounts.get(city.countryCode) ?? 0;
    if (count >= 20) continue;
    selected.set(city.id, city);
    countryCounts.set(city.countryCode, count + 1);
  }
  for (const city of populationPool) {
    if (selected.size >= 500) break;
    if (!selected.has(city.id)) selected.set(city.id, city);
  }

  if (selected.size !== 500) throw new Error(`全球候选数量异常：${selected.size}`);

  const regionNames = new Intl.DisplayNames(['zh-CN'], { type: 'region' });
  const output = [...selected.values()]
    .sort((a, b) => b.population - a.population || a.id - b.id)
    .map((row) => {
      const seed = seedById.get(row.id);
      const tags = [...(seed?.tags ?? [])];
      const features = createFeatures(globalBaseFeatures(row, new Set(tags)), `global-${row.id}`, tags);
      let country = row.countryCode;
      try {
        country = regionNames.of(row.countryCode) || countryInfo.get(row.countryCode)?.name || row.countryCode;
      } catch {
        country = countryInfo.get(row.countryCode)?.name || row.countryCode;
      }
      const capitalText = row.featureCode === 'PPLC' ? '国家首都' : '城市节点';
      const traits = topFeatureLabels(features, 3);
      return {
        id: `global-${row.id}`,
        name: row.name,
        nameEn: row.asciiName || row.name,
        country,
        countryCode: row.countryCode,
        scope: 'global',
        latitude: round(row.latitude, 5),
        longitude: round(row.longitude, 5),
        population: row.population,
        profileLevel: seedById.has(row.id) ? 'curated' : 'derived',
        summary: `${row.name} 是${country}的${capitalText}，画像突出${traits.join('、')}。数值由 GeoNames 坐标、海拔、人口与首都身份（如有）结合人工生活方式标签派生，不是官方城市评价。`,
        highlights: makeHighlights(new Set(tags), features),
        features,
        sources: [CITIES_URL, `https://www.geonames.org/${row.id}`, COUNTRY_INFO_URL],
      };
    });

  await writeJson(OUTPUT_PATH, output);
  const curatedCount = output.filter((city) => city.profileLevel === 'curated').length;
  console.log(`全球候选已生成：${output.length} 个；精选 ${curatedCount} 个，派生 ${500 - curatedCount} 个。`);
}

main().catch((error) => {
  console.error(`全球数据生成失败：${error.stack || error.message}`);
  process.exitCode = 1;
});

