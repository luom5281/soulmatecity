import { describe, expect, it } from 'vitest';
import counties from '../src/data/cities.cn-county.json';
import type { City } from '../src/types';

const cities = counties as City[];

describe('县级单位逐县资料层', () => {
  it('每个县级单位都有边界、气候或明确的缺失记录、以及 OSM 统计', () => {
    expect(cities).toHaveLength(2974);
    expect(cities.filter((city) => city.dataQuality?.boundary)).toHaveLength(2974);
    expect(cities.filter((city) => city.dataQuality?.climate).length).toBeGreaterThanOrEqual(2973);
    expect(cities.filter((city) => city.osmEvidence?.objectCount).length).toBeGreaterThanOrEqual(2970);
  });

  it('官方县情经过质量过滤，不用新闻或部门职责文本凑数', () => {
    const official = cities.filter((city) => city.dataQuality?.officialProfile);
    expect(official.length).toBeGreaterThanOrEqual(800);
    expect(cities.filter((city) => city.summary.includes('县委常委会召开会议')).length).toBe(0);
    expect(cities.filter((city) => city.summary.includes('履行全民所有土地')).length).toBe(0);
    expect(cities.filter((city) => /您当前所在的位置|文旅资讯|景区介绍|主办单位|网站地图/.test(city.summary)).length).toBe(0);
  });

  it('同地级市内部的县际相对特色已计算', () => {
    expect(cities.every((city) => city.localProfile && Number.isFinite(city.localProfile.uniqueness))).toBe(true);
    expect(cities.filter((city) => (city.localProfile?.uniqueness ?? 0) > 0.05).length).toBeGreaterThan(500);
  });

  it('气候和 OSM 数据进入画像，且资料质量不是全城同分', () => {
    expect(new Set(cities.map((city) => city.dataQuality?.score)).size).toBeGreaterThan(5);
    expect(new Set(cities.map((city) => city.features.museumScene)).size).toBeGreaterThan(50);
    expect(new Set(cities.map((city) => city.features.marketCulture)).size).toBeGreaterThan(50);
    expect(new Set(cities.map((city) => city.features.walkability)).size).toBeGreaterThan(50);
  });
});
