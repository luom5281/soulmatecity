import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 价值中立题：三个选项都应代表有人真心偏好的生活方式，不把其中一个写成“更好”或“更积极”。
export const valenceSafeQuestions: Question[] = [
  createQuestion('geography', 'neutral-natural-weekend', 'neutral-geo-natural-weekend', '周末有半天自由时间，你通常会去哪种自然空间？', [
    { label: '海岸或湖岸步道', description: '沿着开阔水面散步，途中能吃饭、看船或坐到傍晚。', signals: [signal('coastal', 0.78, 0.76), signal('waterfrontLife', 0.82, 0.78), signal('water', 0.68, 0.68)] },
    { label: '河边湿地和连续绿道', description: '路线平缓，芦苇、树荫和桥下空间交替出现，适合慢慢走。', signals: [signal('water', 0.82, 0.8), signal('green', 0.74, 0.72), signal('natureAccess', 0.78, 0.76)] },
    { label: '山脚和林地小径', description: '走一段上坡路，穿过树林和岩面，能从高处看回城市。', signals: [signal('mountain', 0.84, 0.82), signal('natureAccess', 0.8, 0.76), signal('hillTown', 0.56, 0.58), signal('lake', 0.22, 0.56)] },
  ]),

  createQuestion('geography', 'neutral-city-edge', 'neutral-geo-city-edge', '从住处出发，你更希望城市在哪一类边界结束？', [
    { label: '港口、江河入海处或开阔水面', description: '道路和建筑在水边收住，桥、码头和潮汐成为城市尽头。', signals: [signal('coastal', 0.7, 0.72), signal('waterfrontLife', 0.82, 0.78), signal('water', 0.74, 0.72)] },
    { label: '继续延伸的新街区和产业园', description: '城市向远处展开，商业、住宅和办公区仍有清楚的街道秩序。', signals: [signal('modernDistrict', 0.78, 0.76), signal('urbanIntensity', 0.72, 0.68), signal('water', 0.22, 0.62), signal('waterfrontLife', 0.22, 0.58), signal('natureAccess', 0.36, 0.58)] },
    { label: '农田、丘陵和低矮村落', description: '建筑密度逐渐降低，菜地、果园和山坡进入日常视野。', signals: [signal('agricultureEconomy', 0.68, 0.68), signal('hillTown', 0.56, 0.6), signal('natureAccess', 0.74, 0.72)] },
  ]),

  createQuestion('architecture', 'neutral-street-texture', 'neutral-arch-street-texture', '哪种街景材质更符合你的审美？', [
    { label: '青砖、木材和坡屋顶', description: '墙面有手工修补痕迹，门窗和屋檐形成细密的阴影。', signals: [signal('traditionalArchitecture', 0.86, 0.8), signal('oldTownFabric', 0.76, 0.74), signal('heritage', 0.68, 0.66)] },
    { label: '红砖、钢架和旧仓库立面', description: '街景尺度更大，结构直接露在外面，旧建筑承担新的公共用途。', signals: [signal('industrialHeritage', 0.84, 0.8), signal('adaptiveReuse', 0.72, 0.7), signal('modernDistrict', 0.45, 0.55)] },
    { label: '浅色墙面、玻璃和金属', description: '建筑线条简洁，底层通透，街景整体明亮而现代。', signals: [signal('modernDistrict', 0.84, 0.8), signal('traditionalArchitecture', 0.22, 0.62), signal('oldTownFabric', 0.28, 0.62)] },
  ]),

  createQuestion('architecture', 'neutral-heritage-role', 'neutral-arch-heritage-role', '历史建筑在你的日常里通常扮演什么角色？', [
    { label: '每天经过，也继续使用', description: '旧建筑里有店铺、学校或办公空间，历史是通勤路线的一部分。', signals: [signal('heritage', 0.86, 0.8), signal('oldTownFabric', 0.82, 0.78), signal('adaptiveReuse', 0.62, 0.62)] },
    { label: '周末专程参观和散步', description: '平时生活在新街区，空闲时去博物馆、旧城或历史街区看展。', signals: [signal('museumScene', 0.82, 0.76), signal('heritage', 0.68, 0.68), signal('oldTownFabric', 0.5, 0.6)] },
    { label: '作为城市背景，日常主要使用新建筑', description: '更常在新商场、办公楼和新住宅里活动，旧建筑偶尔经过。', signals: [signal('heritage', 0.2, 0.64), signal('oldTownFabric', 0.24, 0.64), signal('adaptiveReuse', 0.28, 0.62), signal('modernDistrict', 0.8, 0.76)] },
  ]),

  createQuestion('urbanForm', 'neutral-home-district', 'neutral-urban-home-district', '如果搬到一座陌生城市，你更愿意先住在哪类片区？', [
    { label: '旧城核心，步行到市场', description: '街道不宽，店铺连续，办事、吃饭和散步都集中在附近。', signals: [signal('oldTownFabric', 0.84, 0.8), signal('walkability', 0.82, 0.78), signal('compactUrban', 0.76, 0.74), signal('modernDistrict', 0.26, 0.6)] },
    { label: '车站旁的新片区，通勤方便', description: '住宅、办公和商业一起规划，出门就能换乘，街区尺度较宽。', signals: [signal('transit', 0.84, 0.8), signal('modernDistrict', 0.82, 0.78), signal('gridStreet', 0.68, 0.66)] },
    { label: '城市边缘的低密度社区', description: '住宅间距更大，附近有公园、菜地或山坡，日常更多依靠车和骑行。', signals: [signal('modernDistrict', 0.58, 0.6), signal('compactUrban', 0.24, 0.62), signal('walkability', 0.36, 0.58), signal('natureAccess', 0.66, 0.66)] },
  ]),

  createQuestion('urbanForm', 'neutral-street-orientation', 'neutral-urban-street-orientation', '陌生城区里，哪种街道结构更容易让你记住方向？', [
    { label: '横平竖直的棋盘路网', description: '路口规则，转弯和回程都容易判断，中心区轮廓也清晰。', signals: [signal('gridStreet', 0.86, 0.8), signal('planningCulture', 0.72, 0.7), signal('organicStreet', 0.22, 0.6)] },
    { label: '放射大道和中心广场', description: '几条主路从中心伸出去，广场、车站和公共建筑成为定位点。', signals: [signal('gridStreet', 0.58, 0.6), signal('planningCulture', 0.7, 0.7), signal('publicSpace', 0.72, 0.68)] },
    { label: '顺地形弯曲的街巷', description: '道路跟随山坡和水岸变化，每个路口都有不同景物和方向。', signals: [signal('organicStreet', 0.86, 0.8), signal('hillTown', 0.62, 0.64), signal('planningCulture', 0.28, 0.6)] },
  ]),

  createQuestion('history', 'neutral-city-origin', 'neutral-history-city-origin', '想了解一座城市的来历，你更愿意走哪条线路？', [
    { label: '市场、码头和商帮旧宅', description: '从货物、旅人和店铺的路线看城市怎样因交易而聚集。', signals: [signal('portEconomy', 0.72, 0.72), signal('marketCulture', 0.8, 0.76), signal('heritage', 0.78, 0.74)] },
    { label: '工厂、铁路和工业遗址', description: '沿着厂房、仓库和工人住宅，看生产怎样组织城市空间。', signals: [signal('industrialHeritage', 0.88, 0.82), signal('manufacturingEconomy', 0.78, 0.74), signal('adaptiveReuse', 0.62, 0.64)] },
    { label: '校园、研究所和早期科技园', description: '从教学、研究和新产业的空间看城市怎样积累知识与技术。', signals: [signal('universityCity', 0.84, 0.8), signal('techEconomy', 0.78, 0.76), signal('museumScene', 0.54, 0.6)] },
  ]),

  createQuestion('history', 'neutral-time-layers', 'neutral-history-time-layers', '旧城更新时，你更愿意保留哪种时间层？', [
    { label: '居民仍在使用的街巷、菜场和小店', description: '更新围绕日常使用展开，老房子继续住人，店铺也继续营业。', signals: [signal('oldTownFabric', 0.86, 0.8), signal('communityLife', 0.76, 0.72), signal('heritage', 0.7, 0.7)] },
    { label: '厂房、铁路和工人住宅', description: '保留生产与运输的结构，让工业记忆进入公园、展馆或新工作空间。', signals: [signal('industrialHeritage', 0.86, 0.8), signal('adaptiveReuse', 0.78, 0.74), signal('manufacturingEconomy', 0.66, 0.66)] },
    { label: '近代公共建筑、校园和纪念空间', description: '保留城市在行政、教育、医疗和公共生活上的早期建筑群。', signals: [signal('heritage', 0.82, 0.78), signal('traditionalArchitecture', 0.58, 0.64), signal('museumScene', 0.66, 0.68)] },
  ]),

  createQuestion('culture', 'neutral-weeknight-culture', 'neutral-culture-weeknight', '工作日晚上，你更常参加哪种文化活动？', [
    { label: '夜市、街头演出和临时市集', description: '活动发生在开放街区，边走边吃，顺便看表演或逛摊位。', signals: [signal('festivalCulture', 0.8, 0.78), signal('nightMarketCulture', 0.84, 0.8), signal('performingArts', 0.56, 0.6), signal('indieCulture', 0.24, 0.56)] },
    { label: '剧场、音乐厅或正式演出', description: '提前买票，按时间入场，在一个完整的节目里度过晚上。', signals: [signal('performingArts', 0.88, 0.82), signal('festivalCulture', 0.42, 0.58), signal('museumScene', 0.52, 0.6)] },
    { label: '书店、茶室和小型展览', description: '空间安静，活动规模不大，适合独自停留或和少数人聊天。', signals: [signal('indieCulture', 0.84, 0.8), signal('teaCulture', 0.68, 0.68), signal('festivalCulture', 0.3, 0.6), signal('museumScene', 0.62, 0.64)] },
  ]),

  createQuestion('culture', 'neutral-weekend-venue', 'neutral-culture-weekend-venue', '周末的文化时间，你更愿意花在哪里？', [
    { label: '博物馆、美术馆或档案馆', description: '按展览和馆藏安排半天，慢慢看说明，也顺便逛周边街区。', signals: [signal('museumScene', 0.88, 0.82), signal('heritage', 0.62, 0.64), signal('sportsCulture', 0.24, 0.56), signal('performingArts', 0.3, 0.56)] },
    { label: '体育比赛、球馆或大众运动', description: '看比赛或亲自参加，活动的节奏由赛程、队伍和身体状态决定。', signals: [signal('sportsCulture', 0.86, 0.8), signal('festivalCulture', 0.54, 0.58), signal('museumScene', 0.28, 0.58)] },
    { label: '社区节庆、庙会或地方巡游', description: '居民共同组织队伍、摊位和表演，节庆与街区生活连在一起。', signals: [signal('festivalCulture', 0.88, 0.82), signal('religiousHeritage', 0.56, 0.62), signal('museumScene', 0.34, 0.58)] },
  ]),

  createQuestion('economy', 'neutral-workday-rhythm', 'neutral-econ-workday-rhythm', '工作日白天，哪种城市节奏更符合你的日常？', [
    { label: '工厂换班和产业园区通勤', description: '班次、食堂、班车和园区服务决定一天的主要人流。', signals: [signal('manufacturingEconomy', 0.84, 0.8), signal('transportHub', 0.54, 0.58), signal('financialEconomy', 0.2, 0.58), signal('tourismEconomy', 0.25, 0.58), signal('resourceEconomy', 0.22, 0.58), signal('techEconomy', 0.26, 0.58), signal('agricultureEconomy', 0.25, 0.58)] },
    { label: '写字楼、商务区和金融机构', description: '通勤集中在固定时段，午餐、会议和商务服务围绕办公人群。', signals: [signal('financialEconomy', 0.88, 0.82), signal('urbanIntensity', 0.76, 0.72), signal('techEconomy', 0.56, 0.6), signal('manufacturingEconomy', 0.28, 0.6)] },
    { label: '市场、批发和物流配送', description: '交易、装卸和配送先启动，商铺、仓库和货车构成白天的秩序。', signals: [signal('marketCulture', 0.82, 0.78), signal('transportHub', 0.74, 0.72), signal('agricultureEconomy', 0.54, 0.6), signal('financialEconomy', 0.5, 0.58), signal('resourceEconomy', 0.25, 0.58)] },
  ]),

  createQuestion('economy', 'neutral-career-environment', 'neutral-econ-career-environment', '你更习惯哪种职业环境？', [
    { label: '大型稳定企业和清晰晋升', description: '岗位职责明确，团队规模较大，职业路径能在同一行业里积累。', signals: [signal('manufacturingEconomy', 0.7, 0.7), signal('opportunity', 0.28, 0.66), signal('universityCity', 0.28, 0.58), signal('techEconomy', 0.4, 0.58)] },
    { label: '小企业、店铺和自由职业', description: '工作内容更分散，客户和协作对象经常变化，收入与经营节奏联系紧密。', signals: [signal('marketCulture', 0.78, 0.74), signal('communityLife', 0.66, 0.64), signal('financialEconomy', 0.24, 0.58), signal('opportunity', 0.58, 0.6)] },
    { label: '高校、研究所和初创团队', description: '项目、研究和产品迭代较快，学习、协作与转换方向的机会更多。', signals: [signal('universityCity', 0.86, 0.82), signal('techEconomy', 0.84, 0.8), signal('opportunity', 0.82, 0.78), signal('manufacturingEconomy', 0.3, 0.58)] },
  ]),

  createQuestion('economy', 'neutral-cost-use', 'neutral-econ-cost-use', '生活成本较低时，省下的钱你更愿意用在哪里？', [
    { label: '更大的住房和更短工时', description: '把预算换成空间与时间，日常安排可以慢一点。', signals: [signal('affordability', 0.82, 0.78), signal('slowPace', 0.68, 0.68), signal('familyFriendly', 0.58, 0.62)] },
    { label: '家庭储蓄和育儿照护', description: '优先积累安全余量，也为孩子、老人或突发情况留出保障。', signals: [signal('familyFriendly', 0.82, 0.78), signal('safety', 0.66, 0.66), signal('affordability', 0.72, 0.72)] },
    { label: '学习、旅行和个人兴趣', description: '把预算用于课程、出行、演出或器材，换取新的经历和技能。', signals: [signal('opportunity', 0.62, 0.64), signal('creativity', 0.72, 0.7), signal('cafeCulture', 0.56, 0.6)] },
  ]),

  createQuestion('dailyLife', 'neutral-food-rhythm', 'neutral-daily-food-rhythm', '工作日的一日三餐，你更常围绕哪种节奏？', [
    { label: '早餐摊、市场熟食和夜宵', description: '吃饭跟着街区人流走，早上和夜里都有固定摊店可去。', signals: [signal('breakfastCulture', 0.84, 0.8), signal('nightMarketCulture', 0.66, 0.68), signal('marketCulture', 0.72, 0.7)] },
    { label: '自己做饭和固定菜场', description: '每周采购几次，在家准备多数餐食，菜价和食材来源更重要。', signals: [signal('marketCulture', 0.78, 0.74), signal('slowPace', 0.62, 0.64), signal('cafeCulture', 0.28, 0.58), signal('breakfastCulture', 0.48, 0.58), signal('food', 0.3, 0.56)] },
    { label: '咖啡馆、轻食和固定小店', description: '白天在外解决餐食，环境安静或有插座，店铺选择相对稳定。', signals: [signal('cafeCulture', 0.86, 0.8), signal('breakfastCulture', 0.54, 0.6), signal('nightMarketCulture', 0.3, 0.58)] },
  ]),

  createQuestion('dailyLife', 'neutral-errand-mode', 'neutral-daily-errand-mode', '买菜和办事时，哪种出行组合更顺手？', [
    { label: '步行到附近市场和小店', description: '路线短，路上能顺便买菜、取药和吃饭，不需要专门安排交通。', signals: [signal('walkability', 0.84, 0.8), signal('compactUrban', 0.78, 0.74), signal('cyclingCulture', 0.38, 0.58)] },
    { label: '骑车或公交转乘', description: '接受短距离换乘，用自行车和公共交通覆盖比步行更远的范围。', signals: [signal('cyclingCulture', 0.82, 0.78), signal('transit', 0.74, 0.72), signal('walkability', 0.56, 0.6)] },
    { label: '开车集中采购和办事', description: '把多件事安排在一条车行路线上，用较大后备箱一次完成。', signals: [signal('transit', 0.26, 0.6), signal('walkability', 0.38, 0.58), signal('cyclingCulture', 0.24, 0.58), signal('affordability', 0.56, 0.6)] },
  ]),

  createQuestion('dailyLife', 'neutral-weekend-halfday', 'neutral-daily-weekend-halfday', '周末只有半天，你更常怎么安排？', [
    { label: '市场、旧街和小吃摊', description: '边走边买，顺便吃饭和看店铺，路线由街区生活决定。', signals: [signal('marketCulture', 0.82, 0.78), signal('food', 0.76, 0.74), signal('oldTownFabric', 0.72, 0.7)] },
    { label: '公园、河边或山脚', description: '把时间放在自然空间，散步、骑车或坐着看风景。', signals: [signal('natureAccess', 0.82, 0.78), signal('green', 0.72, 0.7), signal('publicSpace', 0.7, 0.68)] },
    { label: '商场、影院或室内场馆', description: '吃饭、购物和娱乐集中在同一片室内空间，天气影响更小。', signals: [signal('modernDistrict', 0.72, 0.7), signal('urbanIntensity', 0.7, 0.68), signal('publicSpace', 0.56, 0.6)] },
  ]),

  createQuestion('society', 'neutral-neighbor-distance', 'neutral-society-neighbor-distance', '搬进新社区，哪种邻里距离更让你自在？', [
    { label: '邻居常来常往，彼此熟悉', description: '见面会停下来聊天，临时借物品和互相照应很自然。', signals: [signal('communityLife', 0.86, 0.8), signal('openness', 0.74, 0.72), signal('quietness', 0.26, 0.6)] },
    { label: '固定活动和群聊维持联系', description: '通过运动、亲子或兴趣活动认识人，平时保持适度联系。', signals: [signal('communityLife', 0.72, 0.7), signal('openness', 0.68, 0.68), signal('quietness', 0.5, 0.6)] },
    { label: '礼貌问候，保留私人时间', description: '见面点头、偶尔帮忙，多数时间各过各的，社交边界清楚。', signals: [signal('quietness', 0.78, 0.74), signal('communityLife', 0.36, 0.58), signal('openness', 0.46, 0.6)] },
  ]),

  createQuestion('society', 'neutral-newcomer-route', 'neutral-society-newcomer-route', '刚搬到一座城市，你更常用哪种方式进入当地生活？', [
    { label: '同事和邻居直接带路', description: '有人介绍菜场、餐馆和办事地点，很快进入固定的生活圈。', signals: [signal('communityLife', 0.82, 0.78), signal('openness', 0.72, 0.7)] },
    { label: '社团、公开活动和兴趣小组', description: '通过运动、阅读、志愿服务或节庆认识人，关系从共同活动开始。', signals: [signal('festivalCulture', 0.62, 0.64), signal('publicSpace', 0.72, 0.68), signal('openness', 0.72, 0.7)] },
    { label: '自己逛市场、用公共服务和线上群', description: '先观察城市怎样运转，再按自己的节奏认识少数固定店主和邻居。', signals: [signal('marketCulture', 0.66, 0.66), signal('quietness', 0.58, 0.62), signal('communityLife', 0.48, 0.6)] },
  ]),

  createQuestion('governance', 'neutral-renewal-priority', 'neutral-governance-renewal-priority', '老街区更新时，你更愿意优先保留哪种公共价值？', [
    { label: '原住民、小店和可负担住房', description: '更新后仍能住人、开店和买菜，原有生活网络不被打散。', signals: [signal('affordability', 0.78, 0.74), signal('communityLife', 0.82, 0.78), signal('oldTownFabric', 0.8, 0.78)] },
    { label: '厂房、手艺和旧生产空间', description: '保留工业结构、设备与技艺，让旧生产空间进入新的公共用途。', signals: [signal('industrialHeritage', 0.84, 0.8), signal('adaptiveReuse', 0.78, 0.74), signal('greenGovernance', 0.28, 0.58)] },
    { label: '公园、步行道和河岸空间', description: '把旧街区与绿地、水岸和连续的步行网络连接起来。', signals: [signal('green', 0.82, 0.78), signal('publicSpace', 0.78, 0.74), signal('walkability', 0.72, 0.7), signal('greenGovernance', 0.82, 0.78)] },
  ]),

  createQuestion('governance', 'neutral-project-process', 'neutral-governance-project-process', '一项多年建成的公共工程，你更看重哪种推进方式？', [
    { label: '分期交付，先解决最急需求', description: '先把已经能使用的部分开放，后续工程继续推进。', signals: [signal('planningCulture', 0.76, 0.72), signal('publicSpace', 0.62, 0.62)] },
    { label: '公开预算、时间表和调整依据', description: '每个阶段都能查到花了多少钱、何时完成以及为什么改变方案。', signals: [signal('planningCulture', 0.82, 0.78), signal('greenGovernance', 0.68, 0.68)] },
    { label: '先试点，再根据使用反馈修正', description: '用小范围空间测试人流、交通和使用方式，成熟后再全面推开。', signals: [signal('planningCulture', 0.78, 0.74), signal('preservationPolicy', 0.56, 0.62), signal('greenGovernance', 0.64, 0.66)] },
  ]),

  createQuestion('networks', 'neutral-life-radius', 'neutral-networks-life-radius', '你的日常更接近哪种生活半径？', [
    { label: '本城日常，偶尔去邻近大城市', description: '工作、购物和看病多在本地完成，看展或办事时再出城。', signals: [signal('regionalHub', 0.36, 0.6), signal('transportHub', 0.28, 0.6), signal('strongIdentity', 0.78, 0.74)] },
    { label: '经常去邻近大城市工作或看展', description: '城际交通是每周生活的一部分，住处与更大的城市保持紧密联系。', signals: [signal('regionalHub', 0.82, 0.78), signal('transportHub', 0.84, 0.8), signal('transit', 0.76, 0.72)] },
    { label: '本身就是区域中心，经常接待外地人', description: '工作、医疗、教育和文化活动吸引周边人流入，车站和机场使用频繁。', signals: [signal('regionalHub', 0.92, 0.84), signal('transportHub', 0.92, 0.84), signal('internationalLinks', 0.72, 0.7)] },
  ]),

  createQuestion('networks', 'neutral-travel-frequency', 'neutral-networks-travel-frequency', '你更习惯哪种城际出行频率？', [
    { label: '每周多次往返', description: '工作、学习或家庭安排需要频繁坐高铁、城际铁路或飞机。', signals: [signal('transportHub', 0.88, 0.82), signal('transit', 0.8, 0.76), signal('internationalLinks', 0.72, 0.7)] },
    { label: '每月一两次', description: '偶尔去外地办事、看展或探亲，日常仍以本城为主。', signals: [signal('transportHub', 0.62, 0.66), signal('transit', 0.56, 0.62), signal('regionalHub', 0.62, 0.66)] },
    { label: '每季一两次，更多时间留在本城', description: '长途出行较少，生活半径集中在本地和周边乡镇。', signals: [signal('transportHub', 0.36, 0.6), signal('regionalHub', 0.42, 0.6), signal('strongIdentity', 0.72, 0.7)] },
  ]),

  createQuestion('symbols', 'neutral-postcard-scene', 'neutral-symbol-postcard-scene', '给朋友寄一张城市明信片，你更愿意选哪幅画面？', [
    { label: '高楼、桥梁和夜间灯光', description: '画面强调城市尺度、交通和夜晚的连续灯火。', signals: [signal('urbanIntensity', 0.82, 0.78), signal('modernDistrict', 0.78, 0.74), signal('strongIdentity', 0.62, 0.66)] },
    { label: '市场、旧街和早餐摊', description: '画面里有人买菜、吃饭和开店，城市通过日常被记住。', signals: [signal('marketCulture', 0.82, 0.78), signal('food', 0.72, 0.7), signal('oldTownFabric', 0.76, 0.74), signal('strongIdentity', 0.7, 0.7)] },
    { label: '山脊、水面和城市边缘', description: '画面强调自然轮廓、天气和城市与地形的关系。', signals: [signal('natureAccess', 0.82, 0.78), signal('mountain', 0.64, 0.66), signal('water', 0.64, 0.66), signal('strongIdentity', 0.72, 0.7)] },
  ]),

  createQuestion('symbols', 'neutral-pride-source', 'neutral-symbol-pride-source', '本地人介绍家乡，你更愿意听到哪种自豪来源？', [
    { label: '老厂、产品制造和手艺', description: '人们用一项产业、一道工序或一件产品解释城市怎样被建设。', signals: [signal('manufacturingEconomy', 0.78, 0.74), signal('industrialHeritage', 0.72, 0.7), signal('strongIdentity', 0.72, 0.7)] },
    { label: '旧城、古迹和长期传统', description: '人们用街区、建筑、方言和民俗讲述城市延续了多久。', signals: [signal('heritage', 0.86, 0.8), signal('oldTownFabric', 0.82, 0.78), signal('strongIdentity', 0.78, 0.74)] },
    { label: '球队、赛事和固定节庆', description: '人们用共同观看、参与和每年重复的活动建立城市认同。', signals: [signal('sportsCulture', 0.78, 0.74), signal('festivalCulture', 0.78, 0.74), signal('strongIdentity', 0.74, 0.72)] },
  ]),

  createQuestion('lifeStage', 'neutral-five-year-path', 'neutral-life-five-year-path', '未来五年，你更希望生活轨迹接近哪一种？', [
    { label: '稳定住在一处，慢慢积累熟人网络', description: '住处和工作变化不大，固定店铺、邻居和日常路线逐渐熟悉。', signals: [signal('communityLife', 0.8, 0.76), signal('slowPace', 0.68, 0.68), signal('safety', 0.64, 0.64)] },
    { label: '每隔几年换城市或街区', description: '愿意重新适应环境，把新工作、新朋友和新空间当作生活的一部分。', signals: [signal('opportunity', 0.78, 0.74), signal('openness', 0.76, 0.72), signal('urbanIntensity', 0.66, 0.66)] },
    { label: '先租住观察，再决定长期落脚', description: '保持住处和工作的灵活性，用几年时间比较不同城市的生活。', signals: [signal('affordability', 0.66, 0.66), signal('openness', 0.62, 0.64), signal('transit', 0.56, 0.6)] },
  ]),

  createQuestion('lifeStage', 'neutral-work-life-rhythm', 'neutral-life-work-life-rhythm', '工作与城市生活之间，你更希望哪种关系？', [
    { label: '短通勤、固定下班', description: '工作与住处距离近，晚上和周末能稳定留给家庭、朋友或兴趣。', signals: [signal('slowPace', 0.76, 0.72), signal('walkability', 0.7, 0.68), signal('familyFriendly', 0.68, 0.68)] },
    { label: '机会密集、较长通勤', description: '愿意把更多时间投入工作和城市资源，用更高的职业密度换取机会。', signals: [signal('opportunity', 0.86, 0.8), signal('urbanIntensity', 0.78, 0.74), signal('transit', 0.76, 0.72)] },
    { label: '远程或弹性工作，住处离中心更远', description: '工作时间和地点更灵活，愿意用自然空间或更低住房成本替代中心便利。', signals: [signal('cafeCulture', 0.7, 0.68), signal('natureAccess', 0.68, 0.66), signal('transit', 0.46, 0.6)] },
  ]),

  createQuestion('society', 'neutral-community-space-use', 'neutral-society-community-space-use', '社区公共空间，你通常怎么使用？', [
    { label: '独自阅读、散步或晒太阳', description: '找安静的长椅和树荫，待一会儿就回家，不需要持续社交。', signals: [signal('quietness', 0.82, 0.78), signal('publicSpace', 0.62, 0.64)] },
    { label: '和熟悉邻居聊天、带孩子', description: '把公共空间当作熟人见面和家庭活动的地点，使用频率较高。', signals: [signal('communityLife', 0.82, 0.78), signal('publicSpace', 0.78, 0.74), signal('familyFriendly', 0.66, 0.66)] },
    { label: '参加集体活动、运动和市集', description: '愿意加入广场舞、球赛、社区市集或兴趣小组，空间经常很热闹。', signals: [signal('communityLife', 0.76, 0.72), signal('sportsCulture', 0.72, 0.7), signal('festivalCulture', 0.58, 0.62)] },
  ]),

  createQuestion('society', 'neutral-night-route', 'neutral-society-night-route', '夜里回家，你更依赖哪种路线？', [
    { label: '沿街店铺还开着，有人走动', description: '路线穿过餐饮和便利店，结束时还能买点东西或遇到熟人。', signals: [signal('nightlife', 0.68, 0.68), signal('marketCulture', 0.56, 0.6), signal('safety', 0.72, 0.7)] },
    { label: '照明连续、道路笔直、门禁清楚', description: '路线安静但视野好，转弯少，住宅入口和门卫容易辨认。', signals: [signal('safety', 0.84, 0.78), signal('quietness', 0.58, 0.62)] },
    { label: '车站离家近，末班公交可靠', description: '公共交通结束得晚，下车后只需走很短一段路。', signals: [signal('transit', 0.82, 0.78), signal('walkability', 0.66, 0.66), signal('safety', 0.72, 0.7)] },
  ]),
  createQuestion('geography', 'neutral-island-daily', 'neutral-island-daily', '如果城市与水的关系不同，你更愿意把日常放在哪种水岸？', [
    { label: '岛屿或半岛上，轮渡和桥梁是日常', description: '出岛、进岛有固定路线，海风和码头构成每天的生活背景。', signals: [signal('island', 0.88, 0.82), signal('coastal', 0.82, 0.78), signal('waterfrontLife', 0.8, 0.76)] },
    { label: '大陆海岸，海湾和近岸小岛在周末出现', description: '平时生活在连续海岸城市，周末可以坐船去附近岛屿。', signals: [signal('island', 0.55, 0.62), signal('coastal', 0.82, 0.78), signal('tourismEconomy', 0.58, 0.6)] },
    { label: '内陆城市，河流和湖泊承担水岸生活', description: '日常水景来自河道、湖岸或人工水面，不需要依赖海洋。', signals: [signal('island', 0.2, 0.62), signal('water', 0.8, 0.76), signal('lake', 0.62, 0.64)] },
  ]),

  createQuestion('dailyLife', 'neutral-main-street', 'neutral-main-street', '城市主街的店铺组合，你更希望接近哪一种？', [
    { label: '连续的小店、早餐铺和修理铺', description: '店铺尺度小、营业时间长，居民可以边走边办事。', signals: [signal('marketCulture', 0.8, 0.76), signal('breakfastCulture', 0.72, 0.7), signal('communityLife', 0.68, 0.66)] },
    { label: '连锁商场、影院和统一样式的商业街', description: '购物、餐饮和娱乐集中管理，停车和室内空间更充足。', signals: [signal('modernDistrict', 0.82, 0.78), signal('urbanIntensity', 0.72, 0.7), signal('marketCulture', 0.42, 0.6)] },
    { label: '市场、货车和批发店铺混在街边', description: '交易和物流是主街的主要功能，店铺服务周边商户和居民。', signals: [signal('marketCulture', 0.78, 0.74), signal('transportHub', 0.74, 0.7), signal('agricultureEconomy', 0.58, 0.62)] },
  ]),

  createQuestion('culture', 'neutral-sports-arts', 'neutral-sports-arts', '城市的公共文化时间，你更愿意投入哪一类活动？', [
    { label: '球赛、跑步、骑行和大众运动', description: '活动以身体参与和固定赛程为主，社区队伍和公共场地很重要。', signals: [signal('sportsCulture', 0.86, 0.8), signal('publicSpace', 0.7, 0.68), signal('cyclingCulture', 0.56, 0.6)] },
    { label: '剧院、音乐节和当代艺术展', description: '活动以观看、聆听和讨论为主，城市里持续出现新的演出与展览。', signals: [signal('performingArts', 0.86, 0.8), signal('indieCulture', 0.7, 0.68), signal('creativity', 0.72, 0.7)] },
    { label: '庙会、地方戏和社区节庆', description: '活动带地方传统和熟人参与，节庆与街区、宗族或行业记忆相连。', signals: [signal('festivalCulture', 0.86, 0.8), signal('religiousHeritage', 0.62, 0.64), signal('communityLife', 0.72, 0.7)] },
  ]),

  createQuestion('economy', 'neutral-port-jobs', 'neutral-port-jobs', '如果城市临水且有港口或码头，你更希望哪类工作留在岸边？', [
    { label: '航运、仓储和维修岗位', description: '码头保持生产功能，港口技术、物流和贸易岗位持续存在。', signals: [signal('portEconomy', 0.88, 0.82), signal('transportHub', 0.78, 0.74), signal('manufacturingEconomy', 0.62, 0.64)] },
    { label: '鱼市、餐饮和滨水零售岗位', description: '岸边以市场、餐馆和小型服务业为主，居民与游客共享空间。', signals: [signal('portEconomy', 0.7, 0.7), signal('waterfrontLife', 0.8, 0.76), signal('marketCulture', 0.72, 0.7)] },
    { label: '港航管理、研发和商务岗位', description: '港口继续运转，但岸边更多出现办公、设计和技术服务。', signals: [signal('portEconomy', 0.74, 0.72), signal('techEconomy', 0.76, 0.72), signal('financialEconomy', 0.56, 0.6)] },
  ]),

  createQuestion('history', 'neutral-religious-or-secular', 'neutral-religious-or-secular', '城市的年度公共记忆，你更希望由哪类场所承载？', [
    { label: '寺庙、祠堂和宗教节庆', description: '仪式、巡游和社区互助围绕长期存在的信仰空间展开。', signals: [signal('religiousHeritage', 0.88, 0.82), signal('festivalCulture', 0.76, 0.72), signal('heritage', 0.7, 0.68)] },
    { label: '剧院、体育场和城市纪念活动', description: '演出、比赛和公共仪式在城市级场馆与广场举行。', signals: [signal('performingArts', 0.76, 0.72), signal('sportsCulture', 0.74, 0.7), signal('publicSpace', 0.7, 0.68)] },
    { label: '市场、行业节和社区共同活动', description: '记忆来自交易、生产和居民共同组织的市集与节庆。', signals: [signal('marketCulture', 0.82, 0.78), signal('festivalCulture', 0.7, 0.68), signal('communityLife', 0.74, 0.7)] },
  ]),

  createQuestion('economy', 'neutral-education-economy', 'neutral-education-economy', '教育、研究和产业之间，你更希望城市形成哪种组合？', [
    { label: '大学和研究所带动新产业与创业', description: '毕业生、实验室和初创团队留在本地，知识活动转化为新工作。', signals: [signal('universityCity', 0.86, 0.8), signal('techEconomy', 0.84, 0.8), signal('opportunity', 0.76, 0.72)] },
    { label: '职业教育与制造业共同培养技术岗位', description: '学校、工厂和产业园区共同培养技术岗位，职业路径相对稳定。', signals: [signal('manufacturingEconomy', 0.82, 0.78), signal('universityCity', 0.5, 0.6), signal('opportunity', 0.62, 0.64)] },
    { label: '教育、医疗和公共服务构成主要就业', description: '城市以学校、医院、行政与社区服务为稳定支柱，生活节奏较可预期。', signals: [signal('universityCity', 0.66, 0.66), signal('familyFriendly', 0.7, 0.68), signal('safety', 0.7, 0.68)] },
  ]),

  createQuestion('climate', 'neutral-spring-weather', 'neutral-spring-weather', '春天最理想的一周，你更希望天气带来什么？', [
    { label: '花开、晴天和适合长时间散步的温度', description: '白天气温稳定，公园和街边花木进入最好的观赏期。', signals: [signal('sunshine', 0.8, 0.76), signal('warmth', 0.66, 0.66), signal('seasonality', 0.62, 0.64)] },
    { label: '细雨和潮气让城市慢慢变绿', description: '雨断断续续，植物和河湖水位明显回升，空气湿润。', signals: [signal('humidity', 0.82, 0.78), signal('seasonality', 0.72, 0.7), signal('green', 0.72, 0.68)] },
    { label: '风大、空气干，天空长时间清透', description: '春天以强风和干燥为主，晴天多，雨具使用较少。', signals: [signal('sunshine', 0.76, 0.72), signal('humidity', 0.26, 0.64), signal('seasonality', 0.66, 0.66)] },
  ]),
  createQuestion('society', 'neutral-city-soundscape', 'neutral-city-soundscape', '城市的日常背景声，你更希望接近哪一种？', [
    { label: '市场吆喝、早餐摊和店铺开门声', description: '声音来自人的活动和街边交易，城市很早就开始运转。', signals: [signal('marketCulture', 0.8, 0.76), signal('communityLife', 0.7, 0.68), signal('breakfastCulture', 0.62, 0.62)] },
    { label: '车流、公交报站和连续通勤声', description: '声音来自道路和交通系统，城市以稳定、可预测的流动为主。', signals: [signal('transit', 0.8, 0.76), signal('urbanIntensity', 0.72, 0.7), signal('transportHub', 0.62, 0.62)] },
    { label: '风声、水声、鸟鸣和偶尔的自行车铃', description: '城市背景较安静，自然和慢速出行更容易被听见。', signals: [signal('quietness', 0.82, 0.78), signal('natureAccess', 0.72, 0.7), signal('cyclingCulture', 0.56, 0.6)] },
  ]),

  createQuestion('urbanForm', 'neutral-transit-style', 'neutral-urban-transit-style', '日常通勤时，你更希望城市的公共交通以什么为主？', [
    { label: '高频地铁和密集站点', description: '出门后很快能进站，换乘多但班次稳定，城市尺度较大。', signals: [signal('transit', 0.86, 0.8), signal('urbanIntensity', 0.8, 0.76), signal('gridStreet', 0.62, 0.64)] },
    { label: '地面公交和连续公交专用道', description: '沿街上下车，路线贴近社区和市场，城市生活更容易被看见。', signals: [signal('transit', 0.8, 0.76), signal('walkability', 0.7, 0.68), signal('marketCulture', 0.56, 0.6)] },
    { label: '城际铁路和市域列车连接周边城镇', description: '日常通勤跨越多个城镇，车站和换乘节点决定生活半径。', signals: [signal('transit', 0.76, 0.72), signal('transportHub', 0.82, 0.78), signal('regionalHub', 0.72, 0.7)] },
  ]),

  createQuestion('geography', 'neutral-green-structure', 'neutral-geo-green-structure', '城市里的绿色空间，你更希望以哪种方式出现？', [
    { label: '街边树荫、小公园和连续绿道', description: '绿色分布在日常路线旁边，走路、骑车和买菜时都能遇到。', signals: [signal('green', 0.82, 0.78), signal('walkability', 0.72, 0.7), signal('publicSpace', 0.7, 0.68)] },
    { label: '城市边缘的大公园和山水景区', description: '平时生活在紧凑城区，周末集中去大块自然空间。', signals: [signal('natureAccess', 0.84, 0.8), signal('green', 0.72, 0.7), signal('tourismEconomy', 0.58, 0.6)] },
    { label: '河湖、湿地和城市水系组成的蓝绿网络', description: '绿色沿水面展开，桥、步道和亲水空间成为主要公共空间。', signals: [signal('waterfrontLife', 0.82, 0.78), signal('water', 0.76, 0.72), signal('green', 0.7, 0.68)] },
  ]),

  createQuestion('symbols', 'neutral-food-identity', 'neutral-symbol-food-identity', '如果食物成为城市名片，你更希望它以哪种方式被记住？', [
    { label: '早餐、小吃和固定的街头吃法', description: '人们按时间和路线去吃，食物与市场、通勤和街区生活连在一起。', signals: [signal('food', 0.86, 0.8), signal('breakfastCulture', 0.78, 0.74), signal('marketCulture', 0.7, 0.68)] },
    { label: '地方物产、季节食材和家庭做法', description: '食物来自周边农田、水域和长期保存手艺，季节变化清楚。', signals: [signal('food', 0.8, 0.76), signal('agricultureEconomy', 0.72, 0.7), signal('heritage', 0.58, 0.6)] },
    { label: '餐馆、夜市和不断更新的外食选择', description: '城市以密集餐饮和夜间营业形成吸引力，选择多、更新快。', signals: [signal('food', 0.82, 0.78), signal('nightMarketCulture', 0.74, 0.7), signal('nightlife', 0.66, 0.66)] },
  ]),

  createQuestion('architecture', 'neutral-artisan-quarter', 'neutral-arch-artisan-quarter', '城市想把一门传统手艺留在日常里，你更希望它发生在哪里？', [
    { label: '旧街作坊，前店后坊继续营业', description: '手艺人在临街空间制作和售卖，游客与居民都能看到过程。', signals: [signal('traditionalArchitecture', 0.76, 0.72), signal('oldTownFabric', 0.78, 0.74), signal('tourismEconomy', 0.58, 0.6)] },
    { label: '旧厂房改造的共同工坊和展销空间', description: '多门手艺共享设备、展台和培训空间，生产与参观同时进行。', signals: [signal('industrialHeritage', 0.74, 0.7), signal('adaptiveReuse', 0.82, 0.78), signal('creativity', 0.68, 0.66)] },
    { label: '新建片区里的设计园区和品牌工作室', description: '传统技艺与现代设计、零售和数字制作结合，空间更规整。', signals: [signal('modernDistrict', 0.78, 0.74), signal('creativity', 0.76, 0.72), signal('traditionalArchitecture', 0.42, 0.6)] },
  ]),

  createQuestion('lifeStage', 'neutral-neighborhood-care', 'neutral-life-neighborhood-care', '长期生活时，你更希望社区提供哪种日常支持？', [
    { label: '学校、托育和儿童活动空间', description: '家庭日常围绕接送、临时照护和孩子的活动半径安排。', signals: [signal('familyFriendly', 0.84, 0.8), signal('publicSpace', 0.68, 0.66), signal('walkability', 0.66, 0.64)] },
    { label: '诊所、药房和老人照护服务', description: '日常健康服务和照护网络在附近，家庭成员更容易互相支持。', signals: [signal('safety', 0.76, 0.72), signal('walkability', 0.72, 0.7), signal('familyFriendly', 0.7, 0.68)] },
    { label: '运动场、兴趣小组和邻里活动室', description: '社区支持更多来自共同活动、身体锻炼和熟人网络。', signals: [signal('communityLife', 0.8, 0.76), signal('sportsCulture', 0.7, 0.68), signal('publicSpace', 0.72, 0.7)] },
  ]),

  { ...createQuestion('dailyLife', 'neutral-county-morning', 'local-neutral-county-morning', '县城的早晨，你更希望从哪种日常开始？', [
    { label: '菜市场和早餐摊先热闹起来', description: '买菜、吃早饭和熟人打招呼集中在同一条街，生活很早开始。', signals: [signal('marketCulture', 0.84, 0.8), signal('breakfastCulture', 0.8, 0.76), signal('communityLife', 0.72, 0.7)] },
    { label: '公交站、学校和企业门口出现通勤人流', description: '早晨由上班上学和公共交通组织，路线清楚，时间较集中。', signals: [signal('transit', 0.78, 0.74), signal('manufacturingEconomy', 0.62, 0.62), signal('opportunity', 0.6, 0.62)] },
    { label: '河边、公园和广场先出现锻炼的人', description: '早晨以散步、锻炼和户外活动为主，城市慢慢进入白天。', signals: [signal('publicSpace', 0.78, 0.74), signal('natureAccess', 0.68, 0.66), signal('sportsCulture', 0.66, 0.64)] },
  ]), scopes: ['cn-county'] },

  { ...createQuestion('urbanForm', 'neutral-county-travel', 'local-neutral-county-travel', '在县城里办几件分散的小事，你更希望怎样出行？', [
    { label: '步行穿过几条街，一次办完', description: '市场、药店和办事窗口集中在步行范围，路线短但会经过多个街口。', signals: [signal('walkability', 0.84, 0.8), signal('compactUrban', 0.82, 0.78), signal('marketCulture', 0.64, 0.64)] },
    { label: '骑电动车或自行车沿主路往返', description: '住处到市场、学校和单位有一定距离，两轮车比步行更省时间。', signals: [signal('cyclingCulture', 0.82, 0.78), signal('compactUrban', 0.64, 0.64), signal('walkability', 0.6, 0.62)] },
    { label: '坐公交或班车串联几个片区', description: '办事点分布在县城不同方向，公共交通和固定班次更省力。', signals: [signal('transit', 0.8, 0.76), signal('transportHub', 0.62, 0.62), signal('regionalHub', 0.55, 0.6)] },
  ]), scopes: ['cn-county'] },
];
