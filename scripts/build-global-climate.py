#!/usr/bin/env python3
"""从 WorldClim 2.1 栅格提取全球城市与中国地级市气候基线。"""
from __future__ import annotations
import json
import math
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'work/data/raw/worldclim'
FILES = [
    ROOT / 'src/data/cities.global.json',
    ROOT / 'src/data/cities.cn-prefecture.json',
]
OUTPUT = ROOT / 'scripts/global-climate.json'

def read(name: str):
    return np.asarray(Image.open(DATA / name), dtype=np.float32)

def sample(array, lat: float, lon: float):
    height, width = array.shape
    x = int(np.floor((lon + 180.0) / 360.0 * width))
    y = int(np.floor((90.0 - lat) / 180.0 * height))
    x = max(0, min(width - 1, x))
    y = max(0, min(height - 1, y))
    value = float(array[y, x])
    return value if math.isfinite(value) and value > -1000 else None

def main():
    bands = {
        'bio1': read('wc2.1_10m_bio_1.tif'),
        'bio4': read('wc2.1_10m_bio_4.tif'),
        'bio5': read('wc2.1_10m_bio_5.tif'),
        'bio6': read('wc2.1_10m_bio_6.tif'),
        'bio12': read('wc2.1_10m_bio_12.tif'),
        'bio13': read('wc2.1_10m_bio_13.tif'),
        'bio14': read('wc2.1_10m_bio_14.tif'),
        'bio15': read('wc2.1_10m_bio_15.tif'),
        'elev': read('wc2.1_10m_elev.tif'),
    }
    for month in range(1, 13):
        bands[f'srad{month}'] = read(f'wc2.1_10m_srad_{month:02d}.tif')
        bands[f'vapr{month}'] = read(f'wc2.1_10m_vapr_{month:02d}.tif')
        bands[f'wind{month}'] = read(f'wc2.1_10m_wind_{month:02d}.tif')
    output = {}
    total = 0
    for path in FILES:
        cities = json.loads(path.read_text(encoding='utf-8'))
        total += len(cities)
        for city in cities:
            values = {key: sample(array, city['latitude'], city['longitude']) for key, array in bands.items()}
            if values['bio1'] is None:
                continue
            srad = [values[f'srad{m}'] for m in range(1, 13) if values[f'srad{m}'] is not None]
            vapr = [values[f'vapr{m}'] for m in range(1, 13) if values[f'vapr{m}'] is not None]
            wind = [values[f'wind{m}'] for m in range(1, 13) if values[f'wind{m}'] is not None]
            output[city['id']] = {
                'meanTemp': values['bio1'],
                'tempSeasonality': values['bio4'] / 100.0,
                'maxMonthTemp': values['bio5'],
                'minMonthTemp': values['bio6'],
                'annualPrecip': values['bio12'],
                'wettestMonthPrecip': values['bio13'],
                'driestMonthPrecip': values['bio14'],
                'precipSeasonality': values['bio15'],
                'solarRadiation': sum(srad) / len(srad) if srad else None,
                'solarSummer': sum(srad[5:8]) / 3 if len(srad) == 12 else None,
                'solarWinter': sum(srad[:2] + srad[-1:]) / 3 if len(srad) == 12 else None,
                'vaporPressure': sum(vapr) / len(vapr) if vapr else None,
                'windSpeed': sum(wind) / len(wind) if wind else None,
                'elevation': values['elev'],
                'period': '1970-2000',
                'source': 'WorldClim 2.1 10m',
            }
    OUTPUT.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps({'records': len(output), 'total': total, 'missing': total - len(output), 'output': str(OUTPUT)}, ensure_ascii=False))

if __name__ == '__main__':
    main()
