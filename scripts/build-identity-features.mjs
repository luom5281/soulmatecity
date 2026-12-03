import fs from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TYPES_PATH = join(ROOT, 'src', 'types.ts');
const DATA_DIR = join(ROOT, 'src', 'data');
const WIKI_GLOBAL = join(ROOT, 'scripts', 'wiki-extracts-global.json');
const WIKI_CHINA = join(ROOT, 'scripts', 'wiki-extracts-china.json');
const OFFICIAL_COUNTY = join(ROOT, 'scripts', 'official-county-facts.json');

const CITY_FILES = [
  join(DATA_DIR, 'cities.global.json'),
  join(DATA_DIR, 'cities.cn-province.json'),
  join(DATA_DIR, 'cities.cn-prefecture.json'),
  join(DATA_DIR, 'cities.cn-county.json'),
];

// 45 个新增维度均配有中英文关键词；权重只决定命中后的上调幅度，不引入随机扰动。
const KEYWORD_RULES = {
  island: ['岛', '岛屿', '海岛', '列岛', '群岛', '半岛', 'island', 'islands', 'isle', 'archipelago', 'atoll', 'insular'],
  desert: ['沙漠', '荒漠', '戈壁', '干旱', '绿洲', '沙丘', 'desert', 'arid', 'dune', 'dunes', 'oasis', 'sahara'],
  plateau: ['高原', '海拔', '青藏高原', '云贵高原', '黄土高原', 'plateau', 'highland', 'highlands', 'altiplano', 'tibetan plateau'],
  lake: ['湖', '湖泊', '湖畔', '湖滨', '湖区', 'lake', 'lakes', 'lacustrine', 'lakeside', 'lakefront'],
  riverDelta: ['三角洲', '河口', '入海口', '冲积平原', '江口', 'delta', 'estuary', 'river mouth', 'alluvial plain'],
  waterfrontLife: ['滨水', '临水', '河畔', '江畔', '湖畔', '海滨', '海滩', '外滩', '码头', '渡口', 'waterfront', 'riverside', 'lakeside', 'seafront', 'boardwalk', 'harborfront'],
  hillTown: ['山城', '丘陵', '山坡', '依山', '梯坎', '山地城市', 'hilly', 'hillside', 'mountain town', 'terraced city', 'sloping city'],
  compactUrban: ['老城', '历史城区', '中心城区', '高密度', '密集', '巷弄', '窄街', '紧凑', 'dense', 'compact', 'high-density', 'old quarter', 'walkable center'],
  gridStreet: ['棋盘', '方格路网', '网格', '中轴线', '正交路网', 'grid', 'gridiron', 'orthogonal street', 'planned street', 'street grid'],
  organicStreet: ['胡同', '弄堂', '街巷', '弯曲', '不规则', '依地形', '巷', 'alley', 'alleyway', 'lane', 'winding street', 'organic street', 'medieval street'],
  oldTownFabric: ['古城', '老城', '历史城区', '旧城', '古镇', '历史街区', '历史风貌', 'old town', 'historic district', 'old quarter', 'medina', 'casbah'],
  modernDistrict: ['新区', '开发区', '中央商务区', '新城', '摩天', '高楼', '现代化', 'new town', 'new district', 'cbd', 'skyscraper', 'modern district', 'development zone'],
  publicSpace: ['广场', '公园', '步行街', '公共空间', '绿地', '河岸公园', 'plaza', 'square', 'park', 'promenade', 'public space', 'public square'],
  traditionalArchitecture: ['传统建筑', '古建筑', '民居', '祠堂', '四合院', '土楼', '徽派', '木构', 'traditional architecture', 'vernacular architecture', 'courtyard house', 'wooden architecture'],
  arcadeArchitecture: ['骑楼', '拱廊', '骑楼街', 'qilou', 'arcade', 'arcades', 'colonnade', 'covered walkway'],
  industrialHeritage: ['工业遗产', '老工厂', '厂房', '矿区', '铁路遗产', '仓库', '工业遗址', 'industrial heritage', 'industrial site', 'factory', 'mill', 'mining site', 'railway heritage', 'warehouse'],
  adaptiveReuse: ['改造', '再生', '城市更新', '创意园', '艺术区', '文创园', '旧厂房', 'adaptive reuse', 'regeneration', 'converted factory', 'creative district', 'revitalization', 'reuse'],
  religiousHeritage: ['寺', '庙', '教堂', '清真寺', '道观', '宗教', '朝圣', '祠', 'temple', 'church', 'mosque', 'synagogue', 'pilgrimage', 'religious heritage'],
  museumScene: ['博物馆', '美术馆', '展览馆', '纪念馆', '艺术馆', 'museum', 'museums', 'gallery', 'art gallery', 'exhibition'],
  performingArts: ['剧院', '音乐厅', '歌剧', '戏剧', '演出', '交响乐团', '戏曲', 'theater', 'theatre', 'concert hall', 'opera', 'performing arts', 'orchestra'],
  indieCulture: ['独立文化', '地下音乐', '先锋艺术', '小众', '文艺', '独立书店', 'indie', 'underground music', 'alternative culture', 'avant-garde', 'subculture', 'independent bookstore'],
  festivalCulture: ['节庆', '节日', '庆典', '庙会', '灯会', '狂欢节', '民俗节', 'festival', 'carnival', 'celebration', 'festival culture', 'folk festival'],
  portEconomy: ['港口', '码头', '航运', '海运', '海关', '集装箱', '外贸', '港区', 'port', 'harbor', 'harbour', 'shipping', 'maritime', 'container terminal', 'foreign trade'],
  manufacturingEconomy: ['制造业', '工业基地', '工厂', '汽车工业', '钢铁', '机械', '电子制造', '化工', 'manufacturing', 'industry', 'factory', 'automotive', 'steel', 'machinery', 'electronics manufacturing'],
  resourceEconomy: ['矿业', '石油', '煤炭', '天然气', '资源型', '能源基地', '采掘', 'mining', 'oil', 'coal', 'natural gas', 'resource economy', 'energy extraction'],
  techEconomy: ['科技', '高新技术', '高新区', '软件', '互联网', '信息技术', '研发', '科创', '数字经济', 'technology', 'high-tech', 'software', 'internet', 'information technology', 'innovation', 'research park'],
  financialEconomy: ['金融', '银行', '证券', '保险', '交易所', '华尔街', '金融中心', 'finance', 'financial', 'banking', 'stock exchange', 'insurance', 'fintech'],
  tourismEconomy: ['旅游', '景区', '游客', '名胜', '度假', '观光', '旅行', 'tourism', 'tourist', 'resort', 'sightseeing', 'travel destination', 'heritage tourism'],
  agricultureEconomy: ['农业', '农产品', '粮食', '果园', '渔业', '乡村', '农耕', '茶园', 'agriculture', 'farming', 'agricultural', 'crop', 'orchard', 'fishery', 'rural'],
  universityCity: ['大学', '高校', '学院', '学府', '科研院所', '学生城', 'university', 'college', 'campus', 'higher education', 'academic city', 'college town'],
  cafeCulture: ['咖啡', '咖啡馆', '咖啡店', '咖啡文化', 'coffee', 'café', 'cafe', 'coffee shop', 'coffee culture'],
  teaCulture: ['茶文化', '茶馆', '茶园', '饮茶', '茶市', 'tea culture', 'teahouse', 'tea house', 'tea garden'],
  breakfastCulture: ['早餐', '早茶', '早点', '晨间市场', 'breakfast', 'morning market', 'dim sum', 'breakfast culture'],
  nightMarketCulture: ['夜市', '夜宵', '小吃', '大排档', '夜间市集', 'night market', 'street food', 'late-night food', 'food stall'],
  cyclingCulture: ['自行车', '骑行', '单车', '绿道', '自行车道', 'cycling', 'bicycle', 'bike lane', 'bike-friendly', 'cycle path'],
  marketCulture: ['市场', '集市', '菜市场', '商贸', '交易市场', 'market', 'marketplace', 'bazaar', 'trade fair'],
  communityLife: ['社区', '邻里', '居民', '村落', '街坊', '社群', 'community', 'neighborhood', 'neighbourhood', 'residents', 'village life'],
  regionalHub: ['省会', '首府', '区域中心', '中心城市', '门户城市', '区域枢纽', 'regional center', 'regional hub', 'regional capital', 'gateway city'],
  transportHub: ['交通枢纽', '铁路枢纽', '高铁', '机场', '火车站', '地铁', '公路枢纽', 'transport hub', 'railway hub', 'airport', 'railway station', 'metro', 'transportation center'],
  internationalLinks: ['国际', '外籍', '领事馆', '使领馆', '国际机场', '外贸', '移民', '国际化', 'international', 'foreign', 'consulate', 'diplomatic', 'global city', 'immigrant', 'export'],
  sportsCulture: ['体育', '球场', '足球', '篮球', '奥运', '马拉松', '赛事', '体育场', 'sports', 'stadium', 'football', 'basketball', 'olympic', 'marathon'],
  strongIdentity: ['地标', '标志性', '象征', '城市名片', '世界遗产', '闻名', '独特', 'iconic', 'landmark', 'symbol', 'world heritage', 'famous', 'distinctive'],
  planningCulture: ['城市规划', '城市设计', '新城规划', '花园城市', '城市轴线', '总体规划', 'urban planning', 'master plan', 'urban design', 'garden city', 'planned city'],
  greenGovernance: ['生态城市', '低碳', '可持续', '环保', '公园城市', '森林城市', '绿色治理', 'green city', 'ecological city', 'low-carbon', 'sustainable', 'environmental governance', 'eco-city'],
  preservationPolicy: ['遗产保护', '历史保护', '文物保护', '历史风貌保护', '修缮', '保护区', 'conservation', 'preservation', 'restoration', 'heritage protection', 'listed building'],
};

const TAG_GROUPS = [
  { label: '地理空间', keys: ['coastal', 'mountain', 'water', 'green', 'island', 'desert', 'plateau', 'lake', 'riverDelta', 'waterfrontLife', 'hillTown', 'natureAccess'] },
  { label: '历史', keys: ['heritage', 'oldTownFabric', 'traditionalArchitecture', 'arcadeArchitecture', 'industrialHeritage', 'religiousHeritage', 'preservationPolicy'] },
  { label: '文化', keys: ['creativity', 'museumScene', 'performingArts', 'indieCulture', 'festivalCulture', 'food', 'sportsCulture'] },
  { label: '经济', keys: ['opportunity', 'portEconomy', 'manufacturingEconomy', 'resourceEconomy', 'techEconomy', 'financialEconomy', 'tourismEconomy', 'agricultureEconomy', 'universityCity', 'marketCulture'] },
  { label: '社会', keys: ['communityLife', 'diversity', 'openness', 'safety', 'familyFriendly', 'quietness'] },
  { label: '治理', keys: ['planningCulture', 'greenGovernance', 'preservationPolicy', 'publicSpace'] },
  { label: '符号网络', keys: ['strongIdentity', 'regionalHub', 'transportHub', 'internationalLinks', 'transit'] },
];

const SCOPE_LABELS = {
  global: '全球城市',
  'cn-province': '省级行政区',
  'cn-prefecture': '地级行政区',
  'cn-county': '县级行政区',
};

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const round = (value, digits = 3) => Math.round(value * 10 ** digits) / 10 ** digits;

function parseTypes(text) {
  const keyBlock = /export const FEATURE_KEYS = \[([\s\S]*?)\] as const;/u.exec(text)?.[1];
  const labelBlock = /export const FEATURE_LABELS: Record<FeatureKey, string> = \{([\s\S]*?)\n\};/u.exec(text)?.[1];
  if (!keyBlock || !labelBlock) throw new Error('无法解析 src/types.ts 的特征定义');
  const keys = [...keyBlock.matchAll(/'([^']+)'/gu)].map((match) => match[1]);
  const labels = Object.fromEntries([...labelBlock.matchAll(/(\w+):\s*'([^']+)'/gu)].map((match) => [match[1], match[2]]));
  if (keys.length !== 69) throw new Error(`FEATURE_KEYS 数量异常：${keys.length}`);
  if (keys.some((key) => !labels[key])) throw new Error('FEATURE_LABELS 未覆盖全部特征');
  return { keys, labels };
}

function median(values) {
  if (values.length === 0) return 0.5;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function normalizeText(text) {
  return String(text ?? '').toLowerCase().replace(/\s+/gu, ' ').trim();
}

function countMatches(text, keyword) {
  const normalizedKeyword = keyword.toLowerCase();
  if (/^[\x00-\x7f\s-]+$/u.test(normalizedKeyword)) {
    const escaped = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&').replace(/\s+/gu, '\\s+');
    return [...text.matchAll(new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, 'gu'))].length;
  }
  let count = 0;
  let cursor = 0;
  while (cursor < text.length) {
    const index = text.indexOf(normalizedKeyword, cursor);
    if (index < 0) break;
    count += 1;
    cursor = index + normalizedKeyword.length;
  }
  return count;
}

function keywordEvidence(text, feature) {
  const matches = [];
  for (const keyword of KEYWORD_RULES[feature]) {
    const count = countMatches(text, keyword);
    if (count > 0) matches.push({ keyword, count });
  }
  const boost = Math.min(0.56, matches.length * 0.105);
  return { matches, boost };
}

function featureContext(city) {
  const population = Number(city.population) || 0;
  const area = Number(city.area) || 0;
  const density = population > 0 && area > 0 ? population / area : 0;
  const elevation = Number(city.elevation) || 0;
  const f = city.features ?? {};
  return {
    city,
    f,
    population,
    area,
    density,
    elevation,
    populationScore: clamp((Math.log10(population + 1) - 4) / 3.2),
    densityScore: density > 0 ? clamp((Math.log10(density + 1) - 2) / 2.2) : 0,
    elevationScore: clamp(elevation / 3000),
    scopeBoost: city.scope === 'cn-province' ? 0.25 : city.scope === 'cn-prefecture' ? 0.14 : city.scope === 'global' ? 0.07 : 0,
  };
}

function structuredPrior(feature, context) {
  const { f, populationScore, densityScore, elevationScore, scopeBoost } = context;
  const maxOld = Math.max(...Object.values(f).map(Number).filter(Number.isFinite), 0);
  const dryness = clamp((Number(f.sunshine) || 0) - (Number(f.humidity) || 0));
  switch (feature) {
    case 'island': return 0.03 + f.coastal * 0.28;
    case 'desert': return 0.03 + dryness * 0.24 + (1 - f.humidity) * 0.08;
    case 'plateau': return 0.03 + elevationScore * 0.58 + f.mountain * 0.1;
    case 'lake': return 0.04 + f.water * 0.2 + f.quietness * 0.05;
    case 'riverDelta': return 0.03 + f.water * 0.2 + f.coastal * 0.1;
    case 'waterfrontLife': return 0.05 + f.water * 0.23 + f.coastal * 0.14 + f.natureAccess * 0.07;
    case 'hillTown': return 0.04 + f.mountain * 0.3 + elevationScore * 0.24;
    case 'compactUrban': return 0.05 + f.urbanIntensity * 0.22 + densityScore * 0.18 + f.walkability * 0.11;
    case 'gridStreet': return 0.07 + f.urbanIntensity * 0.11 + f.walkability * 0.09 + f.transit * 0.07;
    case 'organicStreet': return 0.05 + f.heritage * 0.17 + f.mountain * 0.11 + f.walkability * 0.08;
    case 'oldTownFabric': return 0.04 + f.heritage * 0.4;
    case 'modernDistrict': return 0.05 + f.urbanIntensity * 0.17 + f.opportunity * 0.12 + f.creativity * 0.07;
    case 'publicSpace': return 0.07 + f.green * 0.17 + f.walkability * 0.14 + f.familyFriendly * 0.11;
    case 'traditionalArchitecture': return 0.04 + f.heritage * 0.36;
    case 'arcadeArchitecture': return 0.02 + f.heritage * 0.13 + f.coastal * 0.09 + f.water * 0.05;
    case 'industrialHeritage': return 0.03 + f.heritage * 0.14 + f.transit * 0.06 + f.urbanIntensity * 0.05;
    case 'adaptiveReuse': return 0.04 + f.creativity * 0.2 + f.heritage * 0.11;
    case 'religiousHeritage': return 0.04 + f.heritage * 0.19 + f.diversity * 0.07;
    case 'museumScene': return 0.05 + f.heritage * 0.14 + f.creativity * 0.11 + f.urbanIntensity * 0.07;
    case 'performingArts': return 0.04 + f.creativity * 0.17 + f.urbanIntensity * 0.07;
    case 'indieCulture': return 0.04 + f.creativity * 0.23 + f.openness * 0.11;
    case 'festivalCulture': return 0.06 + f.diversity * 0.1 + f.food * 0.07 + f.heritage * 0.05;
    case 'portEconomy': return 0.02 + f.coastal * 0.23 + f.water * 0.09 + f.opportunity * 0.05;
    case 'manufacturingEconomy': return 0.04 + f.opportunity * 0.11 + f.urbanIntensity * 0.07 + f.transit * 0.05;
    case 'resourceEconomy': return 0.02 + f.mountain * 0.06 + dryness * 0.06 + elevationScore * 0.04;
    case 'techEconomy': return 0.04 + f.opportunity * 0.17 + f.creativity * 0.14 + f.transit * 0.06;
    case 'financialEconomy': return 0.03 + f.opportunity * 0.23 + f.urbanIntensity * 0.1 + f.openness * 0.05;
    case 'tourismEconomy': return 0.06 + f.heritage * 0.14 + f.natureAccess * 0.14 + f.food * 0.07;
    case 'agricultureEconomy': return 0.14 + (1 - f.urbanIntensity) * 0.15 + f.natureAccess * 0.05;
    case 'universityCity': return 0.04 + f.creativity * 0.13 + f.openness * 0.09 + f.transit * 0.04;
    case 'cafeCulture': return 0.04 + f.creativity * 0.15 + f.openness * 0.09 + f.walkability * 0.05;
    case 'teaCulture': return 0.04 + f.slowPace * 0.09 + f.heritage * 0.05;
    case 'breakfastCulture': return 0.06 + f.food * 0.2;
    case 'nightMarketCulture': return 0.04 + f.nightlife * 0.18 + f.food * 0.14;
    case 'cyclingCulture': return 0.04 + f.natureAccess * 0.11 + f.walkability * 0.11;
    case 'marketCulture': return 0.06 + f.food * 0.11 + f.urbanIntensity * 0.05;
    case 'communityLife': return 0.08 + f.familyFriendly * 0.13 + f.slowPace * 0.09;
    case 'regionalHub': return 0.06 + scopeBoost + populationScore * 0.16 + f.transit * 0.05;
    case 'transportHub': return 0.05 + f.transit * 0.27 + populationScore * 0.13 + f.coastal * 0.04;
    case 'internationalLinks': return 0.04 + f.openness * 0.14 + f.urbanIntensity * 0.07 + f.transit * 0.05;
    case 'sportsCulture': return 0.04 + f.openness * 0.07 + f.familyFriendly * 0.05 + populationScore * 0.04;
    case 'strongIdentity': return 0.09 + f.heritage * 0.14 + f.creativity * 0.09 + maxOld * 0.09;
    case 'planningCulture': return 0.04 + f.transit * 0.11 + f.walkability * 0.09;
    case 'greenGovernance': return 0.04 + f.green * 0.18 + f.natureAccess * 0.11;
    case 'preservationPolicy': return 0.05 + f.heritage * 0.28;
    default: return 0.2;
  }
}

function hasStructuredSignal(feature, context) {
  const { f, population, area, elevation } = context;
  if (['island', 'desert', 'plateau', 'lake', 'riverDelta', 'waterfrontLife', 'hillTown'].includes(feature)) {
    return Boolean(elevation || area) || f.coastal > 0.6 || f.water > 0.58 || f.mountain > 0.58;
  }
  if (['compactUrban', 'gridStreet', 'organicStreet', 'oldTownFabric', 'modernDistrict', 'publicSpace'].includes(feature)) {
    return Boolean(population || area) || f.urbanIntensity > 0.55;
  }
  if (['museumScene', 'performingArts', 'indieCulture', 'festivalCulture', 'religiousHeritage', 'traditionalArchitecture', 'arcadeArchitecture'].includes(feature)) {
    return f.heritage > 0.52 || f.creativity > 0.56;
  }
  if (['portEconomy', 'manufacturingEconomy', 'resourceEconomy', 'techEconomy', 'financialEconomy', 'tourismEconomy', 'agricultureEconomy', 'universityCity'].includes(feature)) {
    return Boolean(population || area) || f.opportunity > 0.55;
  }
  if (['cafeCulture', 'teaCulture', 'breakfastCulture', 'nightMarketCulture', 'cyclingCulture', 'marketCulture', 'communityLife'].includes(feature)) {
    return Boolean(population || area) || f.food > 0.55 || f.nightlife > 0.55;
  }
  return Boolean(population || area) || f.transit > 0.52 || f.heritage > 0.52;
}

function topFeatures(features, keys, count = 3) {
  return [...keys].sort((a, b) => features[b] - features[a] || keys.indexOf(a) - keys.indexOf(b)).slice(0, count);
}

function condense(text, maxLength = 240) {
  const cleaned = String(text ?? '').replace(/\s+/gu, ' ').trim();
  if (!cleaned) return '';
  const sentences = cleaned.match(/[^。！？.!?]+[。！？.!?]?/gu) ?? [cleaned];
  let result = '';
  for (const sentence of sentences) {
    if (result && result.length + sentence.length > maxLength) break;
    result += sentence.trim();
    if (result.length >= maxLength) break;
  }
  return result.slice(0, maxLength).trim();
}

function factsSentence(city) {
  const facts = [];
  if (Number(city.population) > 0) facts.push(`公开资料记录人口约${Number(city.population).toLocaleString('zh-CN')}`);
  if (Number(city.area) > 0) facts.push(`面积约${Number(city.area).toLocaleString('zh-CN')}平方公里`);
  if (Number(city.elevation) > 0) facts.push(`海拔约${Number(city.elevation).toLocaleString('zh-CN')}米`);
  if (facts.length) return `${facts.join('，')}。`;
  return `坐标约为北纬${Number(city.latitude).toFixed(2)}度、东经${Number(city.longitude).toFixed(2)}度。`;
}

function cleanOfficialText(text) {
  return String(text ?? '').split(/网站地图|主办单位|网站标识码|ICP备|版权所有|联系我们|网站首页|法律声明|扫描二维码/u)[0].replace(/[.·]\s*\[查看详情\]/gu, '').replace(/[.·]\s*\[详情\]/gu, '').trim();
}

function usableOfficialPages(officialEntry, cityName = '') {
  if (!officialEntry?.pages?.length) return [];
  const nameStem = String(cityName).replace(/(特别行政区|维吾尔自治区|壮族自治区|回族自治区|自治区|省|市|区|县|旗|地区|盟)$/u, '');
  const cityRelevant = (text) => !nameStem || nameStem.length < 2 || text.includes(nameStem);
  const negative = /(通知|公告|会议|常委会|学习贯彻|责任单位|工作职责|招聘|采购|招标|调研|活动|公示|印发|办公室|分局|领导小组)/u;
  const profileTerm = /(位于|地处|地形|地貌|气候|历史|文化|资源|产业|面积|人口|旅游|生态|境内|概况|县情|市情|区情|自然地理)/u;
  return officialEntry.pages.filter((page) => {
    if ((page.charCount ?? 0) < 180) return false;
    const categories = Object.keys(page.categorySnippets ?? {}).length;
    const matched = page.matchedTerms?.length ?? 0;
    const label = `${page.anchorLabel ?? ''} ${page.title ?? ''}`;
    if (negative.test(label) && !/概况|走进|县情|市情|区情|自然地理/u.test(label)) return false;
    const excerpt = `${page.excerpt ?? ''} ${Object.values(page.categorySnippets ?? {}).flat().join(' ')}`;
    if (!profileTerm.test(excerpt)) return false;
    if (/主要职责|单位概况|部门决算|工作职责|机构职能|内设机构|办公时间|通讯地址/u.test(`${label} ${excerpt}`)) return false;
    const newsHits = (excerpt.match(/推进会|常委会|学习贯彻|调研|召开|活动|荣誉|表彰|会议|公告|征求意见|政协|项目|施工/gu) ?? []).length;
    const dateHits = (excerpt.match(/\[\s*20\d{2}-\d{2}-\d{2}\s*\]/gu) ?? []).length;
    const navigationHits = (excerpt.match(/您当前所在的位置|首页\s*>|文旅资讯|景区介绍|上一篇|下一篇|主办单位|网站地图|ICP备|政府网站|法律声明|网站首页|联系我们/gu) ?? []).length;
    if (newsHits >= 2 || dateHits >= 2 || navigationHits >= 2) return false;
    if (!cityRelevant(`${label} ${excerpt}`)) return false;
    return (categories >= 2 && matched >= 4) || /概况|走进|县情|市情|区情|自然地理|历史沿革/u.test(label);
  });
}

function officialExcerpt(officialEntry, maxLength = 260, cityName = '') {
  const pages = usableOfficialPages(officialEntry, cityName);
  if (!pages.length) return '';
  const snippets = [];
  for (const page of pages) {
    for (const category of ['nature', 'history', 'culture', 'economy', 'tourism', 'urban', 'governance']) {
      for (const snippet of page.categorySnippets?.[category] ?? []) snippets.push(cleanOfficialText(snippet));
    }
  }
  const unique = [...new Set(snippets)].filter((snippet) => snippet.length >= 20 && !/(主要职责|履行全民所有|工作职责|部门决算|推进会|常委会|学习贯彻|您当前所在的位置|首页\s*>|\[\s*20\d{2}-\d{2}-\d{2}\s*\]|网站地图|主办单位|法律声明)/u.test(snippet));
  const positive = /(位于|地处|地形|地貌|气候|历史|文化|资源|产业|面积|人口|旅游|生态|境内|辖区|下辖|古城|遗址|山脉|河流|湖泊)/u;
  const negative = /(20\d{2}|今年|去年|同比|项目|工程|管网|改造|会议|通知|工作|完成|推进|建设)/u;
  unique.sort((left, right) => {
    const score = (value) => (positive.test(value) ? 2 : 0) - (negative.test(value) ? 1 : 0);
    return score(right) - score(left);
  });
  return condense(unique.slice(0, 4).join(''), maxLength);
}

function makeNarrative(city, wikiEntry, officialEntry, newFeatures, labels) {
  const sentenceOne = condense(wikiEntry?.extract || officialExcerpt(officialEntry, 210, city.name), 210);
  const description = condense(wikiEntry?.description, 150);
  const role = city.admin && city.admin !== city.name ? `${city.admin}的${SCOPE_LABELS[city.scope]}` : `${city.country === '中国' ? '中国' : city.country}的${SCOPE_LABELS[city.scope]}`;
  const lead = sentenceOne || (description ? `${city.name}在 Wikidata 中的简要描述为“${description}”。` : `${city.name}是${role}。`);
  const top = topFeatures(newFeatures, Object.keys(KEYWORD_RULES), 3).map((key) => labels[key]).join('、');
  const sentences = [lead, factsSentence(city), `关键词与结构化字段共同显示，${top}是这座城市较突出的基因线索。`];
  return condense(sentences.join(''), 520);
}

function makeSummary(city, wikiEntry, officialEntry, newFeatures, labels) {
  const extract = condense(wikiEntry?.extract, 300);
  if (extract) return extract;
  const official = cleanOfficialText(officialExcerpt(officialEntry, 300, city.name));
  if (official.length >= 40) return official;
  const description = condense(wikiEntry?.description, 180);
  const top = topFeatures(newFeatures, Object.keys(KEYWORD_RULES), 4).map((key) => labels[key]).join('、');
  if (description) {
    return `${city.name}的公开定位是“${description}”。${factsSentence(city)}扩展画像把${top}列为相对突出的城市基因线索。`;
  }
  const oldSummary = cleanOfficialText(String(city.summary || '').split('扩展画像进一步记录')[0]);
  const invalidOldSummary = /(主要职责|履行全民所有|县委常委会|学习贯彻|推进会|部门决算|通讯地址|办公时间|您当前所在的位置|文旅资讯|景区介绍|首页\s*>|网站地图|主办单位|法律声明)/u.test(oldSummary);
  const base = invalidOldSummary ? '' : oldSummary;
  return `${base || `${city.name}位于${city.admin || city.country}。`}扩展画像进一步记录${top}等城市基因线索；新增维度由行政层级、人口面积、坐标与既有 24 维画像共同推导。`;
}

function makeIdentityTags(features, labels) {
  return TAG_GROUPS.map((group) => {
    const top = topFeatures(features, group.keys, 2).map((key) => labels[key]);
    return `${group.label}：${top.join('、')}`;
  });
}

function updateSources(city, wikiEntry, officialEntry) {
  const sources = new Set(city.sources ?? []);
  if (wikiEntry?.url) sources.add(wikiEntry.url);
  for (const page of usableOfficialPages(officialEntry, city.name)) if (page.url) sources.add(page.url);
  if (city.wikidataId) sources.add(`https://www.wikidata.org/wiki/${city.wikidataId}`);
  return [...sources];
}

async function main() {
  const typeText = await fs.readFile(TYPES_PATH, 'utf8');
  const { keys: featureKeys, labels } = parseTypes(typeText);
  const baseKeys = featureKeys.slice(0, 24);
  const newKeys = featureKeys.slice(24);

  if (Object.keys(KEYWORD_RULES).length !== newKeys.length) throw new Error('关键词词典未覆盖全部新增维度');
  for (const key of newKeys) if (!KEYWORD_RULES[key]?.length) throw new Error(`缺少关键词规则：${key}`);

  const [globalCache, chinaCache, officialCache, ...cityGroups] = await Promise.all([
    fs.readFile(WIKI_GLOBAL, 'utf8').then(JSON.parse),
    fs.readFile(WIKI_CHINA, 'utf8').then(JSON.parse),
    fs.readFile(OFFICIAL_COUNTY, 'utf8').then(JSON.parse).catch(() => ({ records: [] })),
    ...CITY_FILES.map((path) => fs.readFile(path, 'utf8').then(JSON.parse)),
  ]);
  const wikiEntries = { ...(globalCache.entries ?? {}), ...(chinaCache.entries ?? {}) };
  const officialEntries = Object.fromEntries((officialCache.records ?? []).map((entry) => [entry.cityId, entry]));
  const cities = cityGroups.flat();
  const contexts = new Map(cities.map((city) => [city.id, featureContext(city)]));

  const provisional = new Map();
  const keywordMatches = new Map();
  for (const city of cities) {
    const context = contexts.get(city.id);
    const evidenceText = normalizeText([
      wikiEntries[city.id]?.extract,
      wikiEntries[city.id]?.description,
      ...usableOfficialPages(officialEntries[city.id], city.name).flatMap((page) => [
        page.title,
        page.excerpt,
        ...Object.values(page.categorySnippets ?? {}).flat(),
      ]),
      city.name,
      city.nameEn,
      city.admin,
    ].filter(Boolean).join(' '));
    const result = {};
    const matchesByFeature = {};
    for (const key of newKeys) {
      const evidence = keywordEvidence(evidenceText, key);
      matchesByFeature[key] = evidence.matches;
      result[key] = round(clamp(structuredPrior(key, context) + evidence.boost));
    }
    provisional.set(city.id, result);
    keywordMatches.set(city.id, matchesByFeature);
  }

  const medianByScope = new Map();
  for (const scope of [...new Set(cities.map((city) => city.scope))]) {
    const group = cities.filter((city) => city.scope === scope);
    medianByScope.set(scope, Object.fromEntries(newKeys.map((key) => [key, median(group.map((city) => provisional.get(city.id)[key]))])));
  }
  const countryMedians = new Map();
  for (const countryCode of [...new Set(cities.filter((city) => city.scope === 'global').map((city) => city.countryCode))]) {
    const group = cities.filter((city) => city.scope === 'global' && city.countryCode === countryCode);
    countryMedians.set(countryCode, Object.fromEntries(newKeys.map((key) => [key, median(group.map((city) => provisional.get(city.id)[key]))])));
  }

  const provinceByName = new Map(cities.filter((city) => city.scope === 'cn-province').map((city) => [city.name, city]));
  const prefectureByName = new Map(cities.filter((city) => city.scope === 'cn-prefecture').map((city) => [city.name, city]));

  function fallbackFor(city, key) {
    if (city.scope === 'cn-county') {
      const parentName = String(city.admin || '').split(' / ').at(-1);
      const parent = prefectureByName.get(parentName) ?? provinceByName.get(parentName);
      if (parent) return provisional.get(parent.id)?.[key] ?? medianByScope.get(parent.scope)?.[key];
      return medianByScope.get('cn-county')?.[key] ?? 0.5;
    }
    if (city.scope === 'cn-prefecture') {
      const parent = provinceByName.get(city.admin);
      return parent ? provisional.get(parent.id)?.[key] ?? medianByScope.get('cn-province')?.[key] : medianByScope.get('cn-prefecture')?.[key];
    }
    if (city.scope === 'global') return countryMedians.get(city.countryCode)?.[key] ?? medianByScope.get('global')?.[key] ?? 0.5;
    return medianByScope.get('cn-province')?.[key] ?? 0.5;
  }

  let fallbackCount = 0;
  for (const city of cities) {
    const context = contexts.get(city.id);
    const values = provisional.get(city.id);
    const matches = keywordMatches.get(city.id);
    for (const key of newKeys) {
      if (matches[key].length === 0 && !hasStructuredSignal(key, context)) {
        values[key] = round(clamp(fallbackFor(city, key)));
        fallbackCount += 1;
      }
    }
  }

  for (const [groupIndex, cityGroup] of cityGroups.entries()) {
    for (const city of cityGroup) {
      const newFeatures = provisional.get(city.id);
      const features = {};
      for (const key of featureKeys) {
        features[key] = baseKeys.includes(key) ? round(Number(city.features?.[key] ?? 0.5)) : newFeatures[key];
      }
      city.features = features;
      city.identityTags = makeIdentityTags(features, labels);
      city.summary = makeSummary(city, wikiEntries[city.id], officialEntries[city.id], newFeatures, labels);
      city.narrative = makeNarrative(city, wikiEntries[city.id], officialEntries[city.id], newFeatures, labels);
      city.highlights = topFeatures(newFeatures, newKeys, 3).map((key) => `城市基因中${labels[key]}的线索较突出`);
      city.sources = updateSources(city, wikiEntries[city.id], officialEntries[city.id]);
      city.profileLevel = city.profileLevel ?? 'derived';
    }
    await fs.writeFile(CITY_FILES[groupIndex], `${JSON.stringify(cityGroup, null, 2)}\n`, 'utf8');
  }

  const cityByScope = Object.fromEntries([...new Set(cities.map((city) => city.scope))].map((scope) => [scope, cities.filter((city) => city.scope === scope)]));
  const complete = cities.filter((city) => featureKeys.every((key) => Number.isFinite(city.features[key]) && city.features[key] >= 0 && city.features[key] <= 1));
  const withWiki = cities.filter((city) => wikiEntries[city.id]?.extract).length;
  const withWikiContent = cities.filter((city) => wikiEntries[city.id]?.extract || wikiEntries[city.id]?.description).length;
  const withOfficial = cities.filter((city) => usableOfficialPages(officialEntries[city.id], city.name).length > 0).length;
  const tagsReady = cities.filter((city) => city.identityTags?.length === 7).length;
  const keywordCount = Object.values(KEYWORD_RULES).reduce((sum, values) => sum + values.length, 0);
  console.log(JSON.stringify({
    featureCount: featureKeys.length,
    newFeatureCount: newKeys.length,
    keywordRuleCount: newKeys.length,
    keywordCount,
    cityCounts: Object.fromEntries(Object.entries(cityByScope).map(([scope, group]) => [scope, group.length])),
    featureComplete: `${complete.length}/${cities.length}`,
    wikiExtractCoverage: `${withWiki}/${cities.length}`,
    wikiOrDescriptionCoverage: `${withWikiContent}/${cities.length}`,
    officialCountyCoverage: `${withOfficial}/${cities.length}`,
    identityTagsReady: `${tagsReady}/${cities.length}`,
    fallbackAssignments: fallbackCount,
    featureSignatures: new Set(cities.map((city) => featureKeys.map((key) => city.features[key]).join(','))).size,
  }, null, 2));
}

main().catch((error) => {
  console.error(`城市基因特征生成失败：${error.stack || error.message}`);
  process.exitCode = 1;
});

