import type { Answer, City, MatchState, Question, RankedCity } from '../types';

const SIGMA = 0.28;
const TEMPERATURE = 0.18;
const MIN_EVIDENCE = 12;
const REVEAL_THRESHOLD = 0.9;
const MIN_MARGIN = 0.02;

function copyPosterior(posterior: Float64Array): Float64Array {
  return new Float64Array(posterior);
}

function softmax(logits: number[]): Float64Array {
  const max = Math.max(...logits);
  const exps = logits.map((value) => Math.exp(value - max));
  const total = exps.reduce((sum, value) => sum + value, 0);
  return new Float64Array(exps.map((value) => value / total));
}

export function answerFit(city: City, answer: Answer): number {
  if (answer.signals.length === 0) return 0;

  return answer.signals.reduce((score, signal) => {
    const difference = city.features[signal.feature] - signal.target;
    const fit = Math.exp(-(difference * difference) / (2 * SIGMA * SIGMA));
    return score + signal.weight * fit;
  }, 0);
}

export const MATCH_TEMPERATURE = TEMPERATURE;

export function posteriorForAnswer(
  posterior: Float64Array,
  cities: City[],
  answer: Answer,
): Float64Array {
  if (answer.signals.length === 0) return copyPosterior(posterior);

  const logits = cities.map((city, index) => {
    const current = Math.max(posterior[index], Number.MIN_VALUE);
    return Math.log(current) + answerFit(city, answer) / TEMPERATURE;
  });
  return softmax(logits);
}

export function createInitialState(cities: City[]): MatchState {
  const posterior = new Float64Array(cities.length);
  posterior.fill(1 / cities.length);
  return {
    posterior,
    confidence: 1 / cities.length,
    answeredIds: [],
    evidenceCount: 0,
    history: [],
  };
}

export function applyAnswer(
  state: MatchState,
  cities: City[],
  question: Question,
  answer: Answer,
): MatchState {
  const history = [
    ...state.history,
    {
      questionId: question.id,
      answerId: answer.id,
      informative: answer.signals.length > 0,
      posterior: copyPosterior(state.posterior),
    },
  ];
  const answeredIds = [...state.answeredIds, question.id];
  const evidenceCount = state.evidenceCount + (answer.signals.length > 0 ? 1 : 0);
  const posterior = posteriorForAnswer(state.posterior, cities, answer);

  return {
    posterior,
    confidence: getConfidence(posterior),
    answeredIds,
    evidenceCount,
    history,
  };
}

export function undoLastAnswer(state: MatchState): MatchState {
  const last = state.history.at(-1);
  if (!last) return state;

  const posterior = copyPosterior(last.posterior);
  const history = state.history.slice(0, -1);
  const answeredIds = state.answeredIds.slice(0, -1);
  const evidenceCount = Math.max(0, state.evidenceCount - (last.informative ? 1 : 0));
  return {
    posterior,
    confidence: getConfidence(posterior),
    answeredIds,
    evidenceCount,
    history,
  };
}

export function getConfidence(posterior: Float64Array): number {
  if (posterior.length === 0) return 0;
  return Math.max(...posterior);
}

export function canReveal(posterior: Float64Array, questionCount: number, evidenceCount = questionCount): boolean {
  if (questionCount < MIN_EVIDENCE || evidenceCount < MIN_EVIDENCE || posterior.length === 0) return false;
  const [first = 0, second = 0] = Array.from(posterior).sort((a, b) => b - a);
  return first >= REVEAL_THRESHOLD && first - second >= MIN_MARGIN;
}

export function rankCities(
  posterior: Float64Array,
  cities: City[],
  limit = 3,
): RankedCity[] {
  return cities
    .map((city, index) => ({ city, probability: posterior[index] ?? 0, rank: 0 }))
    .sort((a, b) => b.probability - a.probability)
    .slice(0, limit)
    .map((entry, index) => ({ ...entry, rank: index + 1 }));
}
