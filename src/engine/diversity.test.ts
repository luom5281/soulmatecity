import { describe, expect, it } from 'vitest';
import { questions } from '../data/questions';
import { FEATURE_KEYS, type City, type CityFeatures } from '../types';
import { applyAnswers, createInitialState } from './matcher';
import { selectNextQuestion } from './selector';

function seeded(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

const cities: City[] = Array.from({ length: 180 }, (_, index) => {
  const random = seeded(index + 17);
  const features = Object.fromEntries(FEATURE_KEYS.map((key) => [key, random()])) as CityFeatures;
  return {
    id: `city-${index}`, name: `城${index}`, country: '测试国', countryCode: 'TS', scope: 'global',
    latitude: 0, longitude: 0, profileLevel: 'derived', summary: '测试', highlights: ['测试'], features, sources: ['测试'],
  };
});

function session(seed: number, steps: number, recentQuestionIds: string[] = []) {
  let state = createInitialState(cities);
  const asked: string[] = [];
  for (let index = 0; index < steps; index += 1) {
    const question = selectNextQuestion(state, cities, questions, state.answeredIds, seed, recentQuestionIds);
    if (!question) break;
    asked.push(question.id);
    const option = question.options[index % 3];
    state = applyAnswers(state, cities, question, [option]);
  }
  return asked;
}

describe('自适应题库多样性', () => {
  it('生活阶段锚题固定先问，之后的开场方向随种子变化', () => {
    const nextQuestions = new Set<string | undefined>();
    for (let index = 0; index < 24; index += 1) {
      const initial = createInitialState(cities);
      const anchor = selectNextQuestion(initial, cities, questions, [], index * 97);
      expect(anchor?.id).toBe('context-life-focus');
      const contextState = applyAnswers(initial, cities, anchor!, [anchor!.options[0]]);
      nextQuestions.add(selectNextQuestion(contextState, cities, questions, contextState.answeredIds, index * 97)?.id);
    }
    expect(nextQuestions.size).toBeGreaterThanOrEqual(6);
  });
  it('连续两局各 60 题不会重复上一局题目', () => {
    const first = session(7001, 60);
    const second = session(7002, 60, first);
    const overlap = second.filter((id) => id !== 'context-life-focus' && first.includes(id));
    expect(first).toHaveLength(60);
    expect(second).toHaveLength(60);
    expect(overlap).toEqual([]);
  }, 120000);
  it('不同回合的题目组合有明显变化', () => {
    const runs = Array.from({ length: 5 }, (_, index) => session(index * 1237, 12));
    for (const run of runs) expect(new Set(run).size).toBe(run.length);
    let comparisons = 0;
    let overlap = 0;
    for (let a = 0; a < runs.length; a += 1) {
      for (let b = a + 1; b < runs.length; b += 1) {
        const intersection = runs[a].filter((id) => runs[b].includes(id)).length;
        const union = new Set([...runs[a], ...runs[b]]).size;
        overlap += intersection / union;
        comparisons += 1;
      }
    }
    expect(overlap / comparisons).toBeLessThan(0.65);
  }, 120000);
});
