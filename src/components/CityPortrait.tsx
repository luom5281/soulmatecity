import { useId } from 'react';
import type { City } from '../types';

function hash(value: string): number {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) {
    result = (result * 31 + value.charCodeAt(index)) >>> 0;
  }
  return result;
}

function mixHex(a: string, b: string, amount: number): string {
  const parse = (hex: string) => [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
  const first = parse(a);
  const second = parse(b);
  const mixed = first.map((value, index) => Math.round(value + (second[index] - value) * amount));
  return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

export function CityPortrait({ city }: { city: City }) {
  const uid = useId().replaceAll(':', '');
  const seed = hash(city.id);
  const skyTop = mixHex('#AFC8C8', '#E4A06F', city.features.warmth * 0.82);
  const skyBottom = mixHex('#F0E4C5', '#F5C98B', city.features.sunshine);
  const sunX = 110 + (seed % 460);
  const sunY = 76 + ((seed >>> 4) % 70);
  const mountainHeight = 68 + city.features.mountain * 118;
  const ridgeOffset = 34 + (seed % 74);
  const waterHeight = city.features.coastal * 30 + city.features.water * 48;
  const density = Math.round(7 + city.features.urbanIntensity * 13);
  const blocks = Array.from({ length: density }, (_, index) => {
    const width = 24 + ((seed >>> (index % 8)) % 32);
    const x = 58 + index * (610 / density) + ((seed >>> (index % 5)) % 9);
    const height = 18 + ((seed >>> (index % 7)) % 50) + city.features.urbanIntensity * (22 + ((seed >>> (index % 4)) % 80));
    return { x, width, height };
  });
  const treePositions = Array.from({ length: 18 }, (_, index) => 40 + index * 38 + (seed % 13));

  return (
    <figure className="city-portrait">
      <svg viewBox="0 0 720 440" role="img" aria-label={`${city.name}的城市画像印象图`}>
        <defs>
          <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>
          <linearGradient id={`water-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3F7D78" stopOpacity=".62" />
            <stop offset="100%" stopColor="#17324D" stopOpacity=".88" />
          </linearGradient>
          <filter id={`soft-${uid}`}><feGaussianBlur stdDeviation="12" /></filter>
        </defs>

        <rect width="720" height="440" fill={`url(#sky-${uid})`} />
        <circle cx={sunX} cy={sunY} r={34 + city.features.sunshine * 26} fill="#F9E8B7" opacity=".72" filter={`url(#soft-${uid})`} />
        <circle cx={sunX} cy={sunY} r={13 + city.features.sunshine * 8} fill="#F0D692" />

        <g className="portrait-contours" fill="none">
          {Array.from({ length: 7 }, (_, index) => (
            <path key={index} d={`M-20 ${86 + index * 40}C140 ${34 + index * 34}, 260 ${148 + index * 28}, 420 ${90 + index * 36}S620 ${74 + index * 31}, 760 ${128 + index * 28}`} />
          ))}
        </g>

        <path d={`M-40 330L60 ${200 - (seed % 24)}L134 ${256 - mountainHeight * 0.18}L228 ${142 + ridgeOffset * 0.18}L328 ${280 - mountainHeight * 0.12}L424 ${178 + ridgeOffset * 0.1}L520 ${264 - mountainHeight * 0.15}L628 ${154 + ridgeOffset * 0.12}L780 320V440H-40Z`} fill="#315F59" opacity={0.18 + city.features.mountain * 0.42} />
        <path d={`M-30 344L92 ${246 + ridgeOffset * 0.1}L190 ${294 - mountainHeight * 0.1}L306 ${208 + ridgeOffset * 0.08}L426 ${310 - mountainHeight * 0.08}L556 ${236 + ridgeOffset * 0.08}L686 ${286}L760 344V440H-30Z`} fill="#17324D" opacity={0.26 + city.features.mountain * 0.34} />

        <g className="portrait-city" fill="#17324D" opacity={0.55 + city.features.urbanIntensity * 0.35}>
          {blocks.map((block, index) => (
            <rect key={index} x={block.x} y={392 - block.height - waterHeight * 0.35} width={block.width} height={block.height + waterHeight * 0.35} rx="1" />
          ))}
        </g>

        <g className="portrait-trees" fill="#216B5B" opacity={0.18 + city.features.green * 0.55}>
          {treePositions.map((x, index) => (
            <g key={x} transform={`translate(${x} ${336 + (index % 3) * 12})`}>
              <path d="M0 0L13 29H-13Z" />
              <rect x="-1.5" y="26" width="3" height="17" />
            </g>
          ))}
        </g>

        {waterHeight > 18 ? (
          <g className="portrait-water">
            <rect y={350 - waterHeight * 0.12} width="720" height={90 + waterHeight * 0.12} fill={`url(#water-${uid})`} />
            {Array.from({ length: 5 }, (_, index) => (
              <path key={index} d={`M-20 ${368 + index * 15} C130 ${350 + index * 15}, 230 ${390 + index * 15}, 390 ${368 + index * 15} S620 ${346 + index * 15}, 750 ${372 + index * 15}`} fill="none" stroke="#EEEDE5" strokeOpacity={0.18 + index * 0.035} strokeWidth="1.4" />
            ))}
          </g>
        ) : null}

        <rect x="0" y="0" width="720" height="440" fill="none" stroke="#17324D" strokeOpacity=".18" />
        <g className="portrait-label">
          <text x="28" y="34">城市印象图 · 画像生成</text>
          <text x="692" y="34" textAnchor="end">{city.name}</text>
          <text x="28" y="414">{city.latitude.toFixed(2)}° / {city.longitude.toFixed(2)}°</text>
          <text x="692" y="414" textAnchor="end">{city.country}</text>
        </g>
      </svg>
      <figcaption>根据气候、地形、水岸、绿意与城市密度生成，不是城市实景。</figcaption>
    </figure>
  );
}

