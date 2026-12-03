import { describe, expect, it } from 'vitest';
import { FEATURE_KEYS, type City } from '../src/types';
import { CANDIDATE_COUNTS } from '../src/data/candidates';
import globalCitiesJson from '../src/data/cities.global.json';
import provinceCitiesJson from '../src/data/cities.cn-province.json';
import prefectureCitiesJson from '../src/data/cities.cn-prefecture.json';
import countyUnitsJson from '../src/data/cities.cn-county.json';

const TEST_TIMEOUT = 15000;

const globalCities = globalCitiesJson as City[];
const provinceCities = provinceCitiesJson as City[];
const prefectureCities = prefectureCitiesJson as City[];
const countyUnits = countyUnitsJson as City[];
const allCities = [...globalCities, ...provinceCities, ...prefectureCities, ...countyUnits];

const featureKeys = [...FEATURE_KEYS].sort();

describe('城市数据源', () => {
  it('全球候选恰好 500 个城市', () => {
    expect(globalCities).toHaveLength(500);
    expect(globalCities.every((city) => city.scope === 'global')).toBe(true);
  });

  it('界面候选数与生成数据一致', () => {
    expect(CANDIDATE_COUNTS.global).toBe(globalCities.length);
    expect(CANDIDATE_COUNTS['cn-province']).toBe(provinceCities.length);
    expect(CANDIDATE_COUNTS['cn-prefecture']).toBe(prefectureCities.length);
    expect(CANDIDATE_COUNTS['cn-county']).toBe(countyUnits.length);
  });

  it('四组候选的城市 ID 全局唯一', () => {
    const ids = allCities.map((city) => city.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('所有城市包含完整且值域为 0..1 的 24 维画像', () => {
    for (const city of allCities) {
      expect(Object.keys(city.features).sort(), city.id).toEqual(featureKeys);
      for (const key of FEATURE_KEYS) {
        const value = city.features[key];
        expect(Number.isFinite(value), `${city.id}.${key}`).toBe(true);
        expect(value, `${city.id}.${key}`).toBeGreaterThanOrEqual(0);
        expect(value, `${city.id}.${key}`).toBeLessThanOrEqual(1);
      }
    }
  }, TEST_TIMEOUT);

  it('中国候选数量满足省级 34、地级市至少 300、县级单位至少 2800', () => {
    expect(provinceCities).toHaveLength(34);
    expect(prefectureCities.length).toBeGreaterThanOrEqual(300);
    expect(countyUnits.length).toBeGreaterThanOrEqual(2800);
    expect(provinceCities.every((city) => city.scope === 'cn-province')).toBe(true);
    expect(prefectureCities.every((city) => city.scope === 'cn-prefecture')).toBe(true);
    expect(countyUnits.every((city) => city.scope === 'cn-county')).toBe(true);
  });

  it('每座城市都有可追溯的摘要、亮点与来源', () => {
    for (const city of allCities) {
      expect(city.summary.trim().length, `${city.id}.summary`).toBeGreaterThan(0);
      expect(city.highlights.length, `${city.id}.highlights`).toBeGreaterThan(0);
      expect(city.highlights.every((item) => item.trim().length > 0), `${city.id}.highlights`).toBe(true);
      expect(city.sources.length, `${city.id}.sources`).toBeGreaterThan(0);
      expect(city.sources.every((source) => /^https?:\/\//.test(source)), `${city.id}.sources`).toBe(true);
      expect(Number.isFinite(city.latitude), `${city.id}.latitude`).toBe(true);
      expect(Number.isFinite(city.longitude), `${city.id}.longitude`).toBe(true);
    }
  });

  it('县级单位覆盖区、县、旗与县级市', () => {
    expect(countyUnits.some((city) => /区$/.test(city.name))).toBe(true);
    expect(countyUnits.some((city) => /县$/.test(city.name))).toBe(true);
    expect(countyUnits.some((city) => /旗$/.test(city.name))).toBe(true);
    expect(countyUnits.some((city) => /市$/.test(city.name))).toBe(true);
  });

  it('每个候选都有明确的 scope 与 profileLevel，且至少 100 个为精选画像', () => {
    for (const city of allCities) {
      expect(['global', 'cn-province', 'cn-prefecture', 'cn-county']).toContain(city.scope);
      expect(['curated', 'derived']).toContain(city.profileLevel);
    }
    expect(allCities.filter((city) => city.profileLevel === 'curated').length).toBeGreaterThanOrEqual(100);
    expect(allCities.some((city) => city.profileLevel === 'derived')).toBe(true);
  });

it('全球城市有 Wikidata 图片与结构化资料', () => {
  expect(globalCities.filter((city) => city.imageUrl).length).toBeGreaterThanOrEqual(400);
  expect(globalCities.filter((city) => city.wikidataId).length).toBeGreaterThanOrEqual(450);
});

it('县级单位有 Wikidata 结构化资料与可核验外链', () => {
  expect(countyUnits.filter((city) => city.wikidataId).length).toBeGreaterThanOrEqual(2850);
  expect(countyUnits.filter((city) => city.population).length).toBeGreaterThanOrEqual(2800);
  expect(countyUnits.filter((city) => city.area).length).toBeGreaterThanOrEqual(2800);
  expect(countyUnits.filter((city) => city.imageUrl).length).toBeGreaterThanOrEqual(2300);
  for (const city of countyUnits.filter((item) => item.imageUrl)) {
    expect(city.imageUrl, city.id).toMatch(/^https:\/\//);
  }
});

  it('县级图片不跨城市重复使用', () => {
    const images = countyUnits.flatMap((city) => city.imageUrl ? [city.imageUrl] : []);
    expect(new Set(images).size).toBe(images.length);
  });

  it('省级候选保存实际行政名称而非占位词', () => {
    expect(provinceCities.every((city) => city.admin === city.name)).toBe(true);
  });

  it('派生画像不是单一模板，特征组合具有足够差异', () => {
    const signatures = new Set(allCities.map((city) => FEATURE_KEYS.map((key) => city.features[key]).join(',')));
    expect(signatures.size).toBeGreaterThan(100);
  });
});

it('县级单位人口不会被错误地匹配为超大都市人口', () => {
  const maximumPopulation = Math.max(...countyUnits.map((city) => city.population ?? 0));
  expect(maximumPopulation).toBeLessThan(10_000_000);
});

it('内陆省级与内陆县级单位不会因名称含“海”误标为海岸城市', () => {
  const qinghai = provinceCities.find((city) => city.name === '青海省');
  const xinji = countyUnits.find((city) => city.name === '辛集市');
  expect(qinghai?.features.coastal).toBeLessThan(0.35);
  expect(xinji?.features.coastal).toBeLessThan(0.5);
});

it('县级单位坐标会结合父级位置消除同名歧义', () => {
  const chengjiang = countyUnits.find((city) => city.name === '澄江市');
  expect(chengjiang).toBeDefined();
  expect(chengjiang?.latitude).toBeLessThan(30);
  expect(chengjiang?.longitude).toBeLessThan(105);
});

