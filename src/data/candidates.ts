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
      const base = `${import.meta.env.BASE_URL}data/cities.cn-county.runtime.json`;
      const supportsGzip = typeof DecompressionStream !== 'undefined';
      const response = await fetch(supportsGzip ? `${base}.gz` : base);
      if (!response.ok) throw new Error(`县级画像加载失败：HTTP ${response.status}`);
      if (!supportsGzip) return await response.json() as City[];
      if (response.headers.get('content-encoding')?.includes('gzip')) return await response.json() as City[];
      if (!response.body) throw new Error('县级画像解压失败：响应流缺失');
      const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
      return await new Response(stream).json() as City[];
    }
  }
}
