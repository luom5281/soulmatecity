import { describe, expect, it } from 'vitest';
import globalCitiesRaw from '../data/cities.global.json';
import { questions } from '../data/questions';
import type { City, Question } from '../types';
import { applyAnswer, canReveal, createInitialState, rankCities } from './matcher';
import { selectNextQuestion } from './selector';

const cities = globalCitiesRaw as City[];

function answerForCity(question: Question, city: City) {
  const options = question.options.filter((option) => option.signals.length > 0);
  return options
    .map((option) => {
      const score = option.signals.reduce((sum, signal) => {
        const difference = city.features[signal.feature] - signal.target;
        return sum + signal.weight * Math.exp(-(difference * difference) / (2 * 0.28 * 0.28));
      }, 0);
      return { option, score };
    })
    .sort((a, b) => b.score - a.score)[0].option;
}

function simulate(city: City) {
  let state = createInitialState(cities);
  for (let count = 1; count <= 30; count += 1) {
    const question = selectNextQuestion(state, cities, questions, state.answeredIds);
    if (!question) break;
    state = applyAnswer(state, cities, question, answerForCity(question, city));
    if (canReveal(state.posterior, state.answeredIds.length)) break;
  }
  const ranked = rankCities(state.posterior, cities, 3);
  return {
    reached: canReveal(state.posterior, state.answeredIds.length),
    count: state.answeredIds.length,
    resultId: ranked[0]?.city.id,
    top3: ranked.map((entry) => entry.city.id),
    confidence: state.confidence,
  };
}

describe('真实城市画像模拟', () => {
  it('抽样城市能在合理题数内收敛', () => {
    const sample = Array.from({ length: 30 }, (_, index) => cities[(index * 17) % cities.length]);
    const results = sample.map(simulate);
    const reached = results.filter((result) => result.reached);
    const average = reached.reduce((sum, result) => sum + result.count, 0) / Math.max(1, reached.length);
    console.log({ reached: reached.length, averageQuestions: average, results: results.slice(0, 8) });
    expect(reached.length / sample.length).toBeGreaterThanOrEqual(0.8);
    expect(average).toBeLessThanOrEqual(24);
  }, 120000);
});
