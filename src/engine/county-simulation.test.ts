import { describe, expect, it } from 'vitest';
import countyRaw from '../data/cities.cn-county.json';
import { questions } from '../data/questions';
import type { City, Question } from '../types';
import { applyAnswer, canReveal, createInitialState, rankCities } from './matcher';
import { selectNextQuestion } from './selector';

const cities = countyRaw as City[];

function answerForCity(question: Question, city: City) {
  return question.options
    .filter((option) => option.signals.length > 0)
    .map((option) => ({
      option,
      score: option.signals.reduce((sum, signal) => {
        const difference = city.features[signal.feature] - signal.target;
        return sum + signal.weight * Math.exp(-(difference * difference) / (2 * 0.28 * 0.28));
      }, 0),
    }))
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
  return {
    reached: canReveal(state.posterior, state.answeredIds.length),
    count: state.answeredIds.length,
    confidence: state.confidence,
    result: rankCities(state.posterior, cities, 1)[0]?.city.name,
  };
}

describe('县级单位匹配模拟', () => {
  it('在 30 个线索内仍有机会达到 90%', () => {
    const sample = Array.from({ length: 8 }, (_, index) => cities[(index * 347) % cities.length]);
    const results = sample.map(simulate);
    console.info(results);
    expect(results.filter((result) => result.reached).length).toBeGreaterThanOrEqual(4);
  }, 180000);
});
