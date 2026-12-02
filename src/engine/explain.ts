import type { City, FeatureKey, MatchState, Question } from '../types';
import { FEATURE_LABELS } from '../types';

export interface MatchReason {
  feature: FeatureKey;
  label: string;
  text: string;
  score: number;
}

const featureCopy: Record<FeatureKey, { high: string; low: string }> = {
  warmth: { high: '你不排斥长久的热意，也愿意把更多时间留给阳光和户外。', low: '你更能接受清凉、冷冽或四季分明的空气。' },
  seasonality: { high: '你喜欢季节真正翻页，衣柜和日常都有明显的变换。', low: '你更偏爱稳定、少折腾的气候，不必频繁适应冷暖切换。' },
  sunshine: { high: '明亮天气会影响你的状态，你更适合把晴天当作日常背景。', low: '你不依赖持续强日照，阴天和柔和光线也能让你安下心来。' },
  humidity: { high: '你不介意湿润空气，甚至会把水汽和绿意当作城市质感的一部分。', low: '你更喜欢干爽、轻快的空气，雨天和潮气不宜占据太多日常。' },
  coastal: { high: '水岸、潮气和开阔地平线会持续给你补能量。', low: '你不一定需要海，城市内部的生活密度与可达性更重要。' },
  mountain: { high: '你喜欢地形起伏，山路与高处的视野能让你感到城市有背面。', low: '你更适应平缓、易达的城市表面，不需要每天与坡道相处。' },
  water: { high: '江河湖泊会在你的日常里扮演重要角色，散步路线最好有水面。', low: '水景不是你的必需品，街巷、建筑或城市活力更能吸引你。' },
  green: { high: '你需要树荫、公园和能把城市噪音隔开的绿色缓冲。', low: '你不依赖大面积绿意，更喜欢紧凑街区带来的直接生活感。' },
  urbanIntensity: { high: '你享受城市密度、灯火和不期而遇的人流，热闹不是负担。', low: '你更适合尺度收得住的城市，过于密集的人流会消耗你。' },
  slowPace: { high: '你需要生活能慢下来，排队、散步和一顿饭都不必被催促。', low: '你接受快节奏和高效率，城市向前走的力度会让你保持清醒。' },
  walkability: { high: '你希望日常靠一双鞋完成，街区适合反复走、随时停。', low: '你更看重点对点的效率，不必把步行友好放在第一位。' },
  transit: { high: '可靠公共交通能明显改善你的生活半径和安全感。', low: '你不依赖密集公共交通，更在意路线自由和目的地直达。' },
  nightlife: { high: '夜晚是你生活的重要时段，你需要城市在日落后仍然醒着。', low: '你更珍惜夜晚的安静，不需要高频的夜间社交和娱乐。' },
  heritage: { high: '旧建筑、老街和时间留下的层次会让你对一座城市产生依恋。', low: '你不执着于历史外观，更看重当下空间是否好用、舒服。' },
  creativity: { high: '你需要在日常里看到新的审美、设计和想法，城市要有一点不安分。', low: '你更看重稳定和耐看，不一定需要持续更新的潮流场景。' },
  food: { high: '饮食是你理解城市的方式，菜市场、小店和地方口味很重要。', low: '食物当然重要，但它不必成为你选择城市的主线。' },
  openness: { high: '你喜欢容易搭话、公共生活外显的氛围，陌生人不总是墙。', low: '你更重视边界的清晰，社交可以慢热，不需要城市一直外向。' },
  diversity: { high: '不同背景的人与生活方式会让你更有安全感，也更愿意留下。', low: '你更适应熟人感和文化同质性较高的日常环境。' },
  affordability: { high: '你希望生活成本留出余地，不被房租和消费持续挤压。', low: '你愿意为更好的机会、位置或体验承担更高的生活成本。' },
  safety: { high: '秩序、可预期的日常和夜间安全感对你的长期生活很重要。', low: '你愿意接受更粗粝、更不可预测的城市环境以换取别的体验。' },
  opportunity: { high: '你希望城市能提供足够多的职业和合作机会，成长空间不能太窄。', low: '你不要求城市时刻提供上升通道，更重视生活本身的质地。' },
  natureAccess: { high: '你需要在周末迅速离开城市，山野、海岸或大公园必须够得着。', low: '城市内部的文化与社交已经足够，不必频繁逃向自然。' },
  quietness: { high: '安静、私密和低噪声是你的恢复方式，城市不必一直高声说话。', low: '你习惯城市声响，完全安静反而会让你觉得生活不够在场。' },
  familyFriendly: { high: '你会把医疗、教育、公共空间和日常照护纳入长期打算。', low: '你当前的落脚更围绕个人体验，家庭配套不是第一权重。' },
};

export function buildMatchReasons(city: City, state: MatchState, questions: Question[], limit = 4): MatchReason[] {
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const candidates = new Map<FeatureKey, MatchReason>();

  for (const record of state.history) {
    const question = questionMap.get(record.questionId);
    const answer = question?.options.find((option) => option.id === record.answerId);
    if (!answer) continue;

    for (const signal of answer.signals) {
      const difference = city.features[signal.feature] - signal.target;
      const fit = Math.exp(-(difference * difference) / (2 * 0.28 * 0.28));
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

  return [...candidates.values()].sort((a, b) => b.score - a.score).slice(0, limit);
}

export interface DimensionScore {
  label: string;
  value: number;
}

function average(...values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function getDimensionScores(city: City): DimensionScore[] {
  return [
    { label: '气候体感', value: average(city.features.warmth, city.features.sunshine, city.features.humidity, 1 - city.features.seasonality * 0.35) },
    { label: '自然密度', value: average(city.features.green, city.features.natureAccess, city.features.coastal, city.features.mountain, city.features.water) },
    { label: '生活节奏', value: average(city.features.slowPace, city.features.quietness, 1 - city.features.urbanIntensity * 0.55) },
    { label: '文化浓度', value: average(city.features.heritage, city.features.creativity, city.features.food, city.features.nightlife) },
    { label: '事业机会', value: average(city.features.opportunity, city.features.transit, city.features.urbanIntensity, city.features.safety) },
    { label: '成本友好', value: city.features.affordability },
  ].map((dimension) => ({ ...dimension, value: Math.max(0, Math.min(1, dimension.value)) }));
}


export function buildCityIntroduction(city: City): string[] {
  const traits = (Object.entries(city.features) as Array<[FeatureKey, number]>)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([feature]) => FEATURE_LABELS[feature]);

  const climate = city.features.warmth >= 0.62
    ? '整体气候偏暖，日照和户外生活会更容易成为日常。'
    : city.features.warmth <= 0.38
      ? '整体气候偏清凉，四季和室内生活更值得被认真对待。'
      : '气候不走向极端，冷热之间留有比较舒服的过渡。';

  const geography = city.features.coastal >= 0.58
    ? '水岸与开阔地平线是这座城市气质的一部分。'
    : city.features.mountain >= 0.58
      ? '地形起伏让城市拥有更多高处视野，也让日常多了一点垂直方向。'
      : city.features.water >= 0.58
        ? '江河湖泊参与到城市生活里，散步和水边停留很容易成为习惯。'
        : '城市更依赖街区、建筑与公共空间来建立自己的辨识度。';

  const rhythm = city.features.urbanIntensity >= 0.66
    ? '城市能量密集，机会、夜晚和人流会让生活保持高频。'
    : city.features.slowPace >= 0.62
      ? '生活尺度相对松弛，慢下来不需要额外解释。'
      : '城市节奏有自己的平衡，既不完全松散，也不要求时刻加速。';

  return [
    city.summary,
    `${city.name}的鲜明底色集中在${traits.join('、')}。${climate}${geography}`,
    `${rhythm}${city.highlights[0] ? `如果在这里生活，可以从“${city.highlights[0]}”开始认识它。` : ''}`,
  ];
}
