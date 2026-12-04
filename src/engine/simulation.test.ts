import { describe, expect, it } from 'vitest';
import globalCitiesRaw from '../data/cities.global.json';
import { questions } from '../data/questions';
import type { City, FeatureKey, Question } from '../types';
import { applyAnswers, buildFeatureStats, createInitialState, normalizeQuestionAnswers, rankCities } from './matcher';
import { selectNextQuestion } from './selector';

const cities = globalCitiesRaw as City[];

function mulberry32(seed: number) {
  let value = seed >>> 0;
  return () => {
    value += 0x6D2B79F5;
    let result = Math.imul(value ^ (value >>> 15), value | 1);
    result ^= result + Math.imul(result ^ (result >>> 7), result | 61);
    return ((result ^ (result >>> 14)) >>> 0) / 4294967296;
  };
}

function normalCdf(value: number) {
  const x = Math.abs(value) / Math.sqrt(2);
  const t = 1 / (1 + 0.3275911 * x);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return 0.5 * (1 + (value >= 0 ? erf : -erf));
}

const stats = buildFeatureStats(cities);

function preferenceFor(city: City, random: () => number) {
  return Object.fromEntries(Object.entries(city.features).map(([feature, value]) => {
    const percentile = normalCdf((value - stats[feature as FeatureKey].mean) / Math.max(0.025, stats[feature as FeatureKey].std));
    return [feature, Math.max(0.02, Math.min(0.98, percentile + (random() - 0.5) * 0.12))];
  }));
}

function optionFit(preference: Record<string, number>, question: Question, optionIndex: number) {
  const option = normalizeQuestionAnswers(question)[optionIndex];
  let score = 0;
  let weight = 0;
  for (const signal of option.signals) {
    const difference = (preference[signal.feature] ?? 0.5) - signal.target;
    score += signal.weight * Math.exp(-(difference * difference) / (2 * 0.22 * 0.22));
    weight += signal.weight;
  }
  return weight ? score / weight : 0;
}

function answersFor(preference: Record<string, number>, question: Question, random: () => number) {
  if (random() < 0.04) return [question.options[3]];
  const scored = [0, 1, 2]
    .map((index) => ({ index, score: optionFit(preference, question, index) }))
    .sort((a, b) => b.score - a.score);
  const selected = [question.options[scored[0].index]];
  if (random() < 0.18 && scored[1].score >= scored[0].score * 0.72) selected.push(question.options[scored[1].index]);
  return selected;
}

function simulate(city: City) {
  const random = mulberry32([...city.id].reduce((hash, character) => Math.imul(hash ^ character.charCodeAt(0), 16777619), 0x9e3779b9));
  const preference = preferenceFor(city, random);
  let state = createInitialState(cities);
  for (let count = 0; count < 60; count += 1) {
    const question = selectNextQuestion(state, cities, questions, state.answeredIds, 0);
    if (!question) break;
    state = applyAnswers(state, cities, question, answersFor(preference, question, random));
  }
  const ranked = rankCities(state.posterior, cities, 10);
  const rank = ranked.findIndex((entry) => entry.city.id === city.id) + 1;
  const sorted = Array.from(state.posterior).sort((a, b) => b - a);
  return { cityId: city.id, rank, confidence: state.confidence, p1: sorted[0], p2: sorted[1], p5: sorted.slice(0, 5).reduce((sum, value) => sum + value, 0), preferred: ranked[0]?.city.id };
}

describe('真实城市画像模拟', () => {
  it('带噪声玩家经过多轮线索后，目标城市进入小候选集的概率达到可用水平', () => {
    const sample = Array.from({ length: 8 }, (_, index) => cities[(index * 61 + 13) % cities.length]);
    const results = sample.map(simulate);
    const top1 = results.filter((result) => result.rank === 1).length;
    const top5 = results.filter((result) => result.rank >= 1 && result.rank <= 5).length;
    const top10 = results.filter((result) => result.rank >= 1 && result.rank <= 10).length;
    console.info({ top1, top5, top10, results });
    expect(top1).toBeGreaterThanOrEqual(2);
    expect(top5).toBeGreaterThanOrEqual(5);
    expect(top10).toBeGreaterThanOrEqual(6);
  }, 180000);
});
