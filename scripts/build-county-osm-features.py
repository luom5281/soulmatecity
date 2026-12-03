#!/usr/bin/env python3
"""从 OpenStreetMap 中国提取包统计县级城市生活设施。

统计对象只保留类别计数和道路/水岸长度，不存储 OSM 原始要素。输出用于
把“有多少博物馆、市场、轨道站、工业用地、步行道”等可核验线索接入匹配。
"""
from __future__ import annotations
import argparse
import json
import math
import os
import pickle
import time
from collections import defaultdict
from pathlib import Path

import numpy as np
import osmium
from shapely import points as shapely_points
from shapely.geometry import Point, shape
from shapely.strtree import STRtree

ROOT=Path(__file__).resolve().parents[1]
PBF=Path(os.environ.get('OSM_PBF', r'C:\osm-data\china.osm.pbf' if Path(r'C:\osm-data\china.osm.pbf').exists() else ROOT/'work/data/raw/china.osm.pbf'))
CITY_FILE=ROOT/'src/data/cities.cn-county.json'
BOUNDARY_FILE=ROOT/'work/data/raw/geoBoundaries-CHN-ADM3_simplified.geojson'
OUTPUT=ROOT/'scripts/county-osm-features.json'
CHECKPOINT=ROOT/'work/data/osm-points-checkpoint.pkl'
RELEVANT_KEYS={
    'amenity','tourism','historic','heritage','leisure','shop','office','landuse',
    'natural','waterway','railway','aeroway','highway','harbour','man_made','place',
    'boundary','route','public_transport','craft','industrial','building'
}

def classify(tags):
    get=tags.get
    buckets=set()
    amenity=get('amenity','')
    tourism=get('tourism','')
    historic=get('historic','')
    leisure=get('leisure','')
    shop=get('shop','')
    office=get('office','')
    landuse=get('landuse','')
    natural=get('natural','')
    waterway=get('waterway','')
    railway=get('railway','')
    aeroway=get('aeroway','')
    highway=get('highway','')
    man_made=get('man_made','')
    place=get('place','')
    building=get('building','')
    name=get('name','')
    if tourism in ('museum','gallery') or amenity in ('museum','arts_centre'):
        buckets.add('museum')
    if historic or get('heritage') or tourism in ('attraction','artwork'):
        buckets.add('heritage')
    if amenity=='place_of_worship' or historic in ('temple','church','mosque','monastery','shrine'):
        buckets.add('worship')
    if amenity in ('theatre','cinema','arts_centre') or tourism=='theatre':
        buckets.add('performing')
    if amenity=='library':
        buckets.add('library')
    if amenity in ('university','college') or landuse=='education' and ('大学' in name or '学院' in name):
        buckets.add('university')
    if amenity in ('school','kindergarten'):
        buckets.add('school')
    if amenity in ('hospital','clinic','doctors'):
        buckets.add('hospital')
    if amenity in ('marketplace','townhall') or shop in ('supermarket','mall','department_store','convenience','market'):
        buckets.add('market')
    if amenity=='cafe' or shop=='coffee':
        buckets.add('cafe')
        if '茶' in name or get('cuisine')=='tea':
            buckets.add('tea')
    if amenity in ('restaurant','fast_food') or shop=='bakery':
        buckets.add('restaurant')
    if amenity in ('bar','pub','nightclub') or shop=='alcohol':
        buckets.add('nightlife')
    if tourism in ('hotel','guest_house','hostel','motel') or building=='hotel':
        buckets.add('hotel')
    if tourism in ('attraction','viewpoint','zoo','theme_park','aquarium'):
        buckets.add('attraction')
    if leisure in ('park','garden','nature_reserve','common') or place=='square':
        buckets.add('park')
    if leisure in ('sports_centre','stadium','pitch','fitness_centre','track'):
        buckets.add('sports')
    if amenity in ('community_centre','social_facility'):
        buckets.add('community')
    if office in ('government','diplomatic') or amenity=='townhall' or place in ('city','town','village'):
        buckets.add('government')
    if office in ('financial','insurance') or amenity in ('bank','bureau_de_change'):
        buckets.add('finance')
    if office in ('it','telecommunication') or landuse=='industrial' and any(x in name for x in ('科技','高新','软件','电子','信息')):
        buckets.add('tech')
    if landuse in ('industrial','port') or man_made in ('works','factory') or building in ('industrial','factory'):
        buckets.add('industrial')
    if landuse in ('retail','commercial') or building in ('commercial','retail'):
        buckets.add('retail')
    if landuse=='residential':
        buckets.add('residential')
    if landuse in ('farmland','orchard','vineyard','greenhouse') or building=='barn':
        buckets.add('farmland')
    if landuse=='quarry' or man_made in ('mineshaft','adit') or get('industrial')=='mining':
        buckets.add('mine')
    if landuse=='port' or get('harbour') or man_made in ('pier','breakwater') or amenity=='ferry_terminal':
        buckets.add('port')
    if railway in ('station','halt','tram_stop','subway_entrance'):
        buckets.add('rail')
    if aeroway in ('aerodrome','terminal','helipad'):
        buckets.add('airport')
    if highway=='bus_stop' or amenity=='bus_station':
        buckets.add('bus')
    if highway=='cycleway':
        buckets.add('cycleway')
    if highway in ('footway','pedestrian','path','steps'):
        buckets.add('footway')
    if highway in ('motorway','trunk','primary','secondary','tertiary'):
        buckets.add('majorroad')
    if natural in ('water','bay','strait') or waterway in ('river','canal','stream') or landuse=='reservoir':
        buckets.add('water')
    if natural=='coastline' or get('natural')=='coastline':
        buckets.add('coast')
    if natural in ('wood','scrub') or landuse in ('forest','meadow'):
        buckets.add('forest')
    if natural=='peak':
        buckets.add('peak')
    if natural=='beach':
        buckets.add('beach')
    if natural=='wetland':
        buckets.add('wetland')
    return buckets

LENGTH_BUCKETS={'majorroad','footway','cycleway','water'}

def haversine(a,b):
    lon1,lat1=a; lon2,lat2=b
    p1=math.radians(lat1); p2=math.radians(lat2)
    dp=p2-p1; dl=math.radians(lon2-lon1)
    h=math.sin(dp/2)**2+math.cos(p1)*math.cos(p2)*math.sin(dl/2)**2
    return 6371.0*2*math.atan2(math.sqrt(h),math.sqrt(1-h))

def representative(nodes):
    coords=[]
    for node in nodes:
        try:
            loc=node.location
            if loc.valid(): coords.append((loc.lon,loc.lat))
        except Exception:
            pass
    if not coords: return None,0.0
    step=max(1,len(coords)//24)
    sampled=coords[::step]
    lon=sum(x for x,_ in sampled)/len(sampled); lat=sum(y for _,y in sampled)/len(sampled)
    length=sum(haversine(coords[i-1],coords[i]) for i in range(1,len(coords))) if coords else 0.0
    return (lon,lat),length

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--limit-objects',type=int,default=0,help='调试用，扫描 N 个 OSM 对象后停止')
    args=parser.parse_args()
    if not PBF.exists() or PBF.stat().st_size < 1_700_000_000:
        raise SystemExit(f'OSM 数据不完整：{PBF}')
    cities=json.loads(CITY_FILE.read_text(encoding='utf-8'))
    geo=json.loads(BOUNDARY_FILE.read_text(encoding='utf-8'))
    features=geo['features']; geoms=[shape(f['geometry']) for f in features]
    tree=STRtree(geoms)
    city_by_poly={}
    for city in cities:
        point=Point(city['longitude'],city['latitude'])
        hits=tree.query(point,predicate='intersects')
        index=int(hits[0]) if len(hits) else int(tree.nearest(point))
        city_by_poly.setdefault(index,[]).append(city['id'])
    started=time.time()
    if CHECKPOINT.exists():
        with CHECKPOINT.open('rb') as source:
            saved=pickle.load(source)
        points=defaultdict(list,saved['points'])
        point_lengths=defaultdict(list,saved['point_lengths'])
        scanned=saved.get('scanned',0); tagged=saved.get('tagged',0)
        print(f'载入 OSM 提取检查点：{scanned/1_000_000:.0f}M 对象，{tagged/1_000_000:.2f}M 命中',flush=True)
    else:
        points=defaultdict(list)
        point_lengths=defaultdict(list)
        scanned=0; tagged=0
        processor=osmium.FileProcessor(str(PBF)).with_locations()
        for obj in processor:
            scanned+=1
            if scanned % 5_000_000 == 0:
                print(f'扫描 {scanned/1_000_000:.0f}M 对象，命中 {tagged/1_000_000:.2f}M，{time.time()-started:.0f}s',flush=True)
            if args.limit_objects and scanned>args.limit_objects: break
            if not (obj.is_node() or obj.is_way()): continue
            tags=obj.tags
            if len(tags)==0: continue
            if not any(tag.k in RELEVANT_KEYS for tag in tags): continue
            buckets=classify(tags)
            if not buckets: continue
            tagged+=1
            if obj.is_node():
                coord=(float(obj.location.lon),float(obj.location.lat))
                length=0.0
            else:
                coord,length=representative(obj.nodes)
            if coord is None: continue
            for bucket in buckets:
                points[bucket].append(coord)
                point_lengths[bucket].append(length if bucket in LENGTH_BUCKETS else 0.0)
        CHECKPOINT.parent.mkdir(parents=True,exist_ok=True)
        with CHECKPOINT.open('wb') as target:
            pickle.dump({'points':dict(points),'point_lengths':dict(point_lengths),'scanned':scanned,'tagged':tagged},target,protocol=pickle.HIGHEST_PROTOCOL)
        print(f'已保存 OSM 提取检查点：{CHECKPOINT}',flush=True)

    city_ids=[city['id'] for city in cities]
    index_by_id={city_id:i for i,city_id in enumerate(city_ids)}
    counts={bucket:np.zeros(len(cities),dtype=np.int32) for bucket in points}
    length_sums={bucket:np.zeros(len(cities),dtype=np.float64) for bucket in LENGTH_BUCKETS}
    for bucket,items in points.items():
        arr=np.asarray(items,dtype=np.float64)
        if len(arr)==0: continue
        shapely_points_array=shapely_points(arr[:,0],arr[:,1])
        pairs=tree.query(shapely_points_array,predicate='intersects')
        object_lengths=np.asarray(point_lengths[bucket],dtype=np.float64)
        for point_index,poly_index in zip(pairs[0],pairs[1]):
            point_index=int(point_index); poly_index=int(poly_index)
            for city_id in city_by_poly.get(poly_index,[]):
                counts[bucket][index_by_id[city_id]]+=1
                if bucket in LENGTH_BUCKETS:
                    length_sums[bucket][index_by_id[city_id]]+=object_lengths[point_index]
        print(f'空间归属 {bucket}: {len(items)} 个对象',flush=True)
    records={}
    for city_id in city_ids:
        i=index_by_id[city_id]
        records[city_id]={
            'counts':{bucket:int(arr[i]) for bucket,arr in counts.items()},
            'lengthsKm':{bucket:round(float(arr[i]),2) for bucket,arr in length_sums.items()},
        }
    OUTPUT.write_text(json.dumps(records,ensure_ascii=False,indent=2),encoding='utf-8')
    total_counts=sum(sum(r['counts'].values()) for r in records.values())
    print(json.dumps({'scannedObjects':scanned,'taggedObjects':tagged,'assignedCounts':total_counts,'records':len(records),'seconds':round(time.time()-started,1),'output':str(OUTPUT)},ensure_ascii=False))

if __name__=='__main__': main()
