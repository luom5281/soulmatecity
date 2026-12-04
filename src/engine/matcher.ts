import type { Answer, City, FeatureKey, FeatureStat, MatchState, PreferenceState, Question, RankedCity } from '../types';
import { FEATURE_GROUPS } from '../types';

const MIN_QUESTIONS = 32;
const MIN_FEATURE_GROUPS = 10;
const MIN_MARGIN = 0.02;
const PROFILE_TEMPERATURE = 0.42;
const SIGMA_FOR_REASONS = 0.32;

function copyPosterior(posterior: Float64Array): Float64Array { return new Float64Array(posterior); }
function copyPreference(preference: PreferenceState): PreferenceState { return { sum: { ...preference.sum }, weight: { ...preference.weight } }; }
function softmax(logits: number[]): Float64Array {
  const max = Math.max(...logits);
  const exps = logits.map((value) => Math.exp(value - max));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return new Float64Array(exps.map((value) => value / total));
}

export function buildFeatureStats(cities: City[]): Record<FeatureKey, FeatureStat> {
  const keys = Object.keys(cities[0]?.features ?? {}) as FeatureKey[];
  const columns = keys.map((feature) => cities.map((city) => city.features[feature]));
  const means = columns.map((values) => values.reduce((sum, value) => sum + value, 0) / Math.max(1, values.length));
  const stds = columns.map((values, index) => Math.sqrt(values.reduce((sum, value) => sum + (value - means[index]) ** 2, 0) / Math.max(1, values.length)));
  const maxCorrelations = keys.map((feature, left) => {
    let maximum = 0;
    for (let right = 0; right < keys.length; right += 1) {
      if (left === right || stds[left] < 1e-9 || stds[right] < 1e-9) continue;
      let covariance = 0;
      for (let index = 0; index < cities.length; index += 1) covariance += (columns[left][index] - means[left]) * (columns[right][index] - means[right]);
      const correlation = Math.abs(covariance / Math.max(1, cities.length) / (stds[left] * stds[right]));
      maximum = Math.max(maximum, correlation);
    }
    return maximum;
  });
  return Object.fromEntries(keys.map((feature, index) => {
    const varianceWeight = Math.max(0.12, Math.min(1, (stds[index] - 0.012) / 0.075));
    // 高度相关的维度不能当成独立证据重复计权，否则连问几道近义题会把同一线索放大很多次。
    const redundancyPenalty = 1 - 0.75 * Math.max(0, Math.min(1, (maxCorrelations[index] - 0.35) / 0.65));
    const weight = Math.max(0.06, varianceWeight * redundancyPenalty);
    return [feature, { mean: means[index], std: stds[index], weight }];
  })) as Record<FeatureKey, FeatureStat>;
}

export const CORE_FEATURE_IMPORTANCE: Partial<Record<FeatureKey, number>> = {
  warmth: 1.6, seasonality: 1.35, sunshine: 1.25, humidity: 1.35,
  coastal: 1.55, mountain: 1.45, water: 1.25, natureAccess: 1.35,
  urbanIntensity: 1.4, slowPace: 1.3, walkability: 1.3, affordability: 1.35,
  heritage: 1.3, food: 1.2, nightlife: 1.15,
};

export function normalizeQuestionAnswers(question: Question): Answer[] {
  const featureRanges = new Map<FeatureKey, { min: number; max: number }>();
  for (const option of question.options) {
    for (const signal of option.signals) {
      const current = featureRanges.get(signal.feature);
      featureRanges.set(signal.feature, {
        min: Math.min(current?.min ?? signal.target, signal.target),
        max: Math.max(current?.max ?? signal.target, signal.target),
      });
    }
  }
  return question.options.map((option) => ({
    ...option,
    signals: option.signals.map((signal) => {
      const range = featureRanges.get(signal.feature);
      if (!range || range.max - range.min < 0.18) return signal;
      const position = (signal.target - range.min) / (range.max - range.min);
      return { ...signal, target: 0.12 + position * 0.76 };
    }),
  }));
}

export function mergePreference(previous: PreferenceState, answers: Answer[]): PreferenceState {
  const next = copyPreference(previous);
  for (const answer of answers) {
    for (const signal of answer.signals) {
      const baseImportance = signal.weight * (CORE_FEATURE_IMPORTANCE[signal.feature] ?? 1);
      const currentWeight = next.weight[signal.feature] ?? 0;
      const currentMean = currentWeight > 0 ? (next.sum[signal.feature] ?? 0) / currentWeight : signal.target;
      const distance = Math.abs(signal.target - currentMean);
      // 少量完全相反的答案可能来自误点或理解偏差，不能和稳定偏好等权累加。
      const consistency = distance <= 0.35 ? 1 : Math.max(0.18, 1 - (distance - 0.35) / 0.65);
      const importance = baseImportance * (currentWeight > 0 ? consistency : 1);
      next.sum[signal.feature] = (next.sum[signal.feature] ?? 0) + signal.target * importance;
      next.weight[signal.feature] = currentWeight + importance;
    }
  }
  return next;
}
function normalCdf(value: number): number {
  const x = Math.abs(value) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return 0.5 * (1 + (value >= 0 ? erf : -erf));
}

function cityDistance(city: City, preference: PreferenceState, stats: Record<FeatureKey, FeatureStat>): number {
  let squared = 0;
  let totalWeight = 0;
  for (const [feature, accumulatedWeight] of Object.entries(preference.weight) as Array<[FeatureKey, number]>) {
    if (accumulatedWeight <= 0) continue;
    const target = (preference.sum[feature] ?? 0) / accumulatedWeight;
    const stat = stats[feature];
    if (!stat) continue;
    const scale = Math.max(0.025, stat.std);
    const percentile = normalCdf((city.features[feature] - stat.mean) / scale);
    const difference = Math.abs(percentile - target) / 0.18;
    const importance = (1 - Math.exp(-accumulatedWeight)) * stat.weight;
    squared += importance * difference;
    totalWeight += importance;
  }
  if (city.scope === 'cn-county' && city.localProfile && totalWeight > 0) {
    let localBonus = 0;
    let localWeight = 0;
    for (const [feature, accumulatedWeight] of Object.entries(preference.weight) as Array<[FeatureKey, number]>) {
      if (accumulatedWeight <= 0) continue;
      const deltaValue = city.localProfile[feature];
      if (typeof deltaValue !== 'number' || !Number.isFinite(deltaValue)) continue;
      const delta = deltaValue;
      const target = (preference.sum[feature] ?? 0) / accumulatedWeight;
      const direction = Math.max(-1, Math.min(1, (target - 0.5) * 2));
      const importance = (1 - Math.exp(-accumulatedWeight)) * (stats[feature]?.weight ?? 0.1);
      localBonus += direction * delta * importance;
      localWeight += importance;
    }
    if (localWeight > 0) squared -= Math.max(-0.35, Math.min(0.35, localBonus / localWeight)) * 0.4;
  }
  return totalWeight > 0 ? Math.max(0, squared / totalWeight) : 0;
}
export function posteriorForPreference(preference: PreferenceState, cities: City[], stats: Record<FeatureKey, FeatureStat>): Float64Array {
  if (Object.keys(preference.weight).length === 0) {
    const uniform = new Float64Array(cities.length);
    uniform.fill(1 / Math.max(1, cities.length));
    return uniform;
  }
  const logits = cities.map((city) => -cityDistance(city, preference, stats) / PROFILE_TEMPERATURE);
  return softmax(logits);
}

export function answerFit(city: City, answer: Answer, stats?: Record<FeatureKey, FeatureStat>): number {
  if (answer.signals.length === 0) return 0;
  return answer.signals.reduce((score, signal) => {
    const stat = stats?.[signal.feature];
    const scale = stat ? Math.max(0.035, stat.std) : 1;
    const difference = (city.features[signal.feature] - signal.target) / scale;
    const fit = Math.exp(-(difference * difference) / (2 * SIGMA_FOR_REASONS * SIGMA_FOR_REASONS));
    return score + signal.weight * (stat?.weight ?? 1) * fit;
  }, 0);
}

export const MATCH_TEMPERATURE = PROFILE_TEMPERATURE;

export function posteriorForAnswers(posterior: Float64Array, cities: City[], answers: Answer[]): Float64Array {
  const stats = buildFeatureStats(cities);
  return posteriorForPreference(mergePreference({ sum: {}, weight: {} }, answers), cities, stats);
}

export function posteriorForAnswer(posterior: Float64Array, cities: City[], answer: Answer): Float64Array {
  return posteriorForAnswers(posterior, cities, [answer]);
}

export function answerFeatures(answers: Answer[]): FeatureKey[] {
  return [...new Set(answers.flatMap((answer) => answer.signals.map((signal) => signal.feature)))];
}

export function coveredFeatureGroups(features: FeatureKey[]): number {
  const set = new Set(features);
  return Object.values(FEATURE_GROUPS).filter((group) => group.some((feature) => set.has(feature))).length;
}

function logit(value: number): number {
  const clipped = Math.max(0.001, Math.min(0.999, value));
  return Math.log(clipped / (1 - clipped));
}

function sigmoid(value: number): number {
  return 1 / (1 + Math.exp(-Math.max(-40, Math.min(40, value))));
}

function posteriorEntropy(posterior: Float64Array): number {
  let entropy = 0;
  for (const probability of posterior) if (probability > 0) entropy -= probability * Math.log(probability);
  return entropy;
}

/**
 * 用城市级留出实验拟合的保守校准器，把“模型内部把握”换算为
 * “当前 top1 城市与目标城市一致”的经验概率。它不会改变城市排序，
 * 只负责避免把内部稳定性直接冒充成 90% 命中率。
 */
export function matchConfidence(posterior: Float64Array, evidenceCount: number, features: FeatureKey[], stability: number, topDataQuality = 0.8): number {
  if (posterior.length === 0) return 0;
  const sorted = Array.from(posterior).sort((a, b) => b - a);
  const p1 = sorted[0] ?? 0;
  const p2 = sorted[1] ?? 0;
  if (evidenceCount === 0 || p1 <= 0) return 1 / Math.max(1, posterior.length);
  const uniqueFeatures = new Set(features).size;
  const groups = coveredFeatureGroups(features);
  const evidenceCoverage = Math.min(1, evidenceCount / 48);
  const groupCoverage = Math.min(1, groups / 11);
  const featureCoverage = Math.min(1, uniqueFeatures / 55);
  const coverage = evidenceCoverage * 0.45 + groupCoverage * 0.3 + featureCoverage * 0.25;
  const concentration = 1 - posteriorEntropy(posterior) / Math.log(Math.max(2, posterior.length));
  const top2Share = p1 / Math.max(1e-12, p1 + p2);
  // 目标城市分组留出实验显示：并列城市多、候选池大时，单看覆盖度会高估。
  // 这里采用单调保守校准，把 posterior 集中度、top2 占比、覆盖度共同映射到概率；
  // 弥散分布低于 5%，只有非常明确的候选才可能越过 90%。
  let calibrated: number;
  if (posterior.length >= 1000) {
    // 县级候选池有数千个单位。以下校准器来自 48 个县级留出目标的训练/测试拆分，
    // 在留出集上的 ECE 约 0.05；Lift 下限用于防止完全弥散分布被稳定性误抬高。
    const standardized = (value: number, center: number, scale: number) => (logit(value) - center) / scale;
    const z = -1.6468547649390979
      + 0.40115802648115656 * standardized(p1, -6.006592160730171, 0.35296528730831467)
      + -0.7836850667682315 * standardized(concentration, -3.283992413631763, 0.49664637287618413)
      + 0.4929730795402482 * standardized(stability, -2.8750575973870207, 2.7700995430889934)
      + 0.5666058777912993 * standardized(coverage, 0.8969532707979154, 1.3810788998526327)
      + 0.379537466363746 * standardized(top2Share, 0.12098198981954487, 0.10281691323957626);
    const lift = p1 / (1 / posterior.length);
    const liftCap = Math.min(0.92, 0.03 + 0.075 * Math.max(0, lift - 1));
    calibrated = Math.max(0.01, Math.min(0.92, liftCap, sigmoid(z)));
    if (stability < 0.55) calibrated = Math.min(calibrated, 0.72);  } else if (posterior.length >= 100) {
    // 全球与地级市候选有数百个，p1 绝对值很小。这里使用 96 个全球留出目标、
    // 48/48 训练测试拆分得到的保守校准器，输入仍只来自当前后验与证据覆盖。
    // 测试集 ECE 约 0.10；为避免在证据结构尚不支持时误报 90%，该模式最高封顶 88%。
    const standardized = (value: number, center: number, scale: number) => (logit(value) - center) / scale;
    const z = -0.8445224616607628
      + -0.12524611758863455 * standardized(p1, -4.217789840085955, 0.26384103337223475)
      + -0.3986839464685353 * standardized(concentration, -2.5445039383794006, 0.3782247874371468)
      + 0.14477273144526917 * standardized(stability, -4.246840410109687, 2.7023704913215565)
      + 0.559633886814306 * standardized(coverage, 0.9742631727231785, 1.3043521622814886)
      + 0.9675822438487163 * standardized(top2Share, 0.1378616171306766, 0.12239689689704855);
    const lift = p1 / (1 / posterior.length);
    const liftCap = Math.min(0.88, 0.04 + 0.06 * Math.max(0, lift - 1));
    calibrated = Math.max(0.01, Math.min(0.88, liftCap, sigmoid(z)));
  } else {
    const rawScore = 0.45 * p1 + 0.25 * top2Share + 0.2 * concentration + 0.1 * coverage;
    calibrated = sigmoid(-6.3 + 14.9 * rawScore);
    if (stability < 0.55) calibrated = Math.min(calibrated, 0.78);
  }
  calibrated *= 0.75 + 0.25 * Math.max(0, Math.min(1, topDataQuality));
  return Math.max(0.001, Math.min(0.985, calibrated));
}

export function estimateStability(preference: PreferenceState, cities: City[], stats: Record<FeatureKey, FeatureStat>, seed = 1): number {
  if (cities.length === 0 || Object.keys(preference.weight).length === 0) return 0;
  const base = posteriorForPreference(preference, cities, stats);
  let topIndex = 0;
  for (let index = 1; index < base.length; index += 1) if (base[index] > base[topIndex]) topIndex = index;
  let state = seed >>> 0;
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const features = Object.keys(preference.weight) as FeatureKey[];
  let stable = 0;
  const iterations = 18;
  for (let iteration = 0; iteration < iterations; iteration += 1) {
    const sampled: PreferenceState = { sum: {}, weight: {} };
    for (const feature of features) {
      if (features.length > 8 && random() < 0.22) continue;
      const originalWeight = preference.weight[feature] ?? 0;
      const weight = originalWeight * (0.72 + random() * 0.56);
      sampled.weight[feature] = weight;
      sampled.sum[feature] = (preference.sum[feature] ?? 0) * (weight / Math.max(originalWeight, 0.001));
    }
    const posterior = posteriorForPreference(sampled, cities, stats);
    let candidateTop = 0;
    for (let index = 1; index < posterior.length; index += 1) if (posterior[index] > posterior[candidateTop]) candidateTop = index;
    if (candidateTop === topIndex) stable += 1;
  }
  return stable / iterations;
}

export function createInitialState(cities: City[]): MatchState {
  const posterior = new Float64Array(cities.length);
  posterior.fill(1 / Math.max(1, cities.length));
  return {
    posterior,
    preference: { sum: {}, weight: {} },
    featureStats: buildFeatureStats(cities),
    confidence: 1 / Math.max(1, cities.length),
    answeredIds: [],
    evidenceCount: 0,
    evidenceFeatures: [],
    history: [],
  };
}

export function applyAnswers(state: MatchState, cities: City[], question: Question, answers: Answer[]): MatchState {
  if (answers.length === 0) return state;
  const normalized = normalizeQuestionAnswers(question);
  const effectiveAnswers = normalized.filter((answer) => answers.some((selected) => selected.id === answer.id));
  const contextOnly = question.contextOnly === true;
  const informative = !contextOnly && effectiveAnswers.some((answer) => answer.signals.length > 0);
  const selectedFeatures = contextOnly ? [] : answerFeatures(effectiveAnswers);
  const preference = contextOnly ? copyPreference(state.preference) : mergePreference(state.preference, effectiveAnswers);
  const posterior = contextOnly ? copyPosterior(state.posterior) : posteriorForPreference(preference, cities, state.featureStats);
  const evidenceCount = state.evidenceCount + (informative ? 1 : 0);
  const evidenceFeatures = [...new Set([...state.evidenceFeatures, ...selectedFeatures])];
  let confidence = state.confidence;
  if (!contextOnly) {
    const stability = evidenceCount >= 20 ? estimateStability(preference, cities, state.featureStats, evidenceCount * 104729) : 0.5;
    let topIndex = 0;
    for (let index = 1; index < posterior.length; index += 1) if (posterior[index] > posterior[topIndex]) topIndex = index;
    const topQuality = cities[topIndex]?.dataQuality?.score ?? (cities[0]?.scope === 'cn-county' ? 0.55 : 0.8);
    const calibrated = matchConfidence(posterior, evidenceCount, evidenceFeatures, stability, topQuality);
    // 证据不足时不要把单题造成的偶然领先显示成高把握；超过 12 个有效线索后保持单调。
    const grounded = calibrated * (0.18 + 0.82 * Math.min(1, evidenceCount / 36));
    confidence = evidenceCount >= 12 ? Math.max(grounded, state.confidence) : grounded;
  }  const history = [...state.history, {
    questionId: question.id,
    answerIds: answers.map((answer) => answer.id),
    informative,
    features: selectedFeatures,
    preferenceBefore: copyPreference(state.preference),
    confidenceBefore: state.confidence,
    posterior: copyPosterior(state.posterior),
  }];
  return {
    posterior,
    preference,
    featureStats: state.featureStats,
    confidence,
    answeredIds: [...state.answeredIds, question.id],
    evidenceCount,
    evidenceFeatures,
    history,
  };
}

export function applyAnswer(state: MatchState, cities: City[], question: Question, answer: Answer): MatchState {
  return applyAnswers(state, cities, question, [answer]);
}

export function undoLastAnswer(state: MatchState): MatchState {
  const last = state.history.at(-1);
  if (!last) return state;
  const posterior = copyPosterior(last.posterior);
  const history = state.history.slice(0, -1);
  const evidenceCount = Math.max(0, state.evidenceCount - (last.informative ? 1 : 0));
  const evidenceFeatures = [...new Set(history.flatMap((record) => record.features))];
  return {
    posterior,
    preference: copyPreference(last.preferenceBefore),
    featureStats: state.featureStats,
    confidence: last.confidenceBefore,
    answeredIds: state.answeredIds.slice(0, -1),
    evidenceCount,
    evidenceFeatures,
    history,
  };
}

export function getConfidence(posterior: Float64Array): number {
  if (posterior.length === 0) return 0;
  return Math.max(...posterior);
}

export function canReveal(posterior: Float64Array, questionCount: number, evidenceCount = questionCount, features: FeatureKey[] = []): boolean {
  if (questionCount < MIN_QUESTIONS || evidenceCount < MIN_QUESTIONS || posterior.length === 0) return false;
  if (coveredFeatureGroups(features) < MIN_FEATURE_GROUPS) return false;
  const [first = 0, second = 0] = Array.from(posterior).sort((a, b) => b - a);
  return first - second >= MIN_MARGIN;
}

export function rankCities(posterior: Float64Array, cities: City[], limit = 3): RankedCity[] {
  return cities
    .map((city, index) => ({ city, probability: posterior[index] ?? 0, rank: 0 }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, limit)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}
