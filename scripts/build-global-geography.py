#!/usr/bin/env python3
"""用 Natural Earth 水系与陆地边界补充全球城市和中国地级市的沿海、河流、湖泊信息。"""
from __future__ import annotations
import json
import math
from pathlib import Path
from shapely.geometry import shape, Point
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'work/data/raw'
FILES = [ROOT / 'src/data/cities.global.json', ROOT / 'src/data/cities.cn-prefecture.json']
OUTPUT = ROOT / 'scripts/global-geography.json'

def load_geometry(name):
    payload = json.loads((DATA / name).read_text(encoding='utf-8'))
    return unary_union([shape(feature['geometry']) for feature in payload.get('features', []) if feature.get('geometry')])

def score_distance(distance, max_degrees):
    if distance is None or not math.isfinite(distance):
        return 0.0
    return max(0.0, min(1.0, 1.0 - distance / max_degrees))

def main():
    land = load_geometry('ne_50m_land.geojson')
    lakes = load_geometry('ne_50m_lakes.geojson')
    rivers = load_geometry('ne_50m_rivers_lake_centerlines.geojson')
    land_boundary = land.boundary
    output = {}
    total = 0
    for path in FILES:
        cities = json.loads(path.read_text(encoding='utf-8'))
        total += len(cities)
        for city in cities:
            point = Point(float(city['longitude']), float(city['latitude']))
            coast_distance = land_boundary.distance(point)
            lake_distance = lakes.distance(point)
            river_distance = rivers.distance(point)
            coast_score = score_distance(coast_distance, 0.30)
            lake_score = score_distance(lake_distance, 0.18)
            river_score = score_distance(river_distance, 0.10)
            water_score = max(coast_score * 0.92, lake_score * 0.9, river_score)
            output[city['id']] = {
                'coastDistanceDegrees': round(coast_distance, 5),
                'lakeDistanceDegrees': round(lake_distance, 5),
                'riverDistanceDegrees': round(river_distance, 5),
                'coastScore': round(coast_score, 4),
                'lakeScore': round(lake_score, 4),
                'riverScore': round(river_score, 4),
                'waterScore': round(water_score, 4),
                'isCoastal': coast_score >= 0.22,
                'isRiverCity': river_score >= 0.45,
                'isLakeCity': lake_score >= 0.45,
            }
    OUTPUT.write_text(json.dumps(output, ensure_ascii=False, indent=2), encoding='utf-8')
    coastal = sum(item['isCoastal'] for item in output.values())
    river = sum(item['isRiverCity'] for item in output.values())
    lake = sum(item['isLakeCity'] for item in output.values())
    print(json.dumps({'records': len(output), 'total': total, 'coastal': coastal, 'river': river, 'lake': lake, 'output': str(OUTPUT)}, ensure_ascii=False))

if __name__ == '__main__':
    main()
