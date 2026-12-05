import { describe, expect, it } from 'vitest';
import type { City, CityFeatures, Question } from '../types';
import { FEATURE_KEYS } from '../types';
import { applyAnswer, applyAnswers, createInitialState } from './matcher';
import { questionDiscrimination, selectNextQuestion } from './selector';

function features(overrides: Partial<CityFeatures> = {}): CityFeatures {
  return { ...(Object.fromEntries(FEATURE_KEYS.map((key) => [key, 0.5])) as CityFeatures), ...overrides };
}

const base = {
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

const cities: City[] = [
  { ...base, id: 'a', name: '甲', features: features({ coastal: 0.9, mountain: 0.1, urbanIntensity: 0.8 }) },
  { ...base, id: 'b', name: '乙', features: features({ coastal: 0.1, mountain: 0.9, urbanIntensity: 0.2 }) },
  { ...base, id: 'c', name: '丙', features: features({ coastal: 0.8, mountain: 0.2, urbanIntensity: 0.7 }) },
  { ...base, id: 'd', name: '丁', features: features({ coastal: 0.2, mountain: 0.8, urbanIntensity: 0.3 }) },
];

const questions: Question[] = [
  {
    id: 'strong-coast', type: 'choice', category: 'geography', facet: '海岸偏好', prompt: '你想靠近海吗？',
    options: [
      { id: 'yes', label: '想', signals: [{ feature: 'coastal', target: 0.9, weight: 1 }] },
      { id: 'no', label: '不想', signals: [{ feature: 'coastal', target: 0.1, weight: 1 }] },
      { id: 'maybe', label: '都可以', signals: [{ feature: 'coastal', target: 0.5, weight: 0.2 }] },
      { id: 'unsure', label: '我不太确定', signals: [] },
    ],
  },
  {
    id: 'strong-mountain', type: 'choice', category: 'geography', facet: '山地偏好', prompt: '你想靠近山吗？',
    options: [
      { id: 'yes', label: '想', signals: [{ feature: 'mountain', target: 0.9, weight: 1 }] },
      { id: 'no', label: '不想', signals: [{ feature: 'mountain', target: 0.1, weight: 1 }] },
      { id: 'maybe', label: '都可以', signals: [{ feature: 'mountain', target: 0.5, weight: 0.2 }] },
      { id: 'unsure', label: '我不太确定', signals: [] },
    ],
  },
  {
    id: 'weak-middle', type: 'choice', category: 'urbanForm', facet: '中间强度', prompt: '中间选项？',
    options: [
      { id: 'a', label: '甲', signals: [{ feature: 'coastal', target: 0.5, weight: 0.01 }] },
      { id: 'b', label: '乙', signals: [{ feature: 'mountain', target: 0.5, weight: 0.01 }] },
      { id: 'c', label: '丙', signals: [{ feature: 'urbanIntensity', target: 0.5, weight: 0.01 }] },
      { id: 'unsure', label: '我不太确定', signals: [] },
    ],
  },
  {
    id: 'city-energy', type: 'choice', category: 'urbanForm', facet: '城市能量', prompt: '你想要热闹还是安静？',
    options: [
      { id: 'busy', label: '热闹', signals: [{ feature: 'urbanIntensity', target: 0.9, weight: 0.8 }] },
      { id: 'quiet', label: '安静', signals: [{ feature: 'urbanIntensity', target: 0.1, weight: 0.8 }] },
      { id: 'mix', label: '两者之间', signals: [{ feature: 'urbanIntensity', target: 0.5, weight: 0.3 }] },
      { id: 'unsure', label: '我不太确定', signals: [] },
    ],
  },
];

describe('自适应选题', () => {
  it('从第一题起就能选出题目', () => {
    const state = createInitialState(cities);
    expect(selectNextQuestion(state, cities, questions, [])).not.toBeNull();
  });

  it('跨特征选项不能被误判为零区分度', () => {
    const state = createInitialState(cities);
    const posterior = new Float64Array(cities.length);
    posterior.fill(1 / cities.length);
    const subset = { cities, posterior };
    const diverse: Question = {
      id: 'diverse-options', type: 'choice', category: 'geography', facet: '自然边界', prompt: '你想住在哪种自然边界附近？',
      options: [
        { id: 'sea', label: '海边', signals: [{ feature: 'coastal', target: 0.9, weight: 1 }] },
        { id: 'mountain', label: '山地', signals: [{ feature: 'mountain', target: 0.9, weight: 1 }] },
        { id: 'city', label: '城市中心', signals: [{ feature: 'urbanIntensity', target: 0.9, weight: 1 }] },
        { id: 'unsure', label: '我不太确定', signals: [] },
      ],
    };
    expect(questionDiscrimination(state, subset, diverse)).toBeGreaterThan(0.05);
  });

  it('不重复已问题目', () => {
    const state = createInitialState(cities);
    const next = selectNextQuestion(state, cities, questions, ['strong-coast']);
    expect(next?.id).not.toBe('strong-coast');
  });

  it('不把题库数组顺序当作策略', () => {
    const state = createInitialState(cities);
    const forward = selectNextQuestion(state, cities, questions, []);
    const reverse = selectNextQuestion(state, cities, [...questions].reverse(), []);
    expect(forward?.id).toBe(reverse?.id);
  });

  it('区分度高的题总体优先，但保留多回合随机性', () => {
    const state = createInitialState(cities);
    const picks = Array.from({ length: 20 }, (_, seed) => selectNextQuestion(state, cities, questions, [], seed)?.id);
    const strongCount = picks.filter((id) => ['strong-coast', 'strong-mountain', 'city-energy'].includes(id ?? '')).length;
    const weakCount = picks.filter((id) => id === 'weak-middle').length;
    expect(strongCount).toBeGreaterThan(weakCount);
  });

  it('带环境前置条件的进阶题未获得前序线索时不会出现', () => {
    const conditional: Question = { ...questions[0], id: 'needs-water', requires: ['water'] };
    const initial = createInitialState(cities);
    expect(selectNextQuestion(initial, cities, [conditional], [])).toBeNull();
    const waterQuestion: Question = {
      id: 'water-anchor', type: 'choice', category: 'geography', facet: '水系', prompt: '水边活动',
      options: [
        { id: 'yes', label: '喜欢水边', signals: [{ feature: 'water', target: 0.9, weight: 1 }] },
        { id: 'no', label: '不亲近水', signals: [{ feature: 'water', target: 0.1, weight: 1 }] },
        { id: 'mid', label: '都可以', signals: [{ feature: 'water', target: 0.5, weight: 0.3 }] },
        { id: 'unsure', label: '我不太确定', signals: [] },
      ],
    };
    const anchored = applyAnswer(initial, cities, waterQuestion, waterQuestion.options[0]);
    expect(selectNextQuestion(anchored, cities, [conditional], ['water-anchor'])).not.toBeNull();
  });

  it('背景锚题先出现，且只放行对应人生阶段的题', () => {
    const anchor: Question = {
      ...questions[0],
      id: 'context-anchor',
      facet: '背景锚题',
      anchor: true,
      contextOnly: true,
      options: [
        { id: 'context-a', label: '个人阶段', signals: [{ feature: 'opportunity', target: 0.6, weight: 0.1 }] },
        { id: 'context-b', label: '伴侣阶段', signals: [{ feature: 'familyFriendly', target: 0.6, weight: 0.1 }] },
        { id: 'context-c', label: '家庭照护', signals: [{ feature: 'safety', target: 0.6, weight: 0.1 }] },
        { id: 'context-d', label: '我不太确定', signals: [] },
      ],
    };
    const soloOnly: Question = { ...questions[0], id: 'solo-only', facet: '个人阶段题', requiresAnswers: ['context-a'] };
    const careOnly: Question = { ...questions[0], id: 'care-only', facet: '家庭阶段题', requiresAnswers: ['context-c'] };
    const initial = createInitialState(cities);
    expect(selectNextQuestion(initial, cities, [anchor, soloOnly, careOnly], [])?.id).toBe('context-anchor');
    const contextState = applyAnswers(initial, cities, anchor, [anchor.options[0]]);
    expect(contextState.evidenceCount).toBe(0);
    expect(Array.from(contextState.posterior)).toEqual(Array.from(initial.posterior));
    const next = selectNextQuestion(contextState, cities, [anchor, soloOnly, careOnly], ['context-anchor']);
    expect(next?.id).toBe('solo-only');
  });
  it('县级专项题不会进入全球或地级市模式', () => {
    const countyOnly: Question = { ...questions[0], id: 'county-only', scopes: ['cn-county'] };
    const globalState = createInitialState(cities);
    expect(selectNextQuestion(globalState, cities, [countyOnly], [])).toBeNull();
    const countyCities: City[] = cities.map((city) => ({ ...city, scope: 'cn-county' }));
    const countyState = createInitialState(countyCities);
    expect(selectNextQuestion(countyState, countyCities, [countyOnly], [])?.id).toBe('county-only');
  });
  it('最近几局看过的题会优先进入冷却池', () => {
    const many: Question[] = Array.from({ length: 20 }, (_, index) => ({
      ...questions[0],
      id: `fresh-${index}`,
      facet: `新鲜题目-${index}`,
    }));
    const recentIds = many.slice(0, 12).map((question) => question.id);
    const next = selectNextQuestion(createInitialState(cities), cities, many, [], 0, recentIds);
    expect(next).not.toBeNull();
    expect(recentIds).not.toContain(next?.id);
  });
  it('后面的题会随当前后验变化', () => {
    const initial = createInitialState(cities);
    const first = questions[0];
    const coastState = applyAnswer(initial, cities, first, first.options[0]);
    const next = selectNextQuestion(coastState, cities, questions, ['strong-coast']);
    expect(next).not.toBeNull();
    expect(next?.id).not.toBe('strong-coast');
  });
});
