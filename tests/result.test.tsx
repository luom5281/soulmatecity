import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ResultView } from '../src/components/ResultView';
import { applyAnswers, createInitialState, rankCities } from '../src/engine/matcher';
import { buildMatchReasons } from '../src/engine/explain';
import { FEATURE_KEYS, type City, type CityFeatures, type Question } from '../src/types';

const features = Object.fromEntries(FEATURE_KEYS.map((key) => [key, 0.6])) as CityFeatures;
const city: City = {
  id: 'test-city',
  name: '测试城',
  nameEn: 'Test City',
  country: '中国',
  countryCode: 'CN',
  admin: '测试省',
  scope: 'cn-county',
  latitude: 30,
  longitude: 120,
  population: 500000,
  area: 100,
  website: 'https://example.com',
  wikidataId: 'Q1',
  profileLevel: 'curated',
  summary: '测试城的城市摘要。',
  highlights: ['水岸适合散步', '旧城适合慢慢走'],
  features,
  sources: ['https://example.com'],
};

describe('结果页', () => {
  it('展示城市、资料与必应搜索入口', () => {
    const state = createInitialState([city]);
    const ranked = rankCities(state.posterior, [city], 1);
    render(
      <ResultView
        cities={[city]}
        state={state}
        questions={[]}
        ranked={ranked}
        insufficient={false}
        onRestart={vi.fn()}
      />,
    );

    expect(screen.getByTestId('result-city')).toHaveTextContent('测试城');
    expect(screen.getByText(/公开资料人口约/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /在浏览器搜索 测试城/ })).toHaveAttribute(
      'href',
      expect.stringContaining('bing.com/search'),
    );
    expect(screen.getByRole('link', { name: 'Wikidata 资料' })).toBeInTheDocument();
  });

describe('匹配理由质量', () => {
  const question: Question = {
    id: 'reason-quality', type: 'choice', category: 'climate', facet: '温度', prompt: '冷暖偏好',
    options: [
      { id: 'very-hot', label: '炎热', signals: [{ feature: 'warmth', target: 0.95, weight: 0.9 }] },
      { id: 'mild', label: '温和', signals: [{ feature: 'warmth', target: 0.55, weight: 0.9 }] },
      { id: 'cool', label: '凉爽', signals: [{ feature: 'warmth', target: 0.2, weight: 0.9 }] },
      { id: 'unsure', label: '我不太确定', signals: [] },
    ],
  };

  it('不把明显不匹配的维度硬凑成结果理由', () => {
    const coldCity: City = { ...city, features: { ...city.features, warmth: 0.1 } };
    const initial = createInitialState([coldCity]);
    const mismatch = applyAnswers(initial, [coldCity], question, [question.options[0]]);
    expect(buildMatchReasons(coldCity, mismatch, [question])).toEqual([]);
  });

  it('保留真正接近的回答作为理由', () => {
    const initial = createInitialState([city]);
    const matched = applyAnswers(initial, [city], question, [question.options[1]]);
    expect(buildMatchReasons(city, matched, [question])).toHaveLength(1);
  });
});});
