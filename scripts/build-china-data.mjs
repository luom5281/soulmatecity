import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GEONAMES_DUMP_URL,
  clamp,
  createFeatures,
  ensureDownload,
  hashUnit,
  normalizeName,
  parseGeoNames,
  readJson,
  round,
  topFeatureLabels,
  writeJson,
} from './data-utils.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const RAW_DIR = join(ROOT, 'work', 'data', 'raw');
const CITIES_ZIP = join(RAW_DIR, 'cities15000.zip');
const CITIES_TEXT = join(RAW_DIR, 'geonames-cities15000', 'cities15000.txt');
const OUTPUT_DIR = join(ROOT, 'src', 'data');
const ADMIN_COMMIT = 'c49d495b40ac73eb1a66f6eeae5f8fd10696f035';
const WIKIDATA_COUNTIES = join(ROOT, 'scripts', 'wikidata-county.json');
const ADMIN_BASE = `https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/${ADMIN_COMMIT}/dist`;
const ADMIN_URLS = {
  provinces: `${ADMIN_BASE}/provinces.json`,
  cities: `${ADMIN_BASE}/cities.json`,
  areas: `${ADMIN_BASE}/areas.json`,
};
const GEONAMES_URL = `${GEONAMES_DUMP_URL}cities15000.zip`;

const EXTRA_PROVINCES = [
  { code: '71', name: '台湾省', anchor: 'Taipei', tags: ['island', 'coastal', 'mountain', 'food', 'creative', 'transit'] },
  { code: '81', name: '香港特别行政区', anchor: 'Hong Kong', tags: ['urban', 'coastal', 'transit', 'opportunity', 'expensive', 'diverse', 'heritage'] },
  { code: '82', name: '澳门特别行政区', anchor: 'Macau', tags: ['coastal', 'heritage', 'food', 'urban', 'expensive'] },
];

const PROVINCE_ANCHORS = {
  '11': 'Beijing', '12': 'Tianjin', '13': 'Shijiazhuang', '14': 'Taiyuan', '15': 'Hohhot',
  '21': 'Shenyang', '22': 'Changchun', '23': 'Harbin', '31': 'Shanghai', '32': 'Nanjing',
  '33': 'Hangzhou', '34': 'Hefei', '35': 'Fuzhou', '36': 'Nanchang', '37': 'Jinan',
  '41': 'Zhengzhou', '42': 'Wuhan', '43': 'Changsha', '44': 'Guangzhou', '45': 'Nanning',
  '46': 'Haikou', '50': 'Chongqing', '51': 'Chengdu', '52': 'Guiyang', '53': 'Kunming',
  '54': 'Lhasa', '61': 'Xi’an', '62': 'Lanzhou', '63': 'Xining', '64': 'Yinchuan',
  '65': 'Urumqi', '71': 'Taipei', '81': 'Hong Kong', '82': 'Macau',
};

const PROVINCE_TAGS = {
  北京市: ['urban', 'heritage', 'opportunity', 'transit', 'expensive', 'food'],
  天津市: ['coastal', 'urban', 'heritage', 'food', 'transit'],
  河北省: ['heritage', 'continental', 'mountain', 'affordable'],
  山西省: ['heritage', 'mountain', 'continental', 'affordable'],
  内蒙古自治区: ['nature', 'mountain', 'continental', 'diverse'],
  辽宁省: ['coastal', 'cold', 'opportunity', 'food'],
  吉林省: ['mountain', 'cold', 'nature', 'family'],
  黑龙江省: ['cold', 'nature', 'continental', 'affordable'],
  上海市: ['urban', 'coastal', 'opportunity', 'transit', 'creative', 'expensive'],
  江苏省: ['water', 'heritage', 'opportunity', 'transit', 'food'],
  浙江省: ['coastal', 'water', 'creative', 'opportunity', 'nature'],
  安徽省: ['mountain', 'heritage', 'water', 'affordable'],
  福建省: ['coastal', 'mountain', 'heritage', 'food'],
  江西省: ['mountain', 'water', 'heritage', 'affordable'],
  山东省: ['coastal', 'heritage', 'food', 'mountain'],
  河南省: ['heritage', 'food', 'urban', 'affordable'],
  湖北省: ['river', 'urban', 'heritage', 'food'],
  湖南省: ['food', 'heritage', 'mountain', 'nightlife'],
  广东省: ['coastal', 'food', 'opportunity', 'urban', 'diverse'],
  广西壮族自治区: ['mountain', 'water', 'nature', 'diverse', 'affordable'],
  海南省: ['island', 'tropical', 'coastal', 'nature', 'family'],
  重庆市: ['mountain', 'urban', 'food', 'nightlife', 'heritage', 'river'],
  四川省: ['food', 'mountain', 'nature', 'slow', 'diverse'],
  贵州省: ['mountain', 'nature', 'diverse', 'affordable'],
  云南省: ['mountain', 'diverse', 'nature', 'slow', 'food'],
  西藏自治区: ['mountain', 'nature', 'heritage', 'quiet', 'diverse'],
  陕西省: ['heritage', 'mountain', 'food', 'affordable'],
  甘肃省: ['mountain', 'heritage', 'desert', 'affordable'],
  青海省: ['mountain', 'nature', 'diverse', 'quiet'],
  宁夏回族自治区: ['desert', 'heritage', 'affordable', 'nature'],
  新疆维吾尔自治区: ['mountain', 'desert', 'diverse', 'food', 'nature'],
  台湾省: ['island', 'coastal', 'mountain', 'food', 'creative', 'transit'],
  香港特别行政区: ['urban', 'coastal', 'transit', 'opportunity', 'expensive', 'diverse', 'heritage'],
  澳门特别行政区: ['coastal', 'heritage', 'food', 'urban', 'expensive'],
};

const TAG_HIGHLIGHTS = {
  heritage: '历史街区和旧城肌理是画像中的重要线索',
  food: '饮食文化浓度较高',
  urban: '城市密度与生活服务集中度较高',
  opportunity: '工作与事业机会相对集中',
  transit: '公共交通便利度较高',
  expensive: '机会密集但生活成本压力较高',
  coastal: '海岸与滨水空间影响日常生活',
  mountain: '山地地形与自然可达性较突出',
  water: '江河湖泊构成城市生活背景',
  nature: '自然空间可达性较突出',
  quiet: '安静与私密感较强',
  slow: '日常节奏更偏向留白',
  affordable: '生活成本友好度相对较高',
  creative: '当代创意氛围较活跃',
  nightlife: '夜间活力与社交场景较丰富',
  diverse: '人群与文化构成较多元',
  family: '家庭生活友好度相对较高',
  tropical: '热带气候与湿润环境权重较高',
  cold: '寒冷季节与四季变化权重较高',
  continental: '大陆性气候与季节差异较明显',
  desert: '干燥气候与日照权重较高',
  island: '岛屿地理对生活方式影响明显',
  river: '江河水系与城市发展关系紧密',
  walkable: '适合以步行方式理解城市',
};

// 高辨识度城市采用人工标签增强；标签只影响偏好画像，不是官方分级。
const CURATED_GROUPS = [
  {
    tags: ['urban', 'opportunity', 'transit', 'expensive'],
    names: [
      '北京市', '上海市', '天津市', '重庆市', '广州市', '深圳市', '南京市', '杭州市', '成都市',
      '武汉市', '西安市', '苏州市', '郑州市', '长沙市', '青岛市', '宁波市', '厦门市', '福州市',
      '合肥市', '济南市', '沈阳市', '大连市', '哈尔滨市', '长春市', '昆明市', '南宁市', '贵阳市',
      '石家庄市', '太原市', '南昌市', '海口市', '乌鲁木齐市', '无锡市', '常州市', '佛山市',
      '东莞市', '无锡市', '温州市', '泉州市', '南通市',
    ],
  },
  {
    tags: ['heritage', 'food', 'walkable'],
    names: [
      '北京市', '西安市', '洛阳市', '开封市', '南京市', '杭州市', '苏州市', '扬州市', '绍兴市',
      '泉州市', '漳州市', '潮州市', '景德镇市', '黄山市', '大理白族自治州', '丽江市', '拉萨市',
      '日喀则市', '喀什地区', '吐鲁番市', '大同市', '镇江市', '常州市', '湖州市', '衢州市',
      '安庆市', '赣州市', '南阳市', '商丘市', '信阳市', '荆州市', '襄阳市', '岳阳市',
      '衡阳市', '常德市', '桂林市', '柳州市', '遵义市', '安顺市', '曲阜市', '阆中市',
    ],
  },
  {
    tags: ['coastal', 'food', 'nature'],
    names: [
      '天津市', '秦皇岛市', '唐山市', '沧州市', '大连市', '丹东市', '营口市', '盘锦市',
      '锦州市', '葫芦岛市', '上海市', '南通市', '盐城市', '连云港市', '宁波市', '温州市',
      '台州市', '舟山市', '福州市', '厦门市', '泉州市', '漳州市', '莆田市', '宁德市',
      '青岛市', '烟台市', '威海市', '日照市', '潍坊市', '东营市', '广州市', '深圳市',
      '珠海市', '汕头市', '湛江市', '茂名市', '阳江市', '惠州市', '江门市', '中山市',
      '东莞市', '潮州市', '揭阳市', '北海市', '防城港市', '钦州市', '海口市', '三亚市',
      '三沙市', '台北市', '新北市', '桃园市', '台中市', '台南市', '高雄市', '基隆市',
    ],
  },
  {
    tags: ['mountain', 'nature', 'quiet', 'diverse'],
    names: [
      '重庆市', '昆明市', '大理白族自治州', '丽江市', '迪庆藏族自治州', '怒江傈僳族自治州',
      '西双版纳傣族自治州', '贵阳市', '六盘水市', '安顺市', '毕节市', '铜仁市',
      '黔东南苗族侗族自治州', '黔南布依族苗族自治州', '黔西南布依族苗族自治州', '成都市',
      '绵阳市', '乐山市', '雅安市', '阿坝藏族羌族自治州', '甘孜藏族自治州', '凉山彝族自治州',
      '攀枝花市', '张家界市', '湘西土家族苗族自治州', '怀化市', '郴州市', '黄山市',
      '池州市', '宣城市', '南平市', '三明市', '龙岩市', '丽水市', '衢州市', '宜昌市',
      '十堰市', '恩施土家族苗族自治州', '拉萨市', '林芝市', '昌都市', '山南市', '那曲市',
      '阿里地区', '西宁市', '海东市', '海北藏族自治州', '黄南藏族自治州', '海南藏族自治州',
      '果洛藏族自治州', '玉树藏族自治州', '海西蒙古族藏族自治州', '兰州市', '天水市',
      '张掖市', '酒泉市', '武威市', '定西市', '陇南市', '甘南藏族自治州', '临夏回族自治州',
      '银川市', '固原市', '中卫市', '乌鲁木齐市', '阿勒泰地区', '伊犁哈萨克自治州',
      '博尔塔拉蒙古自治州', '巴音郭楞蒙古自治州', '阿克苏地区', '克孜勒苏柯尔克孜自治州', '和田地区',
    ],
  },
  {
    tags: ['slow', 'affordable', 'nature', 'food'],
    names: [
      '昆山市', '义乌市', '慈溪市', '余姚市', '江阴市', '宜兴市', '常熟市', '张家港市',
      '太仓市', '乐清市', '瑞安市', '海宁市', '桐乡市', '诸暨市', '温岭市', '临海市',
      '晋江市', '石狮市', '福清市', '武夷山市', '荣成市', '龙口市', '青州市', '寿光市',
      '泰兴市', '靖江市', '启东市', '海安市', '如皋市', '溧阳市', '丹阳市', '扬中市',
      '句容市', '胶州市', '平度市', '莱西市', '招远市', '滕州市', '邹城市', '新泰市',
      '肥城市', '乳山市', '海阳市', '都江堰市', '峨眉山市', '康定市', '马尔康市',
      '香格里拉市', '景洪市', '大理市', '腾冲市', '兴义市', '凯里市', '赤水市', '仁怀市',
      '清镇市', '浏阳市', '宁乡市', '醴陵市', '韶山市', '吉首市', '仙桃市', '潜江市',
      '天门市', '汉川市', '应城市', '安陆市', '枣阳市', '宜都市', '当阳市', '枝江市',
      '老河口市', '恩施市', '利川市', '巩义市', '新郑市', '荥阳市', '登封市', '长葛市',
      '禹州市', '林州市', '邓州市', '永城市', '项城市', '济源市', '辛集市', '三河市',
      '霸州市', '涿州市', '迁安市', '武安市', '介休市', '开平市', '台山市', '鹤山市',
      '恩平市', '四会市', '兴宁市', '普宁市', '英德市', '连州市', '高州市', '化州市',
      '信宜市', '吴川市', '雷州市', '陆丰市', '阳春市', '乐昌市', '荔浦市', '东兴市',
      '凭祥市', '桂平市', '北流市', '岑溪市', '靖西市', '平果市', '五指山市', '琼海市',
      '文昌市', '万宁市', '东方市', '石河子市', '阿拉尔市', '库尔勒市', '阿克苏市',
      '喀什市', '伊宁市', '奎屯市', '霍尔果斯市', '安宁市', '宣威市', '楚雄市', '文山市',
      '蒙自市', '弥勒市', '瑞丽市', '芒市', '泸水市', '盘州市', '都匀市', '福泉市',
      '彭州市', '邛崃市', '崇州市', '简阳市', '广汉市', '什邡市', '绵竹市', '江油市',
    ],
  },
];

const CURATED_TAGS = new Map();
for (const group of CURATED_GROUPS) {
  for (const name of group.names) {
    const tags = CURATED_TAGS.get(name) ?? new Set();
    for (const tag of group.tags) tags.add(tag);
    CURATED_TAGS.set(name, tags);
  }
}

const COASTAL_PROVINCES = new Set(['12', '13', '21', '31', '32', '33', '35', '37', '44', '45', '46', '71', '81', '82']);
const MOUNTAIN_PROVINCES = new Set(['14', '15', '22', '23', '34', '35', '36', '42', '43', '45', '50', '51', '52', '53', '54', '61', '62', '63', '64', '65', '71']);
const AUTONOMOUS_PROVINCES = new Set(['15', '45', '54', '64', '65', '71']);
const COLD_PROVINCES = new Set(['15', '21', '22', '23']);
const DRY_PROVINCES = new Set(['15', '62', '63', '64', '65']);

function extractCitiesText() {
  if (existsSync(CITIES_TEXT)) return;
  if (!existsSync(CITIES_ZIP)) throw new Error('缺少 cities15000.zip，无法提取城市文本');
  mkdirSync(dirname(CITIES_TEXT), { recursive: true });
  if (process.platform === 'win32') {
    const escapedZip = CITIES_ZIP.replaceAll("'", "''");
    const escapedDirectory = dirname(CITIES_TEXT).replaceAll("'", "''");
    execFileSync('powershell.exe', [
      '-NoProfile',
      '-Command',
      `Expand-Archive -LiteralPath '${escapedZip}' -DestinationPath '${escapedDirectory}' -Force`,
    ], { stdio: 'inherit' });
    return;
  }
  execFileSync('unzip', ['-qo', CITIES_ZIP, '-d', dirname(CITIES_TEXT)], { stdio: 'inherit' });
}

function adminNameVariants(name) {
  const variants = new Set([name]);
  const withoutSuffix = name.replace(/(特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区|省|市|地区|盟|县|区)$/u, '');
  variants.add(withoutSuffix);
  const withoutEthnic = withoutSuffix
    .replace(/(蒙古|藏|羌|彝|苗|侗|布依|朝鲜|哈尼|傣|白|傈僳|景颇|土家|柯尔克孜|哈萨克|回|维吾尔|壮)族?/gu, '')
    .replace(/自治州$/u, '');
  variants.add(withoutEthnic);
  return [...variants].filter((item) => item.length >= 2);
}

function buildGeoIndex(cities) {
  const index = new Map();
  for (const city of cities) {
    for (const alias of [city.name, city.asciiName, ...city.alternates]) {
      if (!alias) continue;
      const keys = new Set([normalizeName(alias)]);
      if (/[\u3400-\u9fff]/u.test(alias)) {
        for (const variant of adminNameVariants(alias)) keys.add(normalizeName(variant));
      }
      for (const key of keys) {
        const bucket = index.get(key) ?? [];
        if (!bucket.some((item) => item.id === city.id)) bucket.push(city);
        bucket.sort((a, b) => b.population - a.population || a.id - b.id);
        index.set(key, bucket);
      }
    }
  }
  return index;
}

function findGeo(index, names, expected) {
  const candidates = new Map();
  for (const name of names) {
    for (const variant of adminNameVariants(name)) {
      for (const city of index.get(normalizeName(variant)) ?? []) candidates.set(city.id, city);
    }
  }
  if (candidates.size === 0) return undefined;
  const list = [...candidates.values()];
  if (expected) {
    // 县级单位同名别名较多，优先选择靠近父级坐标的记录；超过 8 度则不视为有效匹配。
    const maxDistance = expected.scope === 'cn-province' ? 9 : 5;
    const nearby = list
      .map((city) => ({
        city,
        distance: Math.hypot(city.latitude - expected.latitude, city.longitude - expected.longitude),
      }))
      .filter((item) => item.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance || b.city.population - a.city.population);
    return nearby[0]?.city;
  }
  return list.sort((a, b) => b.population - a.population || a.id - b.id)[0];
}

function inferTags(name, provinceCode, level) {
  const tags = new Set();
  if (level === 'province' && COASTAL_PROVINCES.has(provinceCode)) tags.add('coastal');
  if (MOUNTAIN_PROVINCES.has(provinceCode)) {
    tags.add('mountain');
    tags.add('nature');
  }
  if (AUTONOMOUS_PROVINCES.has(provinceCode)) tags.add('diverse');
  if (COLD_PROVINCES.has(provinceCode)) tags.add('cold');
  if (DRY_PROVINCES.has(provinceCode)) tags.add('continental');
  if (provinceCode === '46' || provinceCode === '71' || provinceCode === '81' || provinceCode === '82') {
    tags.add('island');
    tags.add('coastal');
  }
  if (level !== 'province' && COASTAL_PROVINCES.has(provinceCode) && /海|港|岛|湾|滩/u.test(name)) tags.add('coastal');
  if (/山|岭|峰|峡|岩|原|川/u.test(name)) {
    tags.add('mountain');
    tags.add('nature');
  }
  if (/江|河|湖|溪|泉|泽|水|源|海|港|湾/u.test(name)) tags.add('water');
  if (level === 'county') {
    tags.add('slow');
    tags.add('affordable');
  }
  return tags;
}

function chinaBaseFeatures({ level, row, provinceCode, tags }) {
  const fallbackPopulation = level === 'province' ? 0.66 : level === 'prefecture' ? 0.46 : 0.3;
  const populationScore = row?.population
    ? clamp((Math.log10(row.population) - 4) / 3.5)
    : fallbackPopulation;
  const densityScore = row?.density
    ? clamp((Math.log10(row.density) - 1.4) / 2.2)
    : 0;
  const latitude = row?.latitude ?? 32;
  const longitude = row?.longitude ?? 110;
  const absoluteLatitude = Math.abs(latitude);
  const coastal = tags.has('coastal') || tags.has('island');
  const mountain = tags.has('mountain');
  const water = tags.has('water') || tags.has('river');
  const levelBoost = level === 'province' ? 0.14 : level === 'prefecture' ? 0.06 : 0;
  const south = clamp((35 - latitude) / 25);
  const west = clamp((110 - longitude) / 35);
  const humidity = clamp(0.42 + south * 0.28 + (coastal ? 0.12 : 0) - west * 0.14);
  const urban = clamp(0.12 + populationScore * 0.54 + densityScore * 0.24 + levelBoost);
  const safety = clamp(0.67 + (level === 'county' ? 0.05 : 0) - populationScore * 0.03);
  const affordability = clamp(0.91 - populationScore * 0.4 + (level === 'county' ? 0.08 : 0));
  return {
    warmth: clamp(1 - Math.max(absoluteLatitude - 17, 0) / 36 + south * 0.05),
    seasonality: clamp(0.15 + Math.max(absoluteLatitude - 18, 0) / 35),
    sunshine: clamp(0.58 + west * 0.18 + (tags.has('desert') ? 0.12 : 0) - humidity * 0.12),
    humidity,
    coastal: coastal ? 0.7 : 0.08,
    mountain: mountain ? 0.68 : 0.18,
    water: clamp(0.24 + (water ? 0.38 : 0) + (coastal ? 0.2 : 0)),
    green: clamp(0.38 + humidity * 0.22 + (mountain ? 0.1 : 0)),
    urbanIntensity: urban,
    slowPace: clamp(0.77 - urban * 0.48 + (level === 'county' ? 0.08 : 0)),
    walkability: clamp(0.25 + populationScore * 0.4 + levelBoost),
    transit: clamp(0.18 + populationScore * 0.54 + levelBoost),
    nightlife: clamp(0.17 + populationScore * 0.5 + levelBoost * 0.6),
    heritage: clamp(0.35 + populationScore * 0.14 + levelBoost * 0.4),
    creativity: clamp(0.24 + populationScore * 0.36 + (coastal ? 0.05 : 0)),
    food: clamp(0.45 + populationScore * 0.2 + south * 0.05),
    openness: clamp(0.34 + urban * 0.2 + (coastal ? 0.07 : 0)),
    diversity: clamp(0.31 + (tags.has('diverse') ? 0.24 : 0) + populationScore * 0.1),
    affordability,
    safety,
    opportunity: clamp(0.16 + populationScore * 0.68 + levelBoost),
    natureAccess: clamp(0.3 + (mountain ? 0.25 : 0) + (water ? 0.12 : 0) + (coastal ? 0.1 : 0)),
    quietness: clamp(0.83 - urban * 0.44 + (level === 'county' ? 0.07 : 0)),
    familyFriendly: clamp(0.45 + safety * 0.18 + affordability * 0.16 + (mountain || coastal ? 0.06 : 0)),
  };
}

function blendFeatures(parentFeatures, ownBase) {
  const result = {};
  for (const [key, value] of Object.entries(ownBase)) {
    result[key] = parentFeatures?.[key] == null ? value : parentFeatures[key] * 0.58 + value * 0.42;
  }
  return result;
}

function makeHighlights(tags, features, profileLevel, parentName) {
  const highlights = [
    profileLevel === 'curated'
      ? '精选画像在基础派生值上叠加人工城市标签'
      : parentName
        ? `派生画像以${parentName}为父级基础并结合本地坐标偏移`
        : '派生画像由行政层级、坐标与人口规模启发式生成',
  ];
  for (const tag of tags) {
    const text = TAG_HIGHLIGHTS[tag];
    if (text && !highlights.includes(text)) highlights.push(text);
    if (highlights.length === 3) break;
  }
  if (highlights.length < 2) highlights.push(`画像中相对突出的维度：${topFeatureLabels(features, 3).join('、')}`);
  return highlights.slice(0, 3);
}

function buildSources(geo) {
  const sources = [ADMIN_URLS.provinces, ADMIN_URLS.cities, ADMIN_URLS.areas, GEONAMES_URL];
  if (geo) sources.push(`https://www.geonames.org/${geo.id}`);
  return sources;
}

async function main() {
  if (!existsSync(CITIES_TEXT)) {
    await ensureDownload(GEONAMES_URL, CITIES_ZIP, 'GeoNames cities15000', 1_000_000);
    extractCitiesText();
  }
  await ensureDownload(ADMIN_URLS.provinces, join(RAW_DIR, 'provinces.json'), '行政区划省级数据', 500);
  await ensureDownload(ADMIN_URLS.cities, join(RAW_DIR, 'cities.json'), '行政区划地级数据', 5_000);
  await ensureDownload(ADMIN_URLS.areas, join(RAW_DIR, 'areas.json'), '行政区划县级数据', 50_000);

  const rawProvinces = await readJson(join(RAW_DIR, 'provinces.json'));
  const rawCities = await readJson(join(RAW_DIR, 'cities.json'));
  const rawAreas = await readJson(join(RAW_DIR, 'areas.json'));
  const wikidataCounties = await readJson(WIKIDATA_COUNTIES).catch(() => ({}));
  const provinces = [...rawProvinces, ...EXTRA_PROVINCES];
  const provinceByCode = new Map(provinces.map((province) => [province.code, province]));
  const geoIndex = buildGeoIndex(parseGeoNames(CITIES_TEXT).filter((city) => ['CN', 'HK', 'MO', 'TW'].includes(city.countryCode)));

  const provinceProfiles = [];
  for (const province of provinces) {
    const anchor = findGeo(geoIndex, [PROVINCE_ANCHORS[province.code], province.name]);
    if (!anchor) console.warn(`未匹配省级代表坐标：${province.name}`);
    const tags = new Set([...(PROVINCE_TAGS[province.name] ?? []), ...inferTags(province.name, province.code, 'province')]);
    const row = anchor ?? { latitude: 35, longitude: 105, population: 0 };
    const features = createFeatures(
      chinaBaseFeatures({ level: 'province', row, provinceCode: province.code, tags }),
      `cn-province-${province.code}`,
      [...tags],
    );
    const traits = topFeatureLabels(features, 3);
    provinceProfiles.push({
      id: `cn-province-${province.code}`,
      name: province.name,
      country: '中国',
      countryCode: 'CN',
      admin: province.name,
      scope: 'cn-province',
      latitude: round(row.latitude, 5),
      longitude: round(row.longitude, 5),
      profileLevel: 'curated',
      summary: `${province.name}以${PROVINCE_ANCHORS[province.code]}作为代表坐标，画像突出${traits.join('、')}。数值由行政层级、代表城市坐标和人工省级规则派生，不代表官方排名或统计评价。`,
      highlights: makeHighlights(tags, features, 'curated'),
      features,
      sources: buildSources(anchor),
    });
  }

  const municipalityCodes = new Set(['11', '12', '31', '50']);
  const municipalityRows = rawProvinces
    .filter((province) => municipalityCodes.has(province.code))
    .map((province) => ({
      code: `${province.code}01`,
      name: province.name,
      provinceCode: province.code,
      directMunicipality: true,
    }));
  const cityRows = rawCities.filter((city) =>
    /(市|地区|自治州|盟)$/u.test(city.name) &&
    !['市辖区', '省直辖县级行政区划', '自治区直辖县级行政区划', '县'].includes(city.name),
  );
  const prefectureRows = [...cityRows, ...municipalityRows];
  const prefectureProfiles = [];

  for (const city of prefectureRows) {
    const province = provinceByCode.get(city.provinceCode);
    if (!province) continue;
    const geo = findGeo(geoIndex, [city.name]);
    const curated = CURATED_TAGS.has(city.name);
    const tags = new Set([
      ...(curated ? CURATED_TAGS.get(city.name) : []),
      ...inferTags(city.name, city.provinceCode, 'prefecture'),
    ]);
    const provinceProfile = provinceProfiles.find((item) => item.id === `cn-province-${city.provinceCode}`);
    const row = geo ?? {
      latitude: provinceProfile.latitude + (hashUnit(city.code, 'lat') - 0.5) * 0.35,
      longitude: provinceProfile.longitude + (hashUnit(city.code, 'lon') - 0.5) * 0.45,
      population: 0,
    };
    const features = createFeatures(
      chinaBaseFeatures({ level: 'prefecture', row, provinceCode: city.provinceCode, tags }),
      `cn-prefecture-${city.code}`,
      [...tags],
    );
    const profileLevel = curated ? 'curated' : 'derived';
    const traits = topFeatureLabels(features, 3);
    prefectureProfiles.push({
      id: `cn-prefecture-${city.code}`,
      name: city.name,
      country: '中国',
      countryCode: 'CN',
      admin: province.name,
      scope: 'cn-prefecture',
      latitude: round(row.latitude, 5),
      longitude: round(row.longitude, 5),
      ...(geo?.population ? { population: geo.population } : {}),
      profileLevel,
      summary: `${city.name}位于${province.name}，画像突出${traits.join('、')}。${profileLevel === 'curated' ? '该候选叠加了人工城市标签' : '该候选按父级省份、坐标、人口规模及地理线索派生'}，结果用于偏好匹配而非官方统计。`,
      highlights: makeHighlights(tags, features, profileLevel),
      features,
      sources: buildSources(geo),
    });
  }

  const prefectureByCode = new Map(prefectureProfiles.map((city) => [city.id.replace('cn-prefecture-', ''), city]));
  const countyAreas = rawAreas.filter((area) => {
    const isDirectAdministeredPrefecture = area.code.slice(0, 4) === area.cityCode && area.code.endsWith('00');
    return !isDirectAdministeredPrefecture;
  });
  const countyProfiles = [];

  for (const area of countyAreas) {
    const province = provinceByCode.get(area.provinceCode);
    if (!province) continue;
    const provinceProfile = provinceProfiles.find((item) => item.id === `cn-province-${area.provinceCode}`);
    const parent = prefectureByCode.get(area.cityCode) ?? provinceProfile;
    if (parent.name === area.name) continue;
    const geo = findGeo(geoIndex, [area.name], parent);
    const wiki = wikidataCounties[area.code];
    const curated = CURATED_TAGS.has(area.name);
    const tags = new Set([
      ...(curated ? CURATED_TAGS.get(area.name) : []),
      ...inferTags(area.name, area.provinceCode, 'county'),
    ]);
    const wikiPopulation = Number(wiki?.population);
    const wikiArea = Number(wiki?.area);
    const wikiElevation = Number(wiki?.elevation);
    const wikiHasCoordinate = Number.isFinite(Number(wiki?.latitude)) && Number.isFinite(Number(wiki?.longitude));
    const geoPopulation = area.name.endsWith('市') && (geo?.population ?? 0) < 2_000_000 ? (geo?.population ?? 0) : 0;
    const population = wikiPopulation > 0 ? wikiPopulation : geoPopulation;
    const areaSize = wikiArea > 0 ? wikiArea : undefined;
    const density = population > 0 && areaSize > 0 ? population / areaSize : undefined;
    const row = {
      latitude: wikiHasCoordinate ? Number(wiki.latitude) : geo?.latitude ?? parent.latitude + (hashUnit(area.code, 'lat') - 0.5) * 0.28,
      longitude: wikiHasCoordinate ? Number(wiki.longitude) : geo?.longitude ?? parent.longitude + (hashUnit(area.code, 'lon') - 0.5) * 0.34,
      population: Number.isFinite(population) ? population : 0,
      area: areaSize,
      elevation: Number.isFinite(wikiElevation) ? wikiElevation : geo?.elevation,
      density,
    };
    const ownBase = chinaBaseFeatures({ level: 'county', row, provinceCode: area.provinceCode, tags });
    const features = createFeatures(
      blendFeatures(parent.features, ownBase),
      `cn-county-${area.code}`,
      [...tags],
    );
    const profileLevel = curated ? 'curated' : 'derived';
    const traits = topFeatureLabels(features, 3);
    countyProfiles.push({
      id: `cn-county-${area.code}`,
      name: area.name,
      country: '中国',
      countryCode: 'CN',
      admin: parent.name === province.name ? province.name : `${province.name} / ${parent.name}`,
      scope: 'cn-county',
      latitude: round(row.latitude, 5),
      longitude: round(row.longitude, 5),
      ...(row.population ? { population: row.population } : {}),
      ...(row.area ? { area: round(row.area, 2) } : {}),
      ...(row.elevation ? { elevation: round(row.elevation, 1) } : {}),
      ...(wiki?.image ? { imageUrl: String(wiki.image).replace(/^http:/, 'https:'), imageSourceUrl: String(wiki.image).replace(/^http:/, 'https:').replace('/wiki/Special:FilePath/', '/wiki/File:') } : {}),
      ...(wiki?.website ? { website: String(wiki.website) } : {}),
      ...(wiki?.qid ? { wikidataId: `Q${wiki.qid}` } : {}),
      profileLevel,
      summary: `${area.name}属于${province.name}${parent.name === province.name ? '' : `的${parent.name}行政范围`}，画像突出${traits.join('、')}。${row.population ? `公开资料记录人口约${Number(row.population).toLocaleString('zh-CN')}，` : ''}${row.area ? `面积约${Number(row.area).toLocaleString('zh-CN')}平方公里，` : ''}${profileLevel === 'curated' ? '该候选在父级画像上叠加人工地方标签' : '该候选由父级画像、坐标、人口、面积与地理特征派生'}，结果用于偏好匹配而非官方统计。`,
      highlights: makeHighlights(tags, features, profileLevel, parent.name),
      features,
      sources: [...new Set([...buildSources(geo), ...(wiki?.qid ? [`https://www.wikidata.org/wiki/Q${wiki.qid}`] : []), ...(wiki?.website ? [String(wiki.website)] : [])])],
    });
  }

  const imageOwners = new Map();
  for (const city of countyProfiles) {
    if (!city.imageUrl) continue;
    const owners = imageOwners.get(city.imageUrl) ?? [];
    owners.push(city);
    imageOwners.set(city.imageUrl, owners);
  }
  for (const [imageUrl, owners] of imageOwners) {
    if (owners.length <= 1) continue;
    const decoded = decodeURIComponent(imageUrl);
    const namedOwners = owners.filter((city) => decoded.includes(city.name.replace(/(市|区|县|旗)$/u, '')));
    for (const city of owners) {
      if (namedOwners.length === 1 && namedOwners[0].id === city.id) continue;
      delete city.imageUrl;
      delete city.imageSourceUrl;
    }
  }

  provinceProfiles.sort((a, b) => a.id.localeCompare(b.id));
  prefectureProfiles.sort((a, b) => a.id.localeCompare(b.id));
  countyProfiles.sort((a, b) => a.id.localeCompare(b.id));

  const allChinese = [...provinceProfiles, ...prefectureProfiles, ...countyProfiles];
  const ids = new Set(allChinese.map((city) => city.id));
  if (ids.size !== allChinese.length) throw new Error('中国候选 ID 不唯一');
  if (provinceProfiles.length !== 34) throw new Error(`省级候选数量异常：${provinceProfiles.length}`);
  if (prefectureProfiles.length < 300) throw new Error(`地级市候选数量不足：${prefectureProfiles.length}`);
  if (countyProfiles.length < 2800) throw new Error(`县级单位候选数量不足：${countyProfiles.length}`);
  const curatedCount = allChinese.filter((city) => city.profileLevel === 'curated').length;
  if (curatedCount < 100) throw new Error(`精选画像不足 100 个：${curatedCount}`);

  await writeJson(join(OUTPUT_DIR, 'cities.cn-province.json'), provinceProfiles);
  await writeJson(join(OUTPUT_DIR, 'cities.cn-prefecture.json'), prefectureProfiles);
  await writeJson(join(OUTPUT_DIR, 'cities.cn-county.json'), countyProfiles);
  const derivedCount = allChinese.length - curatedCount;
  console.log(`中国候选已生成：省级 ${provinceProfiles.length}，地级 ${prefectureProfiles.length}，县级单位 ${countyProfiles.length}；精选 ${curatedCount}，派生 ${derivedCount}。`);
}

main().catch((error) => {
  console.error(`中国数据生成失败：${error.stack || error.message}`);
  process.exitCode = 1;
});







