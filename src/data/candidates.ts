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
    case 'cn-county':
      return (await import('./cities.cn-county.json')).default as City[];
  }
}
