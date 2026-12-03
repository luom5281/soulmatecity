
import { describe, expect, it } from 'vitest';
import { FEATURE_KEYS, type City } from '../src/types';
import globalCitiesJson from '../src/data/cities.global.json';
import provinceCitiesJson from '../src/data/cities.cn-province.json';
import prefectureCitiesJson from '../src/data/cities.cn-prefecture.json';
import countyCitiesJson from '../src/data/cities.cn-county.json';
import globalWikiJson from '../scripts/wiki-extracts-global.json';
import chinaWikiJson from '../scripts/wiki-extracts-china.json';

interface WikiEntry {
  cityId: string;
  title: string;
  extract: string | null;
  url: string;
  language: string;
  description: string;
  status: string;
  error: string;
}

interface WikiCache {
  entries: Record<string, WikiEntry>;
  stats: {
    cities: number;
    withExtract: number;
    withDescription: number;
    withUsableContent: number;
    contentCoverage: number;
  };
  missing: Array<{ cityId: string; reason: string }>;
}

const globalCities = globalCitiesJson as City[];
const provinceCities = provinceCitiesJson as City[];
const prefectureCities = prefectureCitiesJson as City[];
const countyCities = countyCitiesJson as City[];
const allCities = [...globalCities, ...provinceCities, ...prefectureCities, ...countyCities];
const globalWiki = globalWikiJson as WikiCache;
const chinaWiki = chinaWikiJson as WikiCache;
const newFeatureKeys = FEATURE_KEYS.slice(24);
const tagGroups = ['地理空间', '历史', '文化', '经济', '社会', '治理', '符号网络'];

function featureSignature(city: City) {
  return FEATURE_KEYS.map((key) => city.features[key]).join(',');
}

describe('城市基因 v2 数据', () => {
  it('每个候选都有完整的 69 维画像且取值在 0..1', () => {
    const expectedKeys = [...FEATURE_KEYS].sort().join(',');
    const issues: string[] = [];
    for (const city of allCities) {
      if (Object.keys(city.features).sort().join(',') !== expectedKeys) issues.push(`${city.id}: 维度不完整`);
      for (const key of FEATURE_KEYS) {
        const value = city.features[key];
        if (!Number.isFinite(value) || value < 0 || value > 1) issues.push(`${city.id}.${key}: ${value}`);
      }
    }
    expect(issues.slice(0, 20)).toEqual([]);
  });

  it('45 个新增维度在候选池中不是单一值', () => {
    for (const key of newFeatureKeys) {
      const uniqueValues = new Set(allCities.map((city) => city.features[key]));
      expect(uniqueValues.size, key).toBeGreaterThan(10);
    }
  });

  it('摘要、叙事与身份标签覆盖率完整', () => {
    const withSummary = allCities.filter((city) => city.summary.trim().length > 0).length;
    const withNarrative = allCities.filter((city) => (city.narrative ?? '').trim().length > 0).length;
    const withSevenTags = allCities.filter((city) => city.identityTags?.length === 7).length;
    expect(withSummary).toBe(allCities.length);
    expect(withNarrative).toBe(allCities.length);
    expect(withSevenTags).toBe(allCities.length);
    expect(globalWiki.stats.withUsableContent / globalWiki.stats.cities).toBeGreaterThanOrEqual(0.8);
    expect((globalWiki.stats.withUsableContent + chinaWiki.stats.withUsableContent) / allCities.length).toBeGreaterThanOrEqual(0.1);
    console.info(`城市摘要覆盖 ${withSummary}/${allCities.length}；维基摘要或描述覆盖 ${globalWiki.stats.withUsableContent + chinaWiki.stats.withUsableContent}/${allCities.length}`);
  });

  it('七组 identityTags 顺序与标签格式稳定', () => {
    for (const city of allCities) {
      expect(city.identityTags, city.id).toHaveLength(7);
      tagGroups.forEach((group, index) => {
        expect(city.identityTags?.[index], city.id).toMatch(new RegExp(`^${group}：`));
      });
    }
  });

  it('维基缓存保留标题、页面 URL、语言，并为缺失项写明原因', () => {
    for (const cache of [globalWiki, chinaWiki]) {
      expect(Object.keys(cache.entries)).toHaveLength(cache.stats.cities);
      for (const entry of Object.values(cache.entries)) {
        expect(entry.title, entry.cityId).not.toBe('');
        expect(entry.url, entry.cityId).toMatch(/^https:\/\/.+\/wiki\//);
        expect(['zh', 'en'], entry.cityId).toContain(entry.language);
        if (entry.status !== 'ok') expect(entry.error, entry.cityId).not.toBe('');
      }
      expect(cache.missing.length).toBe(cache.stats.cities - cache.stats.withExtract);
    }
  });

  it('特征签名具有足够多样性，县级近邻重复率可报告且不过高', () => {
    const signatures = allCities.map(featureSignature);
    const countySignatures = countyCities.map(featureSignature);
    const duplicateRate = 1 - new Set(countySignatures).size / countySignatures.length;
    console.info(`县级特征签名重复率 ${(duplicateRate * 100).toFixed(2)}%`);
    expect(new Set(signatures).size).toBeGreaterThan(1000);
    expect(duplicateRate).toBeLessThan(0.02);
  });


});



