import type { City, FeatureKey, MatchState, Question } from '../types';
import { FEATURE_LABELS } from '../types';
import { normalizeQuestionAnswers } from './matcher';

export interface MatchReason {
  feature: FeatureKey;
  label: string;
  text: string;
  score: number;
}

const genericCopy = Object.fromEntries(
  Object.entries(FEATURE_LABELS).map(([key, label]) => [key, {
    high: `你更看重${label}在真实日常里的存在感，而不只是把它当作偶尔体验。`,
    low: `你不需要${label}成为长期生活的主轴，其他城市特质更能打动你。`,
  }]),
) as Record<FeatureKey, { high: string; low: string }>;

const specificCopy: Partial<Record<FeatureKey, { high: string; low: string }>> = {
  warmth: { high: '你不排斥长久的热意，也愿意把更多时间留给阳光和户外。', low: '你更能接受清凉、冷冽或四季分明的空气。' },
  seasonality: { high: '你喜欢季节真正翻页，衣柜和日常都有明显变换。', low: '你更偏爱稳定、少折腾的气候。' },
  coastal: { high: '水岸、潮气和开阔地平线会持续给你补能量。', low: '你不一定需要海，城市内部的生活密度与可达性更重要。' },
  mountain: { high: '你喜欢地形起伏，山路与高处视野能让你感到城市有背面。', low: '你更适应平缓、易达的城市表面。' },
  water: { high: '江河湖泊会在你的日常里扮演重要角色。', low: '水景不是你的必需品，街巷和建筑更能吸引你。' },
  urbanIntensity: { high: '你享受城市密度、灯火和不期而遇的人流。', low: '你更适合尺度收得住的城市。' },
  slowPace: { high: '你需要生活能慢下来，散步和一顿饭都不必被催促。', low: '你接受快节奏和高效率。' },
  walkability: { high: '你希望日常靠一双鞋完成，街区适合反复走。', low: '你更看重点对点的效率。' },
  transit: { high: '可靠公共交通能明显改善你的生活半径。', low: '你更在意路线自由和目的地直达。' },
  heritage: { high: '旧建筑、老街和时间留下的层次会让你产生依恋。', low: '你不执着于历史外观，更看重当下空间是否好用。' },
  creativity: { high: '你需要在日常里看到新的审美、设计和想法。', low: '你更看重稳定和耐看。' },
  food: { high: '饮食是你理解城市的方式。', low: '食物重要，但它不必成为选择城市的主线。' },
  island: { high: '岛屿的边界感、海风和相对独立的生活节奏会让你安心。', low: '你不需要被海包围，陆地上的连接更让你踏实。' },
  waterfrontLife: { high: '你希望散步、运动和放空都能自然走到水边。', low: '滨水不是你的日常刚需。' },
  hillTown: { high: '你喜欢上坡下坡、错层街道和城市与地形互相让步的感觉。', low: '你更偏爱平坦、方向清晰的城市。' },
  compactUrban: { high: '你喜欢短距离、密集街区和高频使用同一片生活半径。', low: '你更能接受分散空间和更大的出行尺度。' },
  gridStreet: { high: '你喜欢方向清楚、容易记住的街区秩序。', low: '你不介意道路弯曲、城市需要慢慢摸索。' },
  oldTownFabric: { high: '你喜欢从街巷尺度和旧建筑里读出城市的时间。', low: '你更愿意生活在更新、平整、维护成本低的片区。' },
  modernDistrict: { high: '你喜欢新区、现代建筑和较高完成度的公共设施。', low: '你对崭新片区的兴趣有限，更在意既有生活网络。' },
  publicSpace: { high: '广场、公园、滨水步道和免费停留空间会显著提升你的生活质量。', low: '公共空间不是你的主要活动场。' },
  traditionalArchitecture: { high: '地方建筑材料和传统形式会让你觉得城市有自己的面孔。', low: '建筑是否具有地方传统不是你最优先的偏好。' },
  arcadeArchitecture: { high: '能遮阳避雨的骑楼、连廊和半室外街面会让你觉得好用。', low: '你不太依赖连续遮蔽的街道空间。' },
  industrialHeritage: { high: '旧厂房、铁路和工业遗迹会激起你的探索欲。', low: '工业遗产对你不构成特别吸引力。' },
  adaptiveReuse: { high: '你喜欢旧建筑被重新使用成书店、展馆、餐厅或工作空间。', low: '你更偏好功能从设计之初就明确的新空间。' },
  museumScene: { high: '你希望博物馆和展览能成为高频周末选项。', low: '你不需要密集的博物馆资源。' },
  performingArts: { high: '剧院、音乐厅和现场演出对你的城市生活很重要。', low: '现场演出不是你的固定需求。' },
  indieCulture: { high: '独立书店、小剧场和地下音乐会让城市更有温度。', low: '你更偏好成熟、主流、稳定的文化供给。' },
  festivalCulture: { high: '节庆、巡游、主题市集和周期性活动会让你感到城市活着。', low: '你更喜欢不被活动打扰的日常。' },
  portEconomy: { high: '港口、航运和贸易塑造的城市节奏会让你着迷。', low: '港口经济不是你会特别寻找的城市底色。' },
  manufacturingEconomy: { high: '制造、工厂和产业带带来的真实生产感会让你觉得踏实。', low: '你更希望城市远离重制造业的秩序。' },
  techEconomy: { high: '科技公司、研发和高新技术产业会让你看到更多可能性。', low: '科技产业不是你选择城市的核心条件。' },
  tourismEconomy: { high: '你接受旅游业对城市空间和商业结构的影响。', low: '你更偏好不以游客为主要节奏的城市。' },
  agricultureEconomy: { high: '农业、田园和产地生活会让你觉得城市与土地仍有连接。', low: '你更倾向于远离农业底色的城市生活。' },
  universityCity: { high: '高校、年轻人和研究机构带来的知识密度会吸引你。', low: '大学城不是你需要的生活环境。' },
  cafeCulture: { high: '咖啡馆、共享办公和可停留的公共室内空间对你很重要。', low: '你不太依赖咖啡馆构成日常第三空间。' },
  teaCulture: { high: '茶馆、慢饮和长时间坐下来的社交方式会让你自在。', low: '茶文化不是你的日常习惯。' },
  breakfastCulture: { high: '认真吃一顿本地早餐会显著提升你的城市幸福感。', low: '早餐不是你会专门衡量的城市特质。' },
  nightMarketCulture: { high: '夜市、小吃摊和深夜街头烟火气会让你愿意出门。', low: '你更偏好夜晚安静、商业早收的城市。' },
  cyclingCulture: { high: '安全连续的骑行网络会改变你的日常半径。', low: '骑行不是你长期生活的主要交通方式。' },
  marketCulture: { high: '菜市场、老字号和本地市集会让你更快理解一座城。', low: '你更习惯标准化商业和线上消费。' },
  communityLife: { high: '邻里活动、社区市集和熟人感会让你有归属。', low: '你更看重隐私和清晰边界。' },
  regionalHub: { high: '区域中心的资源密度和对外辐射会让你觉得机会更多。', low: '你更愿意生活在区域中心之外的小尺度城市。' },
  transportHub: { high: '机场、高铁和多向交通连接会显著提升你的生活自由。', low: '交通枢纽不是你选择城市的关键条件。' },
  internationalLinks: { high: '国际航线、跨境人群和对外连接会让你觉得世界更近。', low: '你更看重本地生活，不需要高密度国际连接。' },
  sportsCulture: { high: '体育赛事、球队和运动空间会成为你的城市身份感来源。', low: '体育文化不是你的主要城市兴趣。' },
  strongIdentity: { high: '你希望城市有强烈、可辨认、难以被替代的性格。', low: '你更偏好中性、容易被个人生活覆盖的城市。' },
  planningCulture: { high: '长期稳定的规划、秩序和公共空间系统会让你安心。', low: '你更能接受自发生长、局部混乱的城市。' },
  greenGovernance: { high: '城市把生态、绿地和可持续作为长期治理目标会让你更有信心。', low: '环保治理不是你最优先的判断项。' },
  preservationPolicy: { high: '你希望历史街区被保护，而不是被整体替换。', low: '你更支持快速更新和空间再利用。' },
};

const featureCopy: Record<FeatureKey, { high: string; low: string }> = { ...genericCopy, ...specificCopy };

export function buildMatchReasons(city: City, state: MatchState, questions: Question[], limit = 4): MatchReason[] {
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const candidates = new Map<FeatureKey, MatchReason>();
  for (const record of state.history) {
    const question = questionMap.get(record.questionId);
    if (!question) continue;
    const answers = normalizeQuestionAnswers(question).filter((option) => record.answerIds.includes(option.id));
    for (const answer of answers) {
      for (const signal of answer.signals) {
        const difference = city.features[signal.feature] - signal.target;
        const fit = Math.exp(-(difference * difference) / (2 * 0.32 * 0.32));
        const score = fit * signal.weight;
        const previous = candidates.get(signal.feature);
        if (previous && previous.score >= score) continue;
        const high = city.features[signal.feature] >= 0.5;
        candidates.set(signal.feature, {
          feature: signal.feature,
          label: FEATURE_LABELS[signal.feature],
          text: high ? featureCopy[signal.feature].high : featureCopy[signal.feature].low,
          score,
        });
      }
    }
  }
  return [...candidates.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

export interface DimensionScore { label: string; value: number; }
function average(...values: number[]): number { return values.reduce((sum, value) => sum + value, 0) / values.length; }

export function getDimensionScores(city: City) {
  const f = city.features;
  return [
    { label: '地理自然', value: average(f.coastal, f.mountain, f.water, f.green, f.natureAccess, f.waterfrontLife) },
    { label: '城市肌理', value: average(f.compactUrban, f.gridStreet, f.organicStreet, f.oldTownFabric, f.modernDistrict, f.publicSpace) },
    { label: '历史建筑', value: average(f.heritage, f.traditionalArchitecture, f.arcadeArchitecture, f.industrialHeritage, f.adaptiveReuse, f.preservationPolicy) },
    { label: '文化活力', value: average(f.creativity, f.museumScene, f.performingArts, f.indieCulture, f.festivalCulture) },
    { label: '产业机会', value: average(f.opportunity, f.techEconomy, f.financialEconomy, f.manufacturingEconomy, f.universityCity) },
    { label: '日常质感', value: average(f.slowPace, f.food, f.cafeCulture, f.breakfastCulture, f.nightMarketCulture, f.quietness) },
    { label: '社会包容', value: average(f.openness, f.diversity, f.safety, f.communityLife) },
    { label: '连接网络', value: average(f.regionalHub, f.transportHub, f.internationalLinks) },
  ].map((dimension) => ({ ...dimension, value: Math.max(0, Math.min(1, dimension.value)) }));
}

export function buildCityIntroduction(city: City): string[] {
  if (city.narrative?.trim()) return [city.summary, city.narrative];
  const traits = (Object.entries(city.features) as Array<[FeatureKey, number]>)
    .sort((a, b) => b[1] - a[1]).slice(0, 5).map(([feature]) => FEATURE_LABELS[feature]);
  return [
    city.summary,
    `${city.name}的城市基因集中在${traits.join('、')}。这些线索共同决定了它更适合怎样的日常节奏、空间尺度和社会关系。`,
    city.highlights[0] ? `如果在这里生活，可以从“${city.highlights[0]}”开始认识它。` : '',
  ].filter(Boolean);
}
