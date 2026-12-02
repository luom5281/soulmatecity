import { describe, expect, it } from 'vitest';
import type { Answer, City, CityFeatures, Question } from '../types';
import { FEATURE_KEYS } from '../types';
import {
  applyAnswer,
  canReveal,
  createInitialState,
  getConfidence,
  rankCities,
  undoLastAnswer,
} from './matcher';

function features(overrides: Partial<CityFeatures> = {}): CityFeatures {
  return Object.fromEntries(
    FEATURE_KEYS.map((key) => [key, 0.5]),
  ) as CityFeatures as CityFeatures & Record<string, number> as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures as CityFeatures;
}

const baseCity = {
  country: '测试国',
  countryCode: 'TS',
  scope: 'global' as const,
  latitude: 0,
  longitude: 0,
  profileLevel: 'curated' as const,
  summary: '测试城市',
  highlights: ['测试'],
  sources: ['测试'],
};

function city(id: string, name: string, changes: Partial<CityFeatures>): City {
  return { ...baseCity, id, name, features: { ...features(), ...changes } };
}

const cities: City[] = [
  city('coast', '海岸城', { coastal: 0.95, water: 0.9, humidity: 0.8 }),
  city('mountain', '山地城', { mountain: 0.95, natureAccess: 0.9 }),
  city('inland', '内陆城', { coastal: 0.1, water: 0.2, humidity: 0.25 }),
  city('metro', '都会城', { urbanIntensity: 0.95, transit: 0.9, opportunity: 0.95 }),
  city('quiet', '安静城', { quietness: 0.9, slowPace: 0.85 }),
];

const seaQuestion: Question = {
  id: 'window-view',
  type: 'choice',
  category: 'geography',
  prompt: '窗外最想看到什么？',
  options: [
    {
      id: 'sea',
      label: '开阔海面',
      signals: [
        { feature: 'coastal', target: 0.95, weight: 0.8 },
        { feature: 'water', target: 0.9, weight: 0.5 },
      ],
    },
    { id: 'forest', label: '山林', signals: [{ feature: 'mountain', target: 0.9, weight: 0.8 }] },
    { id: 'lights', label: '楼宇灯火', signals: [{ feature: 'urbanIntensity', target: 0.9, weight: 0.8 }] },
    { id: 'unsure', label: '我不太确定', signals: [] },
  ],
};

describe('城市匹配引擎', () => {
  it('初始后验为均匀分布', () => {
    const state = createInitialState(cities);
    state.posterior.forEach((probability) => expect(probability).toBeCloseTo(0.2, 10));
  });

  it('答完后后验仍归一化', () => {
    const state = applyAnswer(createInitialState(cities), cities, seaQuestion, seaQuestion.options[0]);
    const total = Array.from(state.posterior).reduce((sum, value) => sum + value, 0);
    expect(total).toBeCloseTo(1, 10);
  });

  it('偏好海面时提高海岸城市的概率', () => {
    const state = applyAnswer(createInitialState(cities), cities, seaQuestion, seaQuestion.options[0]);
    expect(state.posterior[0]).toBeGreaterThan(state.posterior[2]);
    expect(rankCities(state.posterior, cities, 3)[0].city.id).toBe('coast');
    expect(state.evidenceCount).toBe(1);
  });

  it('选择我不太确定时后验保持不变', () => {
    const initial = createInitialState(cities);
    const state = applyAnswer(initial, cities, seaQuestion, seaQuestion.options[3]);
    expect(Array.from(state.posterior)).toEqual(Array.from(initial.posterior));
    expect(state.history).toHaveLength(1);
    expect(state.evidenceCount).toBe(0);
  });

  it('回退后恢复上一步概率', () => {
    const initial = createInitialState(cities);
    const answered = applyAnswer(initial, cities, seaQuestion, seaQuestion.options[0]);
    const restored = undoLastAnswer(answered);
    expect(Array.from(restored.posterior)).toEqual(Array.from(initial.posterior));
    expect(restored.history).toHaveLength(0);
    expect(restored.evidenceCount).toBe(0);
  });

  it('至少 12 个有效线索后才揭晓', () => {
    expect(canReveal(new Float64Array([0.95, 0.03, 0.02]), 11, 11)).toBe(false);
    expect(canReveal(new Float64Array([0.91, 0.08, 0.01]), 12, 12)).toBe(true);
    expect(canReveal(new Float64Array([0.91, 0.08, 0.01]), 14, 11)).toBe(false);
    expect(canReveal(new Float64Array([0.89, 0.1, 0.01]), 12, 12)).toBe(false);
  });
});


