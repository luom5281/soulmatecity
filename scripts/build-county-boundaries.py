#!/usr/bin/env python3
"""把县级候选匹配到 GeoBoundaries ADM3 边界，并输出可审计的匹配记录。"""
from __future__ import annotations
import json, math
from pathlib import Path
from shapely.geometry import shape, Point
from shapely.ops import transform
from shapely.strtree import STRtree

ROOT=Path(__file__).resolve().parents[1]
CITY_FILE=ROOT/'src/data/cities.cn-county.json'
BOUNDARY_FILE=ROOT/'work/data/raw/geoBoundaries-CHN-ADM3_simplified.geojson'
OUTPUT=ROOT/'scripts/county-boundaries.json'

def approx_distance_km(point,poly):
    return point.distance(poly)*111.0

def main():
    cities=json.loads(CITY_FILE.read_text(encoding='utf-8'))
    geo=json.loads(BOUNDARY_FILE.read_text(encoding='utf-8'))
    features=geo['features']
    geoms=[shape(f['geometry']) for f in features]
    tree=STRtree(geoms)
    output={}
    counts={'contained':0,'nearest':0}
    for city in cities:
        point=Point(city['longitude'],city['latitude'])
        hits=tree.query(point,predicate='intersects')
        if len(hits):
            index=int(hits[0]); mode='contained'
        else:
            index=int(tree.nearest(point)); mode='nearest'
        geom=geoms[index]
        distance=0.0 if mode=='contained' else approx_distance_km(point,geom)
        props=features[index]['properties']
        center=geom.centroid
        area_km2=transform(lambda x,y,z=None:(x*111.32*math.cos(math.radians(center.y)),y*110.57),geom).area
        output[city['id']]={
            'shapeId':props.get('shapeID',''),
            'shapeName':props.get('shapeName',''),
            'shapeType':props.get('shapeType',''),
            'matchMode':mode,
            'distanceKm':round(distance,2),
            'bounds':[round(v,5) for v in geom.bounds],
            'areaDegrees2':round(geom.area,6),
            'areaKm2':round(area_km2,2),
        }
        counts[mode]+=1
    OUTPUT.write_text(json.dumps(output,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps({'records':len(output),'total':len(cities),'counts':counts,'maxDistanceKm':max(v['distanceKm'] for v in output.values()),'output':str(OUTPUT)},ensure_ascii=False))

if __name__=='__main__': main()
