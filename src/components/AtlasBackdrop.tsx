import { useId, useMemo } from 'react';
import type { City } from '../types';

interface AtlasBackdropProps {
  cities: City[];
  posterior?: Float64Array;
  resultCityId?: string;
  compact?: boolean;
  caption?: string;
}

interface Point {
  city: City;
  x: number;
  y: number;
  weight: number;
  drift: number;
}

function hashString(value: string): number {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

function projectCities(cities: City[], posterior?: Float64Array): Point[] {
  const isChina = cities.length > 0 && cities.every((city) => city.scope.startsWith('cn-'));
  const longitudes = cities.map((city) => city.longitude);
  const latitudes = cities.map((city) => city.latitude);
  const minLon = isChina ? 72 : -180;
  const maxLon = isChina ? 136 : 180;
  const minLat = isChina ? 16 : -58;
  const maxLat = isChina ? 55 : 82;
  const fallbackLon = longitudes.length ? (Math.min(...longitudes) + Math.max(...longitudes)) / 2 : 0;
  const fallbackLat = latitudes.length ? (Math.min(...latitudes) + Math.max(...latitudes)) / 2 : 0;
  const maxPosterior = posterior?.length ? Math.max(...posterior) : 1;

  return cities.map((city, index) => {
    const lon = Number.isFinite(city.longitude) ? city.longitude : fallbackLon;
    const lat = Number.isFinite(city.latitude) ? city.latitude : fallbackLat;
    const x = 84 + ((lon - minLon) / (maxLon - minLon)) * 632;
    const y = 74 + ((maxLat - lat) / (maxLat - minLat)) * 452;
    const rawWeight = posterior?.[index] ?? 0.5;
    const weight = posterior?.length ? Math.min(1, Math.pow(rawWeight / maxPosterior, 0.34)) : 0.45;
    return {
      city,
      x: Math.max(44, Math.min(756, x)),
      y: Math.max(40, Math.min(548, y)),
      weight,
      drift: (hashString(city.id) % 9) / 10,
    };
  });
}

export function AtlasBackdrop({
  cities,
  posterior,
  resultCityId,
  compact = false,
  caption,
}: AtlasBackdropProps) {
  const uid = useId().replaceAll(':', '');
  const points = useMemo(() => projectCities(cities, posterior), [cities, posterior]);
  const ranked = useMemo(() => [...points].sort((a, b) => b.weight - a.weight), [points]);
  const resultPoint = points.find((point) => point.city.id === resultCityId);
  const visiblePoints = points;

  return (
    <figure className={`atlas ${compact ? 'atlas--compact' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 800 600" className="atlas__canvas">
        <defs>
          <radialGradient id={`atlas-halo-${uid}`}>
            <stop offset="0%" stopColor="#E2573B" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#E2573B" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#E2573B" stopOpacity="0" />
          </radialGradient>
          <filter id={`atlas-glow-${uid}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id={`atlas-clip-${uid}`}>
            <rect x="20" y="16" width="760" height="568" rx="4" />
          </clipPath>
        </defs>

        <g className="atlas__frame">
          <rect x="20" y="16" width="760" height="568" rx="4" />
          <path d="M20 92H780M20 508H780M112 16V584M688 16V584" />
          <path d="M400 16V584M20 300H780" className="atlas__axis" />
        </g>

        <g className="atlas__rings" transform="translate(400 300)">
          <ellipse rx="260" ry="218" />
          <ellipse rx="188" ry="158" />
          <ellipse rx="88" ry="74" />
          <path d="M-332 0H332M0-250V250M-244-140L244 140M-244 140L244-140" />
        </g>

        <g className="atlas__routes" clipPath={`url(#atlas-clip-${uid})`}>
          <path d="M80 455C220 260 380 370 520 180S700 205 748 96" />
          <path d="M64 154C180 244 260 90 420 166S600 390 744 344" />
          <path d="M150 540C210 430 328 476 396 320S532 120 690 78" />
        </g>

        <g className="atlas__points">
          {visiblePoints.map((point, index) => {
            const isResult = point.city.id === resultCityId;
            const radius = isResult ? 5.8 : 1.1 + point.weight * 2.35;
            return (
              <circle
                key={point.city.id}
                cx={point.x}
                cy={point.y}
                r={radius}
                opacity={0.22 + point.weight * 0.68}
                className={isResult ? 'atlas__point atlas__point--result' : 'atlas__point'}
                style={{ animationDelay: `${Math.min(index * 7, 900)}ms` }}
              />
            );
          })}
        </g>

        {resultPoint ? (
          <g className="atlas__result" transform={`translate(${resultPoint.x} ${resultPoint.y})`}>
            <circle r="52" fill={`url(#atlas-halo-${uid})`} />
            <circle r="15" className="atlas__result-ring" />
            <circle r="5" filter={`url(#atlas-glow-${uid})`} />
            <path d="M18-18L54-54M18 18L54 54M-18-18L-54-54M-18 18L-54 54" />
          </g>
        ) : null}

        <g className="atlas__coordinates">
          <text x="40" y="42">90°N</text>
          <text x="40" y="566">58°S</text>
          <text x="706" y="566">经度 / 城市样本</text>
        </g>
      </svg>
      <figcaption className="atlas__caption">
        {caption ? <span>{caption}</span> : null}
        <span className="atlas__caption-line" />
        <span>城市星图</span>
      </figcaption>
    </figure>
  );
}

