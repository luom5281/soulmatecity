import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CityPortrait } from '../src/components/CityPortrait';
import { FEATURE_KEYS, type City, type CityFeatures } from '../src/types';

const features = Object.fromEntries(FEATURE_KEYS.map((key) => [key, 0.5])) as CityFeatures;
const city: City = {
  id: 'global-4294967295',
  name: '测试城',
  country: '测试国',
  countryCode: 'TS',
  scope: 'global',
  latitude: 20,
  longitude: 100,
  profileLevel: 'derived',
  summary: '测试',
  highlights: ['测试'],
  features,
  sources: ['https://example.com'],
};

describe('城市印象图', () => {
  it('不会生成负尺寸 SVG 元素', () => {
    const { container } = render(<CityPortrait city={city} />);
    for (const rect of container.querySelectorAll('rect')) {
      const width = rect.getAttribute('width');
      const height = rect.getAttribute('height');
      if (width !== null) expect(Number(width), 'width').toBeGreaterThanOrEqual(0);
      if (height !== null) expect(Number(height), 'height').toBeGreaterThanOrEqual(0);
    }
  });
});
