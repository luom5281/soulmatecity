import type { Question } from '../../types';
import { createQuestion, signal } from './core';

function advanced(
  category: Parameters<typeof createQuestion>[0],
  facet: string,
  id: string,
  prompt: string,
  options: Parameters<typeof createQuestion>[4],
  requires: NonNullable<Question['requires']>,
): Question {
  return { ...createQuestion(category, facet, id, prompt, options), requires };
}

// 这些题只在前序答案已经确认相关城市环境后出现，用来在同一类城市内部继续缩小范围。
export const advancedNeutralQuestions: Question[] = [
  advanced('geography', 'advanced-two-banks', 'advanced-water-two-banks', '河流或湖岸把城市分成几片时，你更希望日常怎样穿行？', [
    { label: '桥梁和连续滨水步道把两岸接起来', description: '通勤、散步和吃饭经常跨到对岸，河岸像一条连续公共街道。', signals: [signal('water', 0.84, 0.8), signal('waterfrontLife', 0.86, 0.8), signal('walkability', 0.7, 0.68)] },
    { label: '两岸各有中心，用公共交通快速连接', description: '居住、工作与购物可以分别在两岸完成，跨河主要依靠公交和轨道。', signals: [signal('water', 0.78, 0.74), signal('transit', 0.82, 0.78), signal('compactUrban', 0.68, 0.66)] },
    { label: '保留较宽的湿地和绿带，过河点少一些', description: '两岸之间留出自然缓冲，城市密度较低，过河需要提前规划路线。', signals: [signal('water', 0.76, 0.72), signal('natureAccess', 0.8, 0.76), signal('green', 0.72, 0.7)] },
  ], ['water', 'waterfrontLife', 'lake', 'riverDelta']),

  advanced('geography', 'advanced-harbor-front', 'advanced-coast-harbor-front', '临海城市的港口与海湾，你更希望它们怎样进入日常？', [
    { label: '作业港口、仓库和航运服务保持存在感', description: '吊机、货船和物流车辆构成城市边缘，海滨同时是生产空间。', signals: [signal('portEconomy', 0.88, 0.82), signal('transportHub', 0.76, 0.72), signal('manufacturingEconomy', 0.62, 0.62)] },
    { label: '海湾、步道和餐饮组成连续休闲岸线', description: '码头更多服务散步、吃饭和水上活动，海岸是日常生活的前景。', signals: [signal('coastal', 0.86, 0.8), signal('waterfrontLife', 0.88, 0.82), signal('tourismEconomy', 0.64, 0.64)] },
    { label: '渔村、小船和低层街区延续海岸生活', description: '岸线尺度较小，渔船、市场和小餐馆混合，建筑不追求连续高层。', signals: [signal('coastal', 0.78, 0.74), signal('marketCulture', 0.72, 0.7), signal('tourismEconomy', 0.5, 0.58)] },
  ], ['coastal', 'portEconomy', 'waterfrontLife']),

  advanced('geography', 'advanced-mountain-city', 'advanced-mountain-city-form', '山坡进入城区时，你更愿意城市怎样处理高差？', [
    { label: '台阶、坡道和窄巷顺着山势生长', description: '街区和建筑依着地形展开，走路会上下起伏，转角常有远景。', signals: [signal('hillTown', 0.88, 0.82), signal('organicStreet', 0.82, 0.78), signal('mountain', 0.76, 0.72)] },
    { label: '隧道、电梯和规整道路把高差变得可预测', description: '城市用工程设施压缩距离，主干道和公共建筑仍保持清楚方向。', signals: [signal('mountain', 0.74, 0.7), signal('gridStreet', 0.72, 0.68), signal('transit', 0.68, 0.66)] },
    { label: '山体留在城市边缘，居住区保持平缓', description: '大部分日常路线在平地完成，山林作为周末和城市边界出现。', signals: [signal('mountain', 0.62, 0.64), signal('natureAccess', 0.78, 0.74), signal('hillTown', 0.32, 0.6)] },
  ], ['mountain', 'hillTown']),

  advanced('climate', 'advanced-rainy-street', 'advanced-climate-rainy-street', '连续雨季里，你最希望街道怎样支持日常出行？', [
    { label: '骑楼、拱廊和连续檐棚覆盖大半路线', description: '下雨时仍能步行买菜、吃饭和等车，鞋袜不容易被打湿。', signals: [signal('humidity', 0.82, 0.76), signal('arcadeArchitecture', 0.86, 0.8), signal('walkability', 0.72, 0.68)] },
    { label: '路面排水快，雨后很快恢复通行', description: '积水时间短，公交、店铺和步道能迅速重新使用。', signals: [signal('humidity', 0.72, 0.7), signal('planningCulture', 0.74, 0.7), signal('water', 0.6, 0.62)] },
    { label: '更多活动转入室内连廊和公共建筑', description: '商业、办公和交通节点彼此连通，雨天减少在室外停留。', signals: [signal('humidity', 0.8, 0.74), signal('modernDistrict', 0.74, 0.7), signal('transit', 0.62, 0.62)] },
  ], ['humidity', 'water', 'planningCulture']),
  advanced('climate', 'advanced-cold-public', 'advanced-climate-cold-public', '冬季公共空间里，你更愿意怎样安排停留？', [
    { label: '进入有暖气的市场、馆舍和室内街区', description: '冬天的主要活动发生在封闭空间，室外停留时间较短。', signals: [signal('seasonality', 0.82, 0.76), signal('warmth', 0.34, 0.64), signal('modernDistrict', 0.66, 0.64)] },
    { label: '在有阳光和挡风的广场短暂停留', description: '冬天仍愿意出门晒太阳，但需要避风、座椅和清楚的日照。', signals: [signal('seasonality', 0.78, 0.74), signal('sunshine', 0.76, 0.72), signal('publicSpace', 0.68, 0.66)] },
    { label: '沿连续商业街和车站完成日常活动', description: '冬季出行依赖紧凑街区与公共交通，减少在开阔地停留。', signals: [signal('seasonality', 0.8, 0.74), signal('compactUrban', 0.78, 0.74), signal('transit', 0.7, 0.68)] },
  ], ['seasonality', 'warmth', 'sunshine']),

  advanced('climate', 'advanced-dry-city', 'advanced-climate-dry-city', '干燥城市的日常用水和遮阴，你更希望怎样被安排？', [
    { label: '绿洲式公园和水渠集中出现', description: '城市把有限水源集中在公共绿地和步道附近，让树荫与水景成为停留点。', signals: [signal('desert', 0.8, 0.76), signal('green', 0.74, 0.7), signal('water', 0.62, 0.62)] },
    { label: '院落、骑楼和树荫形成连续遮阴', description: '建筑和街道通过阴影降低暴晒，日常活动更依赖小尺度遮蔽。', signals: [signal('desert', 0.72, 0.7), signal('arcadeArchitecture', 0.66, 0.66), signal('traditionalArchitecture', 0.58, 0.6)] },
    { label: '节水设施和室内公共空间更普遍', description: '城市以高效供水、喷雾降温和室内活动应对干燥与高温。', signals: [signal('desert', 0.78, 0.74), signal('planningCulture', 0.74, 0.7), signal('modernDistrict', 0.66, 0.64)] },
  ], ['desert', 'humidity']),

  advanced('architecture', 'advanced-industrial-block', 'advanced-arch-industrial-block', '旧厂区更新后，你更希望它变成哪种城市空间？', [
    { label: '工作室、展馆和夜间营业的创意街区', description: '旧结构被保留，新的工作与文化活动进入厂房和仓库。', signals: [signal('industrialHeritage', 0.86, 0.8), signal('adaptiveReuse', 0.84, 0.8), signal('creativity', 0.72, 0.68)] },
    { label: '社区市场、运动场地和公共服务', description: '更新后优先服务附近居民，旧空间承担日常购物、运动与照护。', signals: [signal('industrialHeritage', 0.76, 0.72), signal('communityLife', 0.8, 0.76), signal('publicSpace', 0.72, 0.68)] },
    { label: '拆除部分厂房，补充住宅和新街道', description: '旧结构保留少量记忆，更多空间用于住房、商业和新的城市道路。', signals: [signal('industrialHeritage', 0.42, 0.62), signal('modernDistrict', 0.78, 0.74), signal('affordability', 0.64, 0.64)] },
  ], ['industrialHeritage', 'manufacturingEconomy', 'resourceEconomy', 'portEconomy']),

  advanced('history', 'advanced-old-core', 'advanced-history-old-core', '老城核心出现空置房屋时，你更希望优先引入什么？', [
    { label: '居民、菜场和小店继续使用', description: '先恢复日常居住与买卖，让旧建筑继续承担普通生活功能。', signals: [signal('oldTownFabric', 0.86, 0.8), signal('communityLife', 0.78, 0.74), signal('marketCulture', 0.7, 0.68)] },
    { label: '博物馆、展馆和地方文化空间', description: '旧建筑用于展示城市历史、手工艺和地方文化，服务来访者与学校。', signals: [signal('heritage', 0.82, 0.78), signal('museumScene', 0.8, 0.76), signal('tourismEconomy', 0.62, 0.64)] },
    { label: '小工作室、书店和新型办公空间', description: '旧街区引入小规模创意工作，白天有办公和访客，晚上仍有少量店铺营业。', signals: [signal('adaptiveReuse', 0.82, 0.78), signal('indieCulture', 0.74, 0.72), signal('creativity', 0.7, 0.68)] },
  ], ['heritage', 'oldTownFabric']),
  advanced('history', 'advanced-history-growth', 'advanced-history-growth-clue', '如果只能保留一处证据解释城市怎样扩张，你更愿意保留什么？', [
    { label: '老码头、仓库和沿水市场', description: '贸易路线和货物集散解释了街道、仓库与商业中心的位置。', signals: [signal('portEconomy', 0.82, 0.78), signal('waterfrontLife', 0.72, 0.7), signal('marketCulture', 0.7, 0.68)] },
    { label: '铁路支线、厂房和工人住宅', description: '生产与运输把城市向外拉开，工业社区形成独立的生活节奏。', signals: [signal('industrialHeritage', 0.88, 0.82), signal('manufacturingEconomy', 0.78, 0.74), signal('transportHub', 0.68, 0.66)] },
    { label: '行政中心、学校和新式公共建筑', description: '行政、教育和公共服务集中，城市围绕稳定的中心街区扩展。', signals: [signal('heritage', 0.8, 0.76), signal('museumScene', 0.66, 0.66), signal('planningCulture', 0.64, 0.64)] },
  ], ['heritage', 'industrialHeritage', 'portEconomy']),

  advanced('culture', 'advanced-campus-city', 'advanced-culture-campus-city', '大学和城市之间，你更希望形成哪种关系？', [
    { label: '校园与周边街区连成一片知识社区', description: '书店、咖啡馆、实验室和学生活动在校园外延续，街区日常与学校交织。', signals: [signal('universityCity', 0.88, 0.82), signal('indieCulture', 0.76, 0.72), signal('cafeCulture', 0.72, 0.7)] },
    { label: '大学分散在城内，公共资源彼此共享', description: '校园没有单独围墙式片区，市民也能使用图书馆、体育场和讲座。', signals: [signal('universityCity', 0.72, 0.7), signal('publicSpace', 0.74, 0.7), signal('openness', 0.68, 0.66)] },
    { label: '校园旁形成研究园区和新产业空间', description: '实验室、初创公司和产业园紧邻学校，知识活动直接进入就业与生产。', signals: [signal('universityCity', 0.84, 0.8), signal('techEconomy', 0.84, 0.8), signal('opportunity', 0.74, 0.7)] },
  ], ['universityCity', 'techEconomy']),

  advanced('culture', 'advanced-festival-source', 'advanced-culture-festival-source', '城市想要形成自己的年度节庆时，你更希望它来自什么？', [
    { label: '地方信仰、庙会和传统仪式', description: '居民按照长期习惯组织巡游、祭祀、摊位和表演，节庆与旧街区相连。', signals: [signal('festivalCulture', 0.88, 0.82), signal('religiousHeritage', 0.78, 0.74), signal('heritage', 0.7, 0.68)] },
    { label: '丰收、食物和地方物产', description: '节庆围绕农田、市场、餐馆和手作展开，能直接看到地方生产。', signals: [signal('festivalCulture', 0.8, 0.76), signal('agricultureEconomy', 0.76, 0.72), signal('food', 0.74, 0.7)] },
    { label: '体育、音乐和城市公共活动', description: '赛事、演出和大型活动形成固定档期，吸引周边观众和游客。', signals: [signal('festivalCulture', 0.78, 0.74), signal('sportsCulture', 0.76, 0.72), signal('performingArts', 0.7, 0.68)] },
  ], ['festivalCulture', 'heritage', 'agricultureEconomy', 'sportsCulture']),

  advanced('economy', 'advanced-tourism-season', 'advanced-econ-tourism-season', '旅游旺季到来时，你更希望城市怎样分配空间？', [
    { label: '游客集中在旧城和主要景区', description: '核心街区高度热闹，城市其他片区维持居民日常。', signals: [signal('tourismEconomy', 0.82, 0.78), signal('oldTownFabric', 0.66, 0.64), signal('marketCulture', 0.6, 0.62)] },
    { label: '游客分散到周边村落和多个小镇', description: '住宿、餐饮和活动分布在更大范围，旺季压力不集中在一处。', signals: [signal('tourismEconomy', 0.74, 0.72), signal('agricultureEconomy', 0.7, 0.68), signal('natureAccess', 0.68, 0.66)] },
    { label: '旅游服务与本地市场、公共交通共享空间', description: '游客使用居民日常的菜场、公交和河岸，城市不另建封闭景区。', signals: [signal('tourismEconomy', 0.72, 0.7), signal('marketCulture', 0.76, 0.72), signal('transit', 0.64, 0.64)] },
  ], ['tourismEconomy']),

  advanced('economy', 'advanced-port-chain', 'advanced-econ-port-chain', '港口城市如果继续发展，你更希望哪类产业和服务留在岸边？', [
    { label: '航运、仓储、维修和贸易服务', description: '码头继续承担生产功能，港口相关岗位和技术在本地积累。', signals: [signal('portEconomy', 0.88, 0.82), signal('transportHub', 0.76, 0.72), signal('manufacturingEconomy', 0.66, 0.66)] },
    { label: '鱼市、餐饮和滨水零售', description: '岸线更多服务居民和游客，渔船、市场和餐馆形成连续公共空间。', signals: [signal('portEconomy', 0.7, 0.7), signal('waterfrontLife', 0.82, 0.78), signal('marketCulture', 0.72, 0.7)] },
    { label: '研发、设计和港航总部办公', description: '港口管理、工程技术和新型产业集中在岸边，生产与研发保持联系。', signals: [signal('portEconomy', 0.74, 0.72), signal('techEconomy', 0.74, 0.7), signal('opportunity', 0.7, 0.68)] },
  ], ['portEconomy', 'transportHub']),
  advanced('dailyLife', 'advanced-night-neighborhood', 'advanced-daily-night-neighborhood', '晚上十点后的住处附近，你更希望听到哪种城市声音？', [
    { label: '小吃摊、餐馆和晚归人群', description: '夜宵和便利店仍在营业，街道保持适度热闹。', signals: [signal('nightlife', 0.8, 0.76), signal('nightMarketCulture', 0.82, 0.78), signal('food', 0.7, 0.68)] },
    { label: '剧场、影院和演出散场的人流', description: '夜间活动集中在文化场馆，散场时热闹，平时街区较安静。', signals: [signal('performingArts', 0.82, 0.78), signal('nightlife', 0.66, 0.66), signal('urbanIntensity', 0.62, 0.62)] },
    { label: '居民散步、遛狗和少量便利店', description: '夜间以住宅和公共空间为主，商业声音较轻，步行环境清楚。', signals: [signal('quietness', 0.82, 0.78), signal('walkability', 0.72, 0.68), signal('publicSpace', 0.66, 0.64)] },
  ], ['nightlife', 'nightMarketCulture', 'performingArts']),

  advanced('dailyLife', 'advanced-market-role', 'advanced-daily-market-role', '菜市场在一座城市里，你更希望它承担什么角色？', [
    { label: '附近居民的每日采购和早餐中心', description: '菜场与早餐摊、熟食店和修鞋铺连在一起，早上最热闹。', signals: [signal('marketCulture', 0.86, 0.8), signal('breakfastCulture', 0.78, 0.74), signal('communityLife', 0.7, 0.68)] },
    { label: '游客也能进入的地方饮食和物产窗口', description: '市场同时服务居民与来访者，能吃到地方小吃、买到当季物产。', signals: [signal('marketCulture', 0.8, 0.76), signal('food', 0.8, 0.76), signal('tourismEconomy', 0.62, 0.64)] },
    { label: '批发、冷链和餐饮供应链的起点', description: '市场与货车、仓库和配送联系紧密，交易规模大于零售。', signals: [signal('marketCulture', 0.72, 0.7), signal('transportHub', 0.78, 0.74), signal('agricultureEconomy', 0.68, 0.66)] },
  ], ['marketCulture', 'food', 'breakfastCulture']),

  advanced('society', 'advanced-newcomer-mix', 'advanced-society-newcomer-mix', '一座城市持续迎来新居民时，你更希望社区怎样变化？', [
    { label: '新居民很快进入邻里和本地店铺', description: '通过学校、市场和工作认识人，社区关系不断更新。', signals: [signal('openness', 0.82, 0.78), signal('communityLife', 0.76, 0.72), signal('diversity', 0.7, 0.68)] },
    { label: '不同群体保留各自习惯，通过公共活动相遇', description: '社区有清楚的群体边界，但节庆、运动和公共空间提供共同场合。', signals: [signal('diversity', 0.84, 0.8), signal('festivalCulture', 0.68, 0.66), signal('publicSpace', 0.66, 0.64)] },
    { label: '新居民主要按工作与通勤形成生活圈', description: '社区联系较弱，人们更多围绕公司、园区和交通节点组织日常。', signals: [signal('openness', 0.54, 0.6), signal('transit', 0.72, 0.7), signal('communityLife', 0.36, 0.58)] },
  ], ['diversity', 'openness', 'communityLife']),

  advanced('governance', 'advanced-transit-growth', 'advanced-governance-transit-growth', '城市准备沿轨道或快速公交扩展时，你更希望站点周边怎样建设？', [
    { label: '高密度住宅、商店和办公集中在站点步行圈', description: '多数日常目的地出站即可到达，街道保持紧凑和连续。', signals: [signal('transit', 0.88, 0.82), signal('compactUrban', 0.82, 0.78), signal('walkability', 0.78, 0.74)] },
    { label: '站点连接多个低密度社区和接驳公交', description: '住宅保持较低密度，居民通过自行车、公交和步行接上轨道。', signals: [signal('transit', 0.76, 0.72), signal('cyclingCulture', 0.74, 0.7), signal('planningCulture', 0.68, 0.66)] },
    { label: '站点旁保留公园、市场和公共服务中心', description: '交通节点同时承担日常生活和公共空间功能，周边开发强度有限。', signals: [signal('transit', 0.74, 0.7), signal('publicSpace', 0.78, 0.74), signal('marketCulture', 0.68, 0.66)] },
  ], ['transit', 'transportHub', 'planningCulture']),
  advanced('networks', 'advanced-regional-gateway', 'advanced-networks-regional-gateway', '如果城市是区域门户，你更希望门户空间呈现哪种样子？', [
    { label: '车站、机场和商务办公集中成交通商务区', description: '外来人流、会议、酒店和办公在同一个片区完成转换。', signals: [signal('transportHub', 0.88, 0.82), signal('internationalLinks', 0.82, 0.78), signal('financialEconomy', 0.66, 0.66)] },
    { label: '车站与旧城、市场直接相连', description: '到站后马上进入连续街区，旅人和居民共享餐饮、商店和公共服务。', signals: [signal('transportHub', 0.76, 0.72), signal('oldTownFabric', 0.7, 0.68), signal('marketCulture', 0.72, 0.7)] },
    { label: '站点在城市边缘，换乘后进入分散片区', description: '交通设施与居住区分开，城市通过公交、轨道和道路把客流送到多处。', signals: [signal('transportHub', 0.78, 0.74), signal('transit', 0.76, 0.72), signal('modernDistrict', 0.66, 0.64)] },
  ], ['transportHub', 'regionalHub', 'internationalLinks']),

  advanced('symbols', 'advanced-city-emblem', 'advanced-symbol-city-emblem', '如果城市只能选一个长期对外展示的象征，你更愿意它来自哪里？', [
    { label: '工厂、产品或一门制造手艺', description: '城市用生产能力、技术积累和一件具体产品解释自己。', signals: [signal('manufacturingEconomy', 0.8, 0.76), signal('industrialHeritage', 0.74, 0.72), signal('strongIdentity', 0.76, 0.72)] },
    { label: '旧城、古迹或长期延续的地方传统', description: '城市用建筑、方言、节庆和街区记忆建立辨识度。', signals: [signal('heritage', 0.86, 0.8), signal('oldTownFabric', 0.8, 0.76), signal('strongIdentity', 0.8, 0.76)] },
    { label: '山海、河流或独特的自然轮廓', description: '城市用地形、水面、气候和城市边缘的景观形成第一印象。', signals: [signal('natureAccess', 0.8, 0.76), signal('mountain', 0.66, 0.66), signal('water', 0.66, 0.66), signal('strongIdentity', 0.78, 0.74)] },
  ], ['strongIdentity', 'heritage', 'manufacturingEconomy', 'natureAccess']),
];
