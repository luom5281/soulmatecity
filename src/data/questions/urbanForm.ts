import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const urbanFormQuestions: Question[] = [
  createQuestion('urbanForm', 'home-density', 'urban-form-home-density', '你更愿意住在哪种密度的住宅区？', [
    {
      label: '高层密集住宅',
      description: '楼栋集中、住户多，下楼就有商铺，城市生活随时可用。',
      signals: [signal('compactUrban', 0.9, 0.85), signal('urbanIntensity', 0.85, 0.8)],
    },
    {
      label: '六到十层的中层街区',
      description: '楼高适中，街道仍有阳光，步行范围内也能找到日常服务。',
      signals: [signal('compactUrban', 0.68, 0.75), signal('walkability', 0.7, 0.65)],
    },
    {
      label: '低层住宅、间距较大',
      description: '住处更分散，楼间距和绿地更大，但去商店和车站要走更远。',
      signals: [signal('compactUrban', 0.22, 0.8), signal('quietness', 0.72, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'density-daily', 'urban-form-density-daily', '住宅面积和楼下便利程度之间，你更愿意怎样取舍？', [
    {
      label: '房子小一点、楼下什么都有',
      description: '愿意压缩居住面积，换取菜店、餐馆、诊所和车站在步行范围内。',
      signals: [signal('compactUrban', 0.9, 0.85), signal('walkability', 0.85, 0.85)],
    },
    {
      label: '房子适中、骑车去买东西',
      description: '不要求所有服务都在楼下，但日常采购和通勤骑车十分钟左右能完成。',
      signals: [signal('compactUrban', 0.55, 0.65), signal('cyclingCulture', 0.72, 0.7)],
    },
    {
      label: '房子更大、接受开车出门',
      description: '更看重室内空间和安静，愿意为购物、上班承担较长车程。',
      signals: [signal('compactUrban', 0.18, 0.75), signal('cyclingCulture', 0.15, 0.62)],
    },
  ]),
  createQuestion('urbanForm', 'block-size', 'urban-form-block-size', '你希望日常街区的大小接近哪一种？', [
    {
      label: '一百米左右一个路口',
      description: '路口密集，可以不断选择转弯路线，临街店铺也容易连续出现。',
      signals: [signal('gridStreet', 0.9, 0.85), signal('walkability', 0.85, 0.85)],
    },
    {
      label: '两三百米一个大街坊',
      description: '街区较完整，内部有院落和公共空间，但过马路次数更少。',
      signals: [signal('gridStreet', 0.45, 0.6), signal('publicSpace', 0.65, 0.65)],
    },
    {
      label: '不规则的小巷和窄街',
      description: '街区边界不完全是直角，步行路线会转弯、分叉或穿过小通道。',
      signals: [signal('organicStreet', 0.82, 0.8), signal('walkability', 0.65, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'road-pattern', 'urban-form-road-pattern', '你更喜欢怎样的道路方向感？', [
    {
      label: '横平竖直的棋盘路网',
      description: '容易判断方向，转弯规则清楚，公交和骑车路线也较直观。',
      signals: [signal('gridStreet', 0.95, 0.9), signal('organicStreet', 0.15, 0.65)],
    },
    {
      label: '从中心向外放射',
      description: '主要道路汇聚到中心，跨片区路线明确，但小路方向不完全一致。',
      signals: [signal('organicStreet', 0.55, 0.6), signal('gridStreet', 0.2, 0.65)],
    },
    {
      label: '顺应地形的弯曲路网',
      description: '道路随水岸、坡地或旧边界转弯，街区形状不统一但更有变化。',
      signals: [signal('organicStreet', 0.9, 0.85), signal('hillTown', 0.55, 0.55)],
    },
  ]),
  createQuestion('urbanForm', 'grid-shortcuts', 'urban-form-grid-shortcuts', '在密集路口里走路，你最看重什么？', [
    {
      label: '随时能换路线',
      description: '走累了或遇到施工时，可以很快拐进另一条街继续向前。',
      signals: [signal('gridStreet', 0.88, 0.8), signal('walkability', 0.82, 0.8)],
    },
    {
      label: '对角线更省距离',
      description: '希望主要目的地之间有斜穿步道或骑行捷径，不必总绕直角。',
      signals: [signal('gridStreet', 0.45, 0.55), signal('cyclingCulture', 0.7, 0.7)],
    },
    {
      label: '少路口、更安静',
      description: '更愿意走尽端小路或封闭街区，减少车辆穿行和陌生人流。',
      signals: [signal('organicStreet', 0.65, 0.65), signal('quietness', 0.8, 0.75)],
    },
  ]),
  createQuestion('urbanForm', 'organic-street-life', 'urban-form-organic-street-life', '弯曲窄街适合怎样的日常？', [
    {
      label: '沿街小商户和拐角摊位',
      description: '路不宽但店门连续，走着走着会遇到菜摊、修鞋铺和小餐馆。',
      signals: [signal('organicStreet', 0.78, 0.75), signal('urbanIntensity', 0.7, 0.65)],
    },
    {
      label: '绕来绕去的旧巷',
      description: '巷子方向不规则，能走通但不容易一眼看穿，适合慢慢探索。',
      signals: [signal('organicStreet', 0.9, 0.85), signal('oldTownFabric', 0.72, 0.7)],
    },
    {
      label: '宽阔笔直的主街',
      description: '更看重方向清楚和车行效率，不愿在窄巷里绕路。',
      signals: [signal('gridStreet', 0.78, 0.7), signal('urbanIntensity', 0.62, 0.55)],
    },
  ]),
  createQuestion('urbanForm', 'old-new-living', 'urban-form-old-new-living', '如果可以选择住处所在的城市片区，你更愿意住在哪里？', [
    {
      label: '街巷密集的旧城片区',
      description: '房子可能较旧，但楼下小商户多，步行路线和街坊关系更成熟。',
      signals: [signal('oldTownFabric', 0.9, 0.9), signal('modernDistrict', 0.15, 0.65)],
    },
    {
      label: '规划整齐的新开发片区',
      description: '道路、住宅和公共设施较新，空间尺度更大，旧街巷较少。',
      signals: [signal('modernDistrict', 0.9, 0.9), signal('oldTownFabric', 0.15, 0.65)],
    },
    {
      label: '新旧交界的混合片区',
      description: '一边是旧街和生活服务，一边是新住宅和公共建筑，两种尺度都能用。',
      signals: [signal('oldTownFabric', 0.55, 0.65), signal('modernDistrict', 0.55, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'old-town-daily', 'urban-form-old-town-daily', '旧城生活里，你最想保留哪类日常空间？', [
    {
      label: '连续临街小商户',
      description: '早餐、修理、杂货和理发都开在街边，出门买小东西不用进商场。',
      signals: [signal('oldTownFabric', 0.82, 0.8), signal('communityLife', 0.78, 0.7)],
    },
    {
      label: '院落和小广场',
      description: '住宅围合出可以聊天、晾晒和带孩子活动的半公共空间。',
      signals: [signal('oldTownFabric', 0.72, 0.7), signal('publicSpace', 0.75, 0.7)],
    },
    {
      label: '安静的小巷住宅',
      description: '更在意回家路清净，临街商业和公共活动不必紧贴窗下。',
      signals: [signal('oldTownFabric', 0.55, 0.6), signal('quietness', 0.82, 0.75)],
    },
  ]),
  createQuestion('urbanForm', 'modern-district-form', 'urban-form-modern-district-form', '新开发片区里，你更看重哪种空间形式？', [
    {
      label: '高楼围合的商业中心',
      description: '办公、商场和交通站集中，街区从早到晚都有人流。',
      signals: [signal('modernDistrict', 0.88, 0.8), signal('urbanIntensity', 0.85, 0.8)],
    },
    {
      label: '宽人行道和大广场',
      description: '建筑间距较大，步行空间充足，适合推车、跑步和户外活动。',
      signals: [signal('modernDistrict', 0.78, 0.75), signal('publicSpace', 0.85, 0.8)],
    },
    {
      label: '带内部公园的新住宅区',
      description: '楼栋较新，楼下有草坪、儿童设施和连续步道，商业集中在入口。',
      signals: [signal('modernDistrict', 0.72, 0.7), signal('natureAccess', 0.55, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'public-space-type', 'urban-form-public-space-type', '你更常使用哪种公共空间？', [
    {
      label: '楼下的小口袋公园',
      description: '面积不大但离家近，可以每天坐下休息、遛狗或见邻居。',
      signals: [signal('publicSpace', 0.9, 0.85), signal('communityLife', 0.72, 0.65)],
    },
    {
      label: '滨水广场和步道',
      description: '有大水面、连续岸线和座椅，适合散步、骑车和看日落。',
      signals: [signal('publicSpace', 0.82, 0.78), signal('waterfrontLife', 0.8, 0.75)],
    },
    {
      label: '大型综合公园',
      description: '空间足够容纳运动场、草地、树林和儿童设施，周末可以待很久。',
      signals: [signal('publicSpace', 0.8, 0.75), signal('natureAccess', 0.75, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'public-space-routine', 'urban-form-public-space-routine', '你希望公共空间主要服务哪种日常活动？', [
    {
      label: '清晨锻炼和遛狗',
      description: '步行几分钟就到，有跑道、器械和可以让狗活动的区域。',
      signals: [signal('publicSpace', 0.82, 0.8), signal('walkability', 0.7, 0.65)],
    },
    {
      label: '午休吃饭和晒太阳',
      description: '办公区附近有座椅、树荫和小餐车，短暂休息就能到。',
      signals: [signal('publicSpace', 0.75, 0.7), signal('sunshine', 0.68, 0.6)],
    },
    {
      label: '傍晚邻里聊天',
      description: '广场或院子适合孩子玩耍、老人下棋和邻居临时聚在一起。',
      signals: [signal('publicSpace', 0.8, 0.75), signal('communityLife', 0.85, 0.8)],
    },
  ]),
  createQuestion('urbanForm', 'errands-walk', 'urban-form-errands-walk', '买菜、取药和办事，你希望步行范围能覆盖多少？', [
    {
      label: '十五分钟内全部办完',
      description: '日常服务就在附近，出门不需要专门规划交通和停车。',
      signals: [signal('walkability', 0.92, 0.9), signal('compactUrban', 0.85, 0.8)],
    },
    {
      label: '步行半小时内可以接受',
      description: '愿意多走一段路换取更大的居住空间，但日常不必依赖汽车。',
      signals: [signal('walkability', 0.68, 0.7), signal('compactUrban', 0.55, 0.6)],
    },
    {
      label: '坐两站公交去集中商业区',
      description: '服务集中在少数中心，短途公共交通比楼下分散商铺更重要。',
      signals: [signal('transit', 0.82, 0.8), signal('compactUrban', 0.38, 0.55)],
    },
  ]),
  createQuestion('urbanForm', 'pedestrian-street', 'urban-form-pedestrian-street', '商业街的步行条件，你更喜欢哪一种？', [
    {
      label: '完全无车的步行街',
      description: '可以自由横穿和停留，孩子、推车和临时摊位都有足够空间。',
      signals: [signal('walkability', 0.9, 0.85), signal('publicSpace', 0.82, 0.75)],
    },
    {
      label: '慢速共享街道',
      description: '车辆可以进入但速度很低，行人、自行车和送货车辆共用路面。',
      signals: [signal('walkability', 0.72, 0.7), signal('cyclingCulture', 0.68, 0.65)],
    },
    {
      label: '宽人行道加车行道',
      description: '人车分开，步行空间宽，但过街仍需等待信号灯。',
      signals: [signal('walkability', 0.62, 0.6), signal('transit', 0.55, 0.5)],
    },
  ]),
  createQuestion('urbanForm', 'transit-mode', 'urban-form-transit-mode', '日常通勤，你更愿意主要使用哪种公共交通？', [
    {
      label: '高频地铁',
      description: '站点固定、班次密，长距离跨区速度快，步行到站是日常一部分。',
      signals: [signal('transit', 0.92, 0.85), signal('walkability', 0.68, 0.6)],
    },
    {
      label: '地面公交',
      description: '线路多、站点近，能直接看到街道和沿途生活，但速度受路况影响。',
      signals: [signal('transit', 0.75, 0.75), signal('urbanIntensity', 0.62, 0.55)],
    },
    {
      label: '城际或市域铁路',
      description: '住处与工作地之间靠较长距离的铁路连接，适合跨片区通勤。',
      signals: [signal('transit', 0.85, 0.8), signal('transportHub', 0.78, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'commute-combo', 'urban-form-commute-combo', '门到门的通勤组合，你更喜欢哪一种？', [
    {
      label: '步行加地铁',
      description: '先走十分钟到站，出站后再走几分钟，通勤路线清晰稳定。',
      signals: [signal('transit', 0.85, 0.8), signal('walkability', 0.75, 0.75)],
    },
    {
      label: '骑车直达',
      description: '不需要换乘，沿连续自行车道直接到工作地，时间可控。',
      signals: [signal('cyclingCulture', 0.9, 0.85), signal('compactUrban', 0.65, 0.6)],
    },
    {
      label: '公交转步行',
      description: '坐一段地面公交后步行到目的地，更愿意沿途经过街区而不是地下。',
      signals: [signal('transit', 0.7, 0.7), signal('walkability', 0.62, 0.6)],
    },
  ]),
  createQuestion('urbanForm', 'transit-living', 'urban-form-transit-living', '选择住处时，你希望交通站和安静程度怎样平衡？', [
    {
      label: '住在车站楼上',
      description: '下楼就能进站，愿意接受更多人流和列车声来换取短通勤。',
      signals: [signal('transit', 0.95, 0.9), signal('compactUrban', 0.82, 0.75)],
    },
    {
      label: '安静住宅、十分钟到站',
      description: '住处不在站口，但步行或骑一小段就能接上公共交通。',
      signals: [signal('transit', 0.75, 0.75), signal('quietness', 0.78, 0.75)],
    },
    {
      label: '远离站点、依赖汽车',
      description: '更看重低密度和安静，愿意用开车替代公共交通。',
      signals: [signal('transit', 0.18, 0.75), signal('walkability', 0.2, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'cycling-purpose', 'urban-form-cycling-purpose', '自行车在你的生活里，最常承担什么用途？', [
    {
      label: '每天通勤',
      description: '愿意在早晚高峰骑车穿城，需要连续车道和可靠的停车点。',
      signals: [signal('cyclingCulture', 0.92, 0.9), signal('urbanIntensity', 0.62, 0.55)],
    },
    {
      label: '周末休闲',
      description: '骑车主要用在公园、河岸和郊外路线，不追求每天完成通勤。',
      signals: [signal('cyclingCulture', 0.72, 0.7), signal('natureAccess', 0.7, 0.65)],
    },
    {
      label: '买菜和接送',
      description: '用自行车完成短途家务，车篮、货架和安全的低速街巷更重要。',
      signals: [signal('cyclingCulture', 0.78, 0.75), signal('compactUrban', 0.7, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'cycling-infrastructure', 'urban-form-cycling-infrastructure', '骑车时，你最希望道路提供什么？', [
    {
      label: '隔离的专用车道',
      description: '机动车和自行车分开，主干道骑行速度可以稳定。',
      signals: [signal('cyclingCulture', 0.9, 0.85), signal('walkability', 0.6, 0.58)],
    },
    {
      label: '低速共享街巷',
      description: '没有专用车道也可以，只要机动车少、速度低、路口容易通过。',
      signals: [signal('cyclingCulture', 0.7, 0.7), signal('organicStreet', 0.55, 0.55)],
    },
    {
      label: '目的地有安全停车',
      description: '骑行条件普通也能接受，但商场、车站和办公楼必须有可靠停车点。',
      signals: [signal('cyclingCulture', 0.65, 0.6), signal('transit', 0.62, 0.6)],
    },
  ]),
  createQuestion('urbanForm', 'street-ground-floor', 'urban-form-street-ground-floor', '沿街建筑的一层，你更希望看到什么？', [
    {
      label: '小餐馆和便利店',
      description: '一层以临街商户为主，晚上也有灯和行人，街道更有生活感。',
      signals: [signal('urbanIntensity', 0.78, 0.7), signal('walkability', 0.72, 0.65)],
    },
    {
      label: '住户门廊和小院',
      description: '一层更多是住宅入口，临街空间安静，邻里关系更稳定。',
      signals: [signal('communityLife', 0.75, 0.7), signal('quietness', 0.72, 0.65)],
    },
    {
      label: '连续有顶的公共走廊',
      description: '底层留出遮雨步行空间，行人可以一路经过店铺或住户入口。',
      signals: [signal('arcadeArchitecture', 0.85, 0.8), signal('walkability', 0.78, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'noise-vitality', 'urban-form-noise-vitality', '你希望住处周边的热闹程度接近哪一种？', [
    {
      label: '夜间也人来人往',
      description: '餐馆、商店和公共活动持续到较晚，楼下始终有城市声音。',
      signals: [signal('urbanIntensity', 0.9, 0.85), signal('quietness', 0.15, 0.72)],
    },
    {
      label: '白天有生活、晚上安静',
      description: '日常服务和行人集中在白天，入夜后街区迅速安静下来。',
      signals: [signal('urbanIntensity', 0.55, 0.6), signal('quietness', 0.55, 0.68)],
    },
    {
      label: '以居住为主、少有临街商业',
      description: '街道主要服务住户，车流和商业活动都较少，环境更清静。',
      signals: [signal('urbanIntensity', 0.2, 0.75), signal('communityLife', 0.2, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'street-scale', 'urban-form-street-scale', '你更喜欢街道两边的建筑离人多远？', [
    {
      label: '窄街、楼近人',
      description: '街宽有限，建筑贴近人行道，走在路上容易看清店铺和窗户。',
      signals: [signal('walkability', 0.82, 0.8), signal('oldTownFabric', 0.62, 0.6)],
    },
    {
      label: '中等宽度、有树有座椅',
      description: '街道够两个人并排走，树荫和休息点不会挤占通行空间。',
      signals: [signal('walkability', 0.72, 0.7), signal('publicSpace', 0.7, 0.65)],
    },
    {
      label: '宽阔大道、车流优先',
      description: '道路和建筑间距大，适合车辆快速通过，步行距离会更长。',
      signals: [signal('urbanIntensity', 0.68, 0.6), signal('transit', 0.58, 0.55)],
    },
  ]),
  createQuestion('urbanForm', 'parking-space', 'urban-form-parking-space', '街道上的停车空间，你希望怎样安排？', [
    {
      label: '路边少量停车',
      description: '允许临时停车和上下客，但大部分路缘留给行人、树木和自行车。',
      signals: [signal('publicSpace', 0.7, 0.65), signal('walkability', 0.72, 0.7)],
    },
    {
      label: '车辆进地下车库',
      description: '地面街道尽量不被停车占用，车库入口集中在少数位置。',
      signals: [signal('publicSpace', 0.78, 0.7), signal('compactUrban', 0.68, 0.65)],
    },
    {
      label: '核心街道基本无车',
      description: '愿意依靠公共交通、骑车和步行，街面主要留给人和店铺。',
      signals: [signal('walkability', 0.85, 0.8), signal('transit', 0.75, 0.7)],
    },
  ]),
  createQuestion('urbanForm', 'redevelopment-choice', 'urban-form-redevelopment-choice', '城市要增加新的居住和活动空间时，你更支持哪种方式？', [
    {
      label: '改造旧厂房和码头',
      description: '保留原有建筑结构，在旧工业或滨水地块加入住宅、商店和公园。',
      signals: [signal('adaptiveReuse', 0.85, 0.8), signal('planningCulture', 0.2, 0.68)],
    },
    {
      label: '在外缘建设完整片区',
      description: '用成片空地建设道路、住宅和公共设施，空间较新但离旧城更远。',
      signals: [signal('modernDistrict', 0.88, 0.85), signal('planningCulture', 0.8, 0.75)],
    },
    {
      label: '在旧街区里零散补建',
      description: '利用小空地和低效地块增加住宅与店铺，尽量不打断现有街道。',
      signals: [signal('compactUrban', 0.82, 0.75), signal('planningCulture', 0.45, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'transport-hub-form', 'urban-form-transport-hub-form', '长途到达一座城市时，你希望车站怎样组织？', [
    {
      label: '车站与商业、办公连成一体',
      description: '出站后直接进入室内街区，可以换乘、吃饭和办事，不必走到室外。',
      signals: [signal('transit', 0.9, 0.85), signal('urbanIntensity', 0.7, 0.65)],
    },
    {
      label: '公交和长途车集中换乘',
      description: '不同线路围绕一个广场布置，换乘明显，但要走一段室外路。',
      signals: [signal('transportHub', 0.85, 0.8), signal('publicSpace', 0.62, 0.6)],
    },
    {
      label: '分散在街区里的小站',
      description: '不追求大型枢纽，更希望车站靠近住处，步行或骑车就能接上线路。',
      signals: [signal('transit', 0.72, 0.7), signal('transportHub', 0.25, 0.65)],
    },
  ]),
  createQuestion('urbanForm', 'evening-pace', 'urban-form-evening-pace', '工作日傍晚，你希望街区怎样结束一天？', [
    {
      label: '九点后还去夜市和店铺',
      description: '晚上仍愿意走到街边吃饭、买东西，街区越晚越有活动。',
      signals: [signal('slowPace', 0.2, 0.8), signal('nightlife', 0.85, 0.8)],
    },
    {
      label: '七点后回家，偶尔散步',
      description: '晚饭后主要待在家，想透气时在附近走一圈，不安排长时间夜生活。',
      signals: [signal('slowPace', 0.5, 0.7), signal('nightlife', 0.45, 0.65)],
    },
    {
      label: '下午慢慢买菜、树下坐很久',
      description: '工作日也保留较长空闲，愿意在小商户和公共空间消磨下午。',
      signals: [signal('slowPace', 0.85, 0.82), signal('nightlife', 0.15, 0.65)],
    },
  ]),];
