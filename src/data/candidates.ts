import type { City, CityScope } from '../types';

export const CANDIDATE_COUNTS: Record<CityScope, number> = {
  global: 500,
  'cn-province': 34,
  'cn-prefecture': 337,
  'cn-county': 2974,
};

export async function loadCandidates(scope: CityScope): Promise<City[]> {
  switch (scope) {
    case 'global':
      return (await import('./cities.global.json')).default as City[];
    case 'cn-province':
      return (await import('./cities.cn-province.json')).default as City[];
    case 'cn-prefecture':
      return (await import('./cities.cn-prefecture.json')).default as City[];
    case 'cn-county': {
      const response = await fetch(`${import.meta.env.BASE_URL}data/cities.cn-county.runtime.json`);
      if (!response.ok) throw new Error(`县级画像加载失败：HTTP ${response.status}`);
      return await response.json() as City[];
    }
  }
}
