import { describe, expect, it } from 'vitest';
import globalRaw from '../src/data/cities.global.json';
import prefectureRaw from '../src/data/cities.cn-prefecture.json';
import { buildFeatureStats } from '../src/engine/matcher';
import type { City } from '../src/types';

const globalCities = globalRaw as City[];
const prefectures = prefectureRaw as City[];
const stats = buildFeatureStats(globalCities);

function byEnglishName(name: string): City {
  const city = globalCities.find((item) => item.nameEn === name);
  if (!city) throw new Error(`缺少测试城市：${name}`);
  return city;
}

describe('全球城市名称质量', () => {
  it('全球候选都有可用中文名，没有一字截断或纯英文名', () => {
    for (const city of globalCities) {
      expect(city.name, city.id).toMatch(/[\u4e00-\u9fff]/u);
      expect(city.name.length, city.id).toBeGreaterThan(1);
    }
    expect(byEnglishName('Chengdu').name).toBe('成都');
    expect(byEnglishName('Kyoto').name).toBe('京都');
    expect(byEnglishName('George Town').name).toBe('乔治市');
    expect(byEnglishName('Vatican City').name).toBe('梵蒂冈城');
  });
});
describe('全球与地级市画像增强', () => {
  it('全球城市和地级市气候覆盖率达到可用水平', () => {
    expect(globalCities.filter((city) => city.climate?.meanTemp != null).length).toBeGreaterThanOrEqual(499);
    expect(prefectures.filter((city) => city.climate?.meanTemp != null)).toHaveLength(337);
  });

  it('气候维度不再是近乎同一数值的纬度估算', () => {
    expect(stats.warmth.std).toBeGreaterThan(0.15);
    expect(stats.seasonality.std).toBeGreaterThan(0.15);
    expect(stats.sunshine.std).toBeGreaterThan(0.15);
    expect(stats.humidity.std).toBeGreaterThan(0.12);
    expect(stats.communityLife.std).toBeGreaterThan(0.12);
    expect(stats.strongIdentity.std).toBeGreaterThan(0.12);
  });

  it('海滨、河流与干旱特征能落到具体城市', () => {
    const tokyo = byEnglishName('Tokyo');
    const newYork = byEnglishName('New York City');
    const paris = byEnglishName('Paris');
    const cairo = byEnglishName('Cairo');
    expect(tokyo.geography?.isCoastal, '东京沿海').toBe(true);
    expect(newYork.features.coastal, '纽约沿海').toBeGreaterThan(0.55);
    expect(paris.features.water, '巴黎临河').toBeGreaterThan(0.55);
    expect(cairo.features.water, '开罗临尼罗河').toBeGreaterThan(0.65);
    expect(cairo.features.desert, '开罗干旱背景').toBeGreaterThan(0.1);
  });

  it('所有候选仍保留完整的 69 维画像', () => {
    for (const city of [...globalCities, ...prefectures]) {
      const values = Object.values(city.features);
      expect(values, city.id).toHaveLength(69);
      expect(values.every((value) => Number.isFinite(value) && value >= 0 && value <= 1), city.id).toBe(true);
    }
  });
});
