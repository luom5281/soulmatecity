import type { City, CityScope } from '../types';

export const CANDIDATE_COUNTS: Record<CityScope, number> = {
  global: 500,
  'cn-province': 34,
  'cn-prefecture': 337,
  'cn-county': 2974,
};

async function fetchCountyCandidates(): Promise<City[]> {
  const base = `${import.meta.env.BASE_URL}data/cities.cn-county.runtime.json`;
  const supportsGzip = typeof DecompressionStream !== 'undefined';
  if (supportsGzip) {
    try {
      const signal = typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(30_000)
        : undefined;
      const response = await fetch(`${base}.gz`, { signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      // GitHub Pages/Vite 可能已经替浏览器解压，此时直接读取 JSON。
      if (response.headers.get('content-encoding')?.includes('gzip')) return await response.json() as City[];
      if (!response.body) throw new Error('响应流缺失');
      const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
      return await new Response(stream).json() as City[];
    } catch {
      // 压缩资源超时或解压失败时回退未压缩 JSON。
    }
  }
  const fallback = await fetch(base);
  if (!fallback.ok) throw new Error(`县级画像加载失败：HTTP ${fallback.status}`);
  return await fallback.json() as City[];
}

export async function loadCandidates(scope: CityScope): Promise<City[]> {
  switch (scope) {
    case 'global':
      return (await import('./cities.global.json')).default as City[];
    case 'cn-province':
      return (await import('./cities.cn-province.json')).default as City[];
    case 'cn-prefecture':
      return (await import('./cities.cn-prefecture.json')).default as City[];
    case 'cn-county':
      return fetchCountyCandidates();
  }
}
