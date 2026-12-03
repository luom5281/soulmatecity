import { useState } from 'react';
import type { City } from '../types';
import { CityPortrait } from './CityPortrait';

export function CityVisual({ city }: { city: City }) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const source = city.imageUrl
    ? `${city.imageUrl}${city.imageUrl.includes('?') ? '&' : '?'}width=1400`
    : '';

  if (!city.imageUrl || failed) return <CityPortrait city={city} />;

  return (
    <div className="city-visual">
      {!loaded ? <CityPortrait city={city} /> : null}
      <figure className="city-photo" style={{ display: loaded ? 'block' : 'none' }}>
        <img
          src={source}
          alt={`${city.name}城市照片`}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
        <figcaption>
          城市照片来自 Wikimedia Commons
          {city.imageSourceUrl ? <a href={city.imageSourceUrl} target="_blank" rel="noreferrer">查看原图与许可</a> : null}
        </figcaption>
      </figure>
    </div>
  );
}
