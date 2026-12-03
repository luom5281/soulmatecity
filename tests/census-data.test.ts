import { describe, expect, it } from 'vitest';
import countyRaw from '../src/data/cities.cn-county.json';
import prefectureRaw from '../src/data/cities.cn-prefecture.json';
import type { City } from '../src/types';

const counties = countyRaw as City[];
const prefectures = prefectureRaw as City[];

describe('人口普查数据接入', () => {
  it('绝大多数县级单位与全部地级市有普查记录', () => {
    expect(counties.filter((city) => city.census?.population2020).length).toBeGreaterThanOrEqual(2500);
    expect(prefectures.filter((city) => city.census?.population2020).length).toBe(337);
  });

  it('普查字段用于区分人口增长、家庭与年龄结构', () => {
    for (const feature of ['opportunity', 'modernDistrict', 'familyFriendly', 'communityLife', 'slowPace', 'quietness'] as const) {
      const values = counties.map((city) => city.features[feature]);
      expect(Math.max(...values) - Math.min(...values), feature).toBeGreaterThan(0.08);
    }
  });

  it('有普查记录的城市在身份标签与叙事中包含人口维度', () => {
    const sample = counties.filter((city) => city.census?.population2020).slice(0, 100);
    expect(sample.every((city) => city.identityTags?.some((tag) => tag.startsWith('社会：') && tag.includes('人口较 2010 年')))).toBe(true);
    expect(sample.every((city) => city.narrative?.includes('人口普查显示'))).toBe(true);
  });
});
