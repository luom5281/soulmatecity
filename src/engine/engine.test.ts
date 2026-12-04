import { describe, expect, it } from 'vitest';
import type { City, CityFeatures, FeatureKey, Question } from '../types';
import { FEATURE_GROUPS, FEATURE_KEYS } from '../types';
import { applyAnswers, canReveal, createInitialState, getConfidence, rankCities, undoLastAnswer } from './matcher';

function features(overrides: Partial<CityFeatures> = {}): CityFeatures {
  return { ...(Object.fromEntries(FEATURE_KEYS.map((key) => [key, 0.5])) as CityFeatures), ...overrides };
}
const baseCity = { country: '测试国', countryCode: 'TS', scope: 'global' as const, latitude: 0, longitude: 0, profileLevel: 'curated' as const, summary: '测试城市', highlights: ['测试'], sources: ['测试'] };
function city(id: string, name: string, changes: Partial<CityFeatures>): City { return { ...baseCity, id, name, features: features(changes) }; }
const cities: City[] = [
  city('coast', '海岸城', { coastal: 0.95, water: 0.9, humidity: 0.8, waterfrontLife: 0.9 }),
  city('mountain', '山地城', { mountain: 0.95, natureAccess: 0.9, hillTown: 0.9 }),
  city('inland', '内陆城', { coastal: 0.1, water: 0.2, humidity: 0.25 }),
  city('metro', '都会城', { urbanIntensity: 0.95, transit: 0.9, opportunity: 0.95 }),
  city('quiet', '安静城', { quietness: 0.9, slowPace: 0.85 }),
];
const seaQuestion: Question = {
  id: 'window-view', type: 'choice', category: 'geography', facet: '窗外景观', prompt: '窗外最想看到什么？',
  options: [
    { id: 'sea', label: '开阔海面', signals: [{ feature: 'coastal', target: 0.95, weight: 0.8 }, { feature: 'waterfrontLife', target: 0.9, weight: 0.6 }] },
    { id: 'forest', label: '山林', signals: [{ feature: 'mountain', target: 0.9, weight: 0.8 }, { feature: 'hillTown', target: 0.85, weight: 0.6 }] },
    { id: 'lights', label: '楼宇灯火', signals: [{ feature: 'urbanIntensity', target: 0.9, weight: 0.8 }, { feature: 'modernDistrict', target: 0.8, weight: 0.3 }] },
    { id: 'unsure', label: '我不太确定', signals: [] },
  ],
};
const revealFeatures = [...new Set(Object.values(FEATURE_GROUPS).flat())] as FeatureKey[];

describe('城市匹配引擎 v2', () => {
  it('初始后验为均匀分布', () => {
    const state = createInitialState(cities);
    state.posterior.forEach((probability) => expect(probability).toBeCloseTo(0.2, 10));
  });
  it('单答后后验仍归一化', () => {
    const state = applyAnswers(createInitialState(cities), cities, seaQuestion, [seaQuestion.options[0]]);
    expect(Array.from(state.posterior).reduce((sum, value) => sum + value, 0)).toBeCloseTo(1, 10);
  });
  it('多选同时提高符合多个选项特征的城市', () => {
    const state = applyAnswers(createInitialState(cities), cities, seaQuestion, [seaQuestion.options[0], seaQuestion.options[2]]);
    expect(state.posterior[0]).toBeGreaterThan(state.posterior[2]);
    expect(state.posterior[3]).toBeGreaterThan(state.posterior[2]);
    expect(state.evidenceCount).toBe(1);
    expect(state.evidenceFeatures).toEqual(expect.arrayContaining(['coastal', 'waterfrontLife', 'urbanIntensity', 'modernDistrict']));
  });
  it('选择我不太确定时后验保持不变且不计证据', () => {
    const initial = createInitialState(cities);
    const state = applyAnswers(initial, cities, seaQuestion, [seaQuestion.options[3]]);
    expect(Array.from(state.posterior)).toEqual(Array.from(initial.posterior));
    expect(state.evidenceCount).toBe(0);
    expect(state.evidenceFeatures).toEqual([]);
  });
  it('回退后恢复概率、证据与维度覆盖', () => {
    const initial = createInitialState(cities);
    const answered = applyAnswers(initial, cities, seaQuestion, [seaQuestion.options[0], seaQuestion.options[2]]);
    const restored = undoLastAnswer(answered);
    expect(Array.from(restored.posterior)).toEqual(Array.from(initial.posterior));
    expect(restored.evidenceCount).toBe(0);
    expect(restored.evidenceFeatures).toEqual([]);
  });
  it('县级候选会用同市相对特色做轻量 tie-breaker', () => {
    const highLocal: City = {
      ...city('local-high', '高相对县', { warmth: 0.5 }),
      scope: 'cn-county',
      localProfile: { warmth: 0.28, uniqueness: 0.12 },
    };
    const lowLocal: City = {
      ...city('local-low', '低相对县', { warmth: 0.5 }),
      scope: 'cn-county',
      localProfile: { warmth: -0.28, uniqueness: 0.12 },
    };
    const warmthQuestion: Question = {
      id: 'local-warmth', type: 'choice', category: 'climate', facet: '相对暖度', prompt: '暖度偏好',
      options: [
        { id: 'high', label: '更暖', signals: [{ feature: 'warmth', target: 0.9, weight: 1 }] },
        { id: 'low', label: '更冷', signals: [{ feature: 'warmth', target: 0.1, weight: 1 }] },
        { id: 'mid', label: '中间', signals: [{ feature: 'warmth', target: 0.5, weight: 0.2 }] },
        { id: 'unsure', label: '我不太确定', signals: [] },
      ],
    };
    const state = applyAnswers(createInitialState([highLocal, lowLocal]), [highLocal, lowLocal], warmthQuestion, [warmthQuestion.options[0]]);
    expect(state.posterior[0]).toBeGreaterThan(state.posterior[1]);
  });
  it('少量矛盾答案会被降权，不会把稳定偏好整体拉反', () => {
    const preferenceQuestion: Question = {
      id: 'consistency', type: 'choice', category: 'climate', facet: '温度', prompt: '冷热偏好',
      options: [
        { id: 'hot', label: '炎热', signals: [{ feature: 'warmth', target: 0.9, weight: 1 }] },
        { id: 'cold', label: '寒冷', signals: [{ feature: 'warmth', target: 0.1, weight: 1 }] },
        { id: 'mild', label: '温和', signals: [{ feature: 'warmth', target: 0.5, weight: 0.4 }] },
        { id: 'unsure', label: '我不太确定', signals: [] },
      ],
    };
    let state = createInitialState(cities);
    for (let count = 0; count < 3; count += 1) {
      state = applyAnswers(state, cities, preferenceQuestion, [preferenceQuestion.options[0]]);
    }
    state = applyAnswers(state, cities, preferenceQuestion, [preferenceQuestion.options[1]]);
    const target = (state.preference.sum.warmth ?? 0) / (state.preference.weight.warmth ?? 1);
    expect(target).toBeGreaterThan(0.75);
  });
  it('线索超过 12 个后，继续作答不会让界面把握反向下降', () => {
    let state = createInitialState(cities);
    let previous = 0;
    for (let count = 1; count <= 20; count += 1) {
      state = applyAnswers(state, cities, seaQuestion, [seaQuestion.options[0]]);
      if (count >= 12) {
        expect(state.confidence).toBeGreaterThanOrEqual(previous);
        previous = state.confidence;
      }
    }
  });
  it('达到最低题数且置信度校准通过后才可能揭晓', () => {
    const strong = new Float64Array([0.995, 0.001, 0.001, 0.001, 0.001, 0.001]);
    expect(canReveal(strong, 31, 31, revealFeatures)).toBe(false);
    expect(canReveal(strong, 44, 44, revealFeatures)).toBe(true);
    expect(canReveal(strong, 44, 44, revealFeatures.slice(0, 4))).toBe(false);
  });
  it('排序与置信度读取稳定', () => {
    const state = applyAnswers(createInitialState(cities), cities, seaQuestion, [seaQuestion.options[0]]);
    expect(rankCities(state.posterior, cities, 3)[0].city.id).toBe('coast');
    expect(getConfidence(state.posterior)).toBeGreaterThanOrEqual(0.2);
  });
});
