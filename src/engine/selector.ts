import type { City, FeatureKey, FeatureGroup, MatchState, Question } from '../types';
import { FEATURE_GROUPS } from '../types';
import { answerFit, MATCH_TEMPERATURE, mergePreference, normalizeQuestionAnswers, posteriorForPreference } from './matcher';

function entropy(posterior: Float64Array): number {
  let value = 0;
  for (const probability of posterior) {
    if (probability > 0) value -= probability * Math.log(probability);
  }
  return value;
}

const CORE_FEATURES: FeatureKey[] = [
  'warmth', 'humidity', 'coastal', 'mountain', 'urbanIntensity', 'slowPace',
  'walkability', 'affordability', 'heritage', 'food', 'nightlife', 'natureAccess',
];

function questionWeights(question: Question): Map<FeatureKey, number> {
  const totals = new Map<FeatureKey, number>();
  for (const option of question.options) {
    for (const signal of option.signals) {
      totals.set(signal.feature, (totals.get(signal.feature) ?? 0) + signal.weight);
    }
  }
  return totals;
}

function cosineSimilarity(a: Map<FeatureKey, number>, b: Map<FeatureKey, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (const value of a.values()) normA += value * value;
  for (const value of b.values()) normB += value * value;
  for (const [feature, value] of a) dot += value * (b.get(feature) ?? 0);
  if (normA === 0 || normB === 0) return 0;
  return dot / Math.sqrt(normA * normB);
}

export function questionGroups(question: Question): FeatureGroup[] {
  const features = new Set(question.options.flatMap((option) => option.signals.map((signal) => signal.feature)));
  return (Object.entries(FEATURE_GROUPS) as Array<[FeatureGroup, FeatureKey[]]>)
    .filter(([, group]) => group.some((feature) => features.has(feature)))
    .map(([name]) => name);
}

interface ActiveSubset {
  cities: City[];
  posterior: Float64Array;
}

function activeSubset(state: MatchState, cities: City[], maxCities?: number): ActiveSubset {
  const focusLimit = maxCities ?? (state.evidenceCount >= 40 ? 40 : state.evidenceCount >= 24 ? 80 : state.evidenceCount >= 10 ? 240 : 480);
  if (cities.length <= focusLimit) return { cities, posterior: state.posterior };
  const indices: number[] = [];
  if (state.evidenceCount === 0) {
    const step = Math.max(1, cities.length / focusLimit);
    for (let cursor = 0; cursor < cities.length && indices.length < focusLimit; cursor += step) indices.push(Math.floor(Math.min(cities.length - 1, cursor)));
  } else {
    const ranked = Array.from(state.posterior.keys()).sort((a, b) => state.posterior[b] - state.posterior[a]);
    const topCount = Math.min(ranked.length, Math.floor(focusLimit * 0.82));
    indices.push(...ranked.slice(0, topCount));
    const remaining = ranked.slice(topCount);
    const needed = Math.max(0, focusLimit - indices.length);
    if (remaining.length && needed) {
      const step = Math.max(1, remaining.length / needed);
      for (let cursor = 0; cursor < remaining.length && indices.length < focusLimit; cursor += step) indices.push(remaining[Math.floor(cursor)]);
    }
  }
  const posterior = new Float64Array(indices.length);
  const total = indices.reduce((sum, index) => sum + state.posterior[index], 0);
  indices.forEach((index, position) => { posterior[position] = state.posterior[index] / Math.max(total, Number.MIN_VALUE); });
  return { cities: indices.map((index) => cities[index]), posterior };
}

export function questionDiscrimination(state: MatchState, subset: ActiveSubset, question: Question): number {
  const byFeature = new Map<FeatureKey, number[]>();
  for (const option of normalizeQuestionAnswers(question)) {
    for (const signal of option.signals) {
      const targets = byFeature.get(signal.feature) ?? [];
      targets.push(signal.target);
      byFeature.set(signal.feature, targets);
    }
  }
  let score = 0;
  for (const [feature, targets] of byFeature) {
    const stat = state.featureStats[feature];
    if (!stat) continue;
    let mean = 0;
    for (let index = 0; index < subset.cities.length; index += 1) mean += subset.cities[index].features[feature] * subset.posterior[index];
    let variance = 0;
    for (let index = 0; index < subset.cities.length; index += 1) variance += subset.posterior[index] * (subset.cities[index].features[feature] - mean) ** 2;
    const spread = targets.length ? Math.max(...targets) - Math.min(...targets) : 0;
    score += stat.weight * Math.sqrt(Math.max(0, variance)) * spread;
  }
  return score;
}

export function expectedEntropy(state: MatchState, cities: City[], question: Question, subset = activeSubset(state, cities)): number {
  const normalized = normalizeQuestionAnswers(question);
  const optionWeights = normalized.map((answer) => {
    if (answer.signals.length === 0) return 1;
    return subset.cities.reduce((sum, city, index) => sum + subset.posterior[index] * Math.exp(answerFit(city, answer, state.featureStats) / MATCH_TEMPERATURE), 0);
  });
  const total = optionWeights.reduce((sum, value) => sum + value, 0);
  return normalized.reduce((sum, answer, index) => {
    const probability = total > 0 ? optionWeights[index] / total : 1 / normalized.length;
    return sum + probability * entropy(posteriorForPreference(mergePreference(state.preference, [answer]), subset.cities, state.featureStats));
  }, 0);
}

function mulberry32(seed: number): number {
  let value = seed >>> 0;
  value += 0x6D2B79F5;
  value = Math.imul(value ^ (value >>> 15), value | 1);
  value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
  return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
}

function chooseWeighted<T>(items: Array<{ item: T; weight: number }>, random: number): T {
  const total = items.reduce((sum, entry) => sum + entry.weight, 0);
  let target = random * total;
  for (const entry of items) {
    target -= entry.weight;
    if (target <= 0) return entry.item;
  }
  return items.at(-1)!.item;
}

function featureScarcity(questions: Question[]): Map<FeatureKey, number> {
  const counts = new Map<FeatureKey, number>();
  for (const question of questions) {
    for (const option of question.options) {
      for (const signal of option.signals) counts.set(signal.feature, (counts.get(signal.feature) ?? 0) + 1);
    }
  }
  const values = [...counts.values()].sort((a, b) => a - b);
  const median = values[Math.floor(values.length / 2)] ?? 1;
  return new Map([...counts].map(([feature, count]) => [feature, Math.max(0.75, Math.min(1.5, Math.sqrt(median / Math.max(1, count))))]));
}

export function selectNextQuestion(
  state: MatchState,
  cities: City[],
  questions: Question[],
  askedIds: string[],
  seed = 0,
  recentQuestionIds: string[] = [],
): Question | null {
  const asked = new Set(askedIds);
  const recentCounts = new Map<string, number>();
  for (const id of recentQuestionIds) recentCounts.set(id, (recentCounts.get(id) ?? 0) + 1);
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const askedQuestions = state.history
    .map((record) => questionMap.get(record.questionId))
    .filter((question): question is Question => Boolean(question));
  const askedVectors = askedQuestions.map(questionWeights);
  const categoryCounts = new Map<string, number>();
  const featureMentions = new Map<FeatureKey, number>();
  for (const record of state.history) {
    for (const feature of record.features) featureMentions.set(feature, (featureMentions.get(feature) ?? 0) + 1);
  }
  for (const question of askedQuestions) {
    categoryCounts.set(question.category, (categoryCounts.get(question.category) ?? 0) + 1);
  }
  const groupCounts = new Map<FeatureGroup, number>();
  for (const question of askedQuestions) {
    for (const group of questionGroups(question)) groupCounts.set(group, (groupCounts.get(group) ?? 0) + 1);
  }

  const working = activeSubset(state, cities);
  const currentEntropy = entropy(working.posterior);
  const scarcity = featureScarcity(questions);
  const featureVariance = new Map<FeatureKey, number>();
  for (const feature of Object.keys(state.featureStats) as FeatureKey[]) {
    let featureMean = 0;
    for (let index = 0; index < working.cities.length; index += 1) featureMean += working.cities[index].features[feature] * working.posterior[index];
    let variance = 0;
    for (let index = 0; index < working.cities.length; index += 1) variance += working.posterior[index] * (working.cities[index].features[feature] - featureMean) ** 2;
    featureVariance.set(feature, variance);
  }
  const fastDiscrimination = (question: Question): number => {
    const byFeature = new Map<FeatureKey, number[]>();
    for (const option of normalizeQuestionAnswers(question)) {
      for (const signal of option.signals) {
        const targets = byFeature.get(signal.feature) ?? [];
        targets.push(signal.target);
        byFeature.set(signal.feature, targets);
      }
    }
    let score = 0;
    for (const [feature, targets] of byFeature) {
      const stat = state.featureStats[feature];
      if (!stat) continue;
      const spread = targets.length ? Math.max(...targets) - Math.min(...targets) : 0;
      score += stat.weight * (scarcity.get(feature) ?? 1) * Math.sqrt(Math.max(0, featureVariance.get(feature) ?? 0)) * spread;
    }
    return score;
  };
  const cityScope = cities[0]?.scope ?? 'global';
  const anchor = state.history.length === 0
    ? questions.find((question) => question.anchor && !asked.has(question.id) && (!question.scopes?.length || question.scopes.includes(cityScope)))
    : undefined;
  const eligibleQuestions = anchor ? [anchor] : questions
    .filter((question) => !question.scopes?.length || question.scopes.includes(cityScope))
    .filter((question) => !asked.has(question.id))
    .filter((question) => !question.requires?.length || question.requires.some((feature) => (state.preference.weight[feature] ?? 0) > 0 || state.evidenceFeatures.includes(feature)))
    .filter((question) => !question.requiresAnswers?.length || question.requiresAnswers.some((answerId) => state.history.some((record) => record.answerIds.includes(answerId))));  // 最近几局见过的题先进入冷却池；只有新鲜题不足时，才允许旧题回到候选。
  const freshQuestions = eligibleQuestions.filter((question) => !recentCounts.has(question.id));
  const candidateQuestions = freshQuestions.length >= 8 ? freshQuestions : eligibleQuestions;
  const candidatesByDiscrimination = candidateQuestions
    .map((question) => ({
      question,
      vector: questionWeights(question),
      discrimination: fastDiscrimination(question),
    }))
    .filter((candidate) => Number.isFinite(candidate.discrimination))
    .sort((a, b) => b.discrimination - a.discrimination || a.question.id.localeCompare(b.question.id))
    .slice(0, state.evidenceCount >= 12 ? 10 : 96);
  const candidates = candidatesByDiscrimination
    .map(({ question, vector }) => {
      const maxSimilarity = askedVectors.length
        ? Math.max(...askedVectors.map((previous) => cosineSimilarity(vector, previous)))
        : 0;
      const groups = questionGroups(question);
      const lowCoverage = groups.reduce((sum, group) => sum + Math.max(0, 3 - (groupCounts.get(group) ?? 0)), 0);
      const questionFeatures = new Set([...vector.keys()]);
      const missingCore = CORE_FEATURES.reduce((sum, feature) => sum + (questionFeatures.has(feature) && (featureMentions.get(feature) ?? 0) < 3 ? 1 : 0), 0);
      const gain = state.evidenceCount >= 12
        ? Math.max(0, currentEntropy - expectedEntropy(state, cities, question, working))
        : fastDiscrimination(question);
      const noveltyPenalty = 1 - 0.5 * Math.max(0, maxSimilarity - 0.6);
      const categoryNeed = 1 - Math.min(1, (categoryCounts.get(question.category) ?? 0) / 3);
      const lateStage = state.evidenceCount >= 24;
      // 后段只保留很弱的覆盖度奖励，避免为了补齐维度而牺牲对领先候选的区分能力。
      const coverageMultiplier = lateStage
        ? 1 + 0.02 * lowCoverage + 0.06 * missingCore + 0.02 * categoryNeed
        : 1 + 0.08 * lowCoverage + 0.25 * missingCore + 0.05 * categoryNeed;
      // 最近几轮见过的题只降权，不永久排除；信息量明显更高时仍可再次出现。
      const exposurePenalty = 1 / (1 + Math.min(3, recentCounts.get(question.id) ?? 0) * 0.9);
      return {
        question,
        score: (gain + 0.0001) * noveltyPenalty * coverageMultiplier * exposurePenalty,
        gain,
      };
    })
    .filter((candidate) => Number.isFinite(candidate.score))
    .sort((a, b) => b.score - a.score || a.question.id.localeCompare(b.question.id));

  if (candidates.length === 0) return null;
  const shortlistSize = state.evidenceCount >= 40
    ? 5
    : state.evidenceCount >= 32
      ? 8
      : Math.min(20, Math.max(8, Math.ceil(questions.length * 0.045)));
  const shortlist = candidates.slice(0, Math.min(shortlistSize, candidates.length));
  const lowest = shortlist.at(-1)!.score;
  const weightExponent = state.evidenceCount >= 40 ? 3.2 : state.evidenceCount >= 32 ? 1.7 : 1.35;
  const weights = shortlist.map((candidate) => ({ item: candidate.question, weight: Math.max(0.001, candidate.score - lowest + 0.001) ** weightExponent }));
  return chooseWeighted(weights, mulberry32(seed + askedIds.length * 7919));
}
