import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

// 24 维顺序与 src/types.ts 保持一致，生成脚本不直接导入 TypeScript。
export const FEATURE_KEYS = [
  'warmth',
  'seasonality',
  'sunshine',
  'humidity',
  'coastal',
  'mountain',
  'water',
  'green',
  'urbanIntensity',
  'slowPace',
  'walkability',
  'transit',
  'nightlife',
  'heritage',
  'creativity',
  'food',
  'openness',
  'diversity',
  'affordability',
  'safety',
  'opportunity',
  'natureAccess',
  'quietness',
  'familyFriendly',
];

export const FEATURE_LABELS = {
  warmth: '温暖气候',
  seasonality: '四季变化',
  sunshine: '日照',
  humidity: '湿润度',
  coastal: '海岸生活',
  mountain: '山地地形',
  water: '江河水系',
  green: '城市绿意',
  urbanIntensity: '城市密度',
  slowPace: '慢节奏',
  walkability: '步行友好',
  transit: '公共交通',
  nightlife: '夜间活力',
  heritage: '历史肌理',
  creativity: '当代创意',
  food: '饮食文化',
  openness: '开放感',
  diversity: '文化多元',
  affordability: '生活成本友好',
  safety: '日常秩序',
  opportunity: '事业机会',
  natureAccess: '自然可达',
  quietness: '安静私密',
  familyFriendly: '家庭友好',
};

export const GEONAMES_DUMP_URL = 'https://download.geonames.org/export/dump/';

// 标签只调整由公开字段派生的画像，不表示官方评价。
const TAG_EFFECTS = {
  heritage: { heritage: 0.3, walkability: 0.07, food: 0.06 },
  creative: { creativity: 0.3, openness: 0.1, diversity: 0.07, nightlife: 0.07 },
  food: { food: 0.28, openness: 0.04, nightlife: 0.04 },
  coastal: { coastal: 0.42, water: 0.12, humidity: 0.1, natureAccess: 0.07 },
  beach: { coastal: 0.3, warmth: 0.08, natureAccess: 0.1 },
  mountain: { mountain: 0.38, natureAccess: 0.16, green: 0.07, transit: -0.04 },
  water: { water: 0.3, green: 0.06, natureAccess: 0.09 },
  river: { water: 0.28, green: 0.05, natureAccess: 0.07 },
  lake: { water: 0.3, green: 0.08, quietness: 0.06 },
  green: { green: 0.28, natureAccess: 0.1, familyFriendly: 0.04 },
  slow: { slowPace: 0.3, quietness: 0.14, affordability: 0.06, urbanIntensity: -0.05 },
  nightlife: { nightlife: 0.3, urbanIntensity: 0.09, openness: 0.05 },
  transit: { transit: 0.3, walkability: 0.13, urbanIntensity: 0.04 },
  walkable: { walkability: 0.28, transit: 0.07, openness: 0.05 },
  affordable: { affordability: 0.28, familyFriendly: 0.06, slowPace: 0.04 },
  expensive: { affordability: -0.3, opportunity: 0.08, transit: 0.05 },
  nature: { natureAccess: 0.28, green: 0.13, quietness: 0.05 },
  diverse: { diversity: 0.3, openness: 0.13, food: 0.08 },
  urban: { urbanIntensity: 0.12, opportunity: 0.08, transit: 0.05, walkability: 0.05, quietness: -0.08 },
  family: { familyFriendly: 0.28, safety: 0.07, green: 0.04 },
  tropical: { warmth: 0.3, humidity: 0.16, seasonality: -0.14 },
  cold: { warmth: -0.22, seasonality: 0.1 },
  desert: { sunshine: 0.24, humidity: -0.2, warmth: 0.1 },
  continental: { seasonality: 0.24, humidity: -0.1 },
  island: { coastal: 0.34, water: 0.09, natureAccess: 0.09 },
  opportunity: { opportunity: 0.26, urbanIntensity: 0.05, transit: 0.04 },
  quiet: { quietness: 0.27, slowPace: 0.1, urbanIntensity: -0.06 },
  safety: { safety: 0.24, familyFriendly: 0.08 },
};

export function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

export function round(value, digits = 3) {
  const scale = 10 ** digits;
  return Math.round(value * scale) / scale;
}

export function hashUnit(input, salt = '') {
  const digest = createHash('sha256').update(`${salt}:${input}`).digest();
  return digest.readUInt32BE(0) / 0xffffffff;
}

export function normalizeName(value) {
  return value
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
}

// 先构造可解释的基础值，再加入小噪声与人工标签，避免所有派生画像同值。
export function createFeatures(base, seed, tags = []) {
  const result = {};
  for (const key of FEATURE_KEYS) {
    let value = base[key] ?? 0.5;
    value += (hashUnit(`${seed}:${key}`, 'feature-noise') - 0.5) * 0.055;
    for (const tag of new Set(tags)) {
      value += TAG_EFFECTS[tag]?.[key] ?? 0;
    }
    result[key] = round(clamp(value));
  }
  return result;
}

export function topFeatureLabels(features, count = 3) {
  return [...FEATURE_KEYS]
    .sort((a, b) => features[b] - features[a] || FEATURE_KEYS.indexOf(a) - FEATURE_KEYS.indexOf(b))
    .slice(0, count)
    .map((key) => FEATURE_LABELS[key]);
}

export async function readJson(path) {
  return JSON.parse(await readFile(path, 'utf8'));
}

export async function writeJson(path, value) {
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
}

async function existsWithContent(path, minimumBytes = 1) {
  try {
    const content = await readFile(path);
    return content.byteLength >= minimumBytes;
  } catch {
    return false;
  }
}

// 单个下载操作最多尝试一次并重试两次，失败后向调用方抛出原因。
export async function ensureDownload(url, destination, label, minimumBytes = 100) {
  if (await existsWithContent(destination, minimumBytes)) {
    return;
  }
  await mkdir(dirname(destination), { recursive: true });
  const temporary = `${destination}.tmp`;
  let lastError;
  for (let attempt = 0; attempt <= 2; attempt += 1) {
    try {
      console.log(`下载 ${label}（第 ${attempt + 1} 次）...`);
      const response = await fetch(url, { signal: AbortSignal.timeout(120_000) });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      const buffer = Buffer.from(await response.arrayBuffer());
      if (buffer.byteLength < minimumBytes) {
        throw new Error(`文件过小：${buffer.byteLength} 字节`);
      }
      await writeFile(temporary, buffer);
      await rename(temporary, destination);
      return;
    } catch (error) {
      lastError = error;
      await rm(temporary, { force: true });
      if (attempt < 2) {
        console.warn(`${label}下载失败，准备重试：${error.message}`);
      }
    }
  }
  throw new Error(`${label}下载失败，已重试两次：${lastError?.message ?? '未知错误'}`);
}

export function parseGeoNames(path) {
  const rows = [];
  const lines = readFileSync(path, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    if (!line) continue;
    const columns = line.split('\t');
    rows.push({
      id: Number(columns[0]),
      name: columns[1],
      asciiName: columns[2],
      alternates: columns[3] ? columns[3].split(',') : [],
      latitude: Number(columns[4]),
      longitude: Number(columns[5]),
      featureCode: columns[7],
      countryCode: columns[8],
      population: Number(columns[14]) || 0,
      elevation: Number(columns[15]) || 0,
      dem: Number(columns[16]) || 0,
      timezone: columns[17] || '',
    });
  }
  return rows;
}






