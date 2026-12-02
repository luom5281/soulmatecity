import type { City, MatchState, Question } from '../types';
import { answerFit, MATCH_TEMPERATURE, posteriorForAnswer } from './matcher';

function entropy(posterior: Float64Array): number {
  let value = 0;
  for (const probability of posterior) {
    if (probability > 0) value -= probability * Math.log(probability);
  }
  return value;
}

function primaryFeature(question: Question): string | null {
  const totals = new Map<string, number>();
  for (const option of question.options) {
    for (const signal of option.signals) {
      totals.set(signal.feature, (totals.get(signal.feature) ?? 0) + signal.weight);
    }
  }
  return [...totals.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))[0]?.[0] ?? null;
}

function expectedEntropy(
  state: MatchState,
  cities: City[],
  question: Question,
): number {
  const optionWeights = question.options.map((answer) => {
    if (answer.signals.length === 0) return 1;
    return cities.reduce((sum, city, index) => {
      return sum + state.posterior[index] * Math.exp(answerFit(city, answer) / MATCH_TEMPERATURE);
    }, 0);
  });
  const totalWeight = optionWeights.reduce((sum, value) => sum + value, 0);

  return question.options.reduce((sum, answer, index) => {
    const weight = totalWeight > 0 ? optionWeights[index] / totalWeight : 1 / question.options.length;
    return sum + weight * entropy(posteriorForAnswer(state.posterior, cities, answer));
  }, 0);
}

export function selectNextQuestion(
  state: MatchState,
  cities: City[],
  questions: Question[],
  askedIds: string[],
): Question | null {
  const asked = new Set(askedIds);
  const questionMap = new Map(questions.map((question) => [question.id, question]));
  const categoryCounts = new Map<string, number>();
  const featureCounts = new Map<string, number>();

  for (const record of state.history) {
    const question = questionMap.get(record.questionId);
    if (!question) continue;
    categoryCounts.set(question.category, (categoryCounts.get(question.category) ?? 0) + 1);

    const answer = question.options.find((option) => option.id === record.answerId);
    // “我不太确定”不增加任何画像特征的覆盖次数。
    if (!answer || answer.signals.length === 0) continue;
    const feature = primaryFeature(question);
    if (feature) featureCounts.set(feature, (featureCounts.get(feature) ?? 0) + 1);
  }

  const currentEntropy = entropy(state.posterior);
  const candidates = questions
    .filter((question) => !asked.has(question.id))
    .map((question) => {
      const nextEntropy = expectedEntropy(state, cities, question);
      const feature = primaryFeature(question);
      return {
        question,
        gain: currentEntropy - nextEntropy,
        categoryCount: categoryCounts.get(question.category) ?? 0,
        featureCount: feature ? featureCounts.get(feature) ?? 0 : 0,
      };
    })
    .filter((candidate) => Number.isFinite(candidate.gain))
    .sort((a, b) => {
      // 信息增益永远是主排序；覆盖次数只在同分时用于平衡题型。
      if (Math.abs(a.gain - b.gain) > 1e-12) return b.gain - a.gain;
      if (a.categoryCount !== b.categoryCount) return a.categoryCount - b.categoryCount;
      if (a.featureCount !== b.featureCount) return a.featureCount - b.featureCount;
      return a.question.id.localeCompare(b.question.id);
    });

  return candidates[0]?.question ?? null;
}
