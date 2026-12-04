import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 高信息量补充题：围绕日常取舍，不重复普通偏好量表。
export const highInformationQuestions: Question[] = [
  createQuestion('geography', 'hi-valley-basin', 'high-geo-valley-basin', '从住处去办事或买菜，你更愿意经过哪些路段？', [
    { label: '沿河谷的平路直走', description: '两侧有水面和桥，路线省力，沿街店铺连续。', signals: [signal('water', 0.78, 0.8), signal('riverDelta', 0.74, 0.55)] },
    { label: '顺着山坡和台阶上下', description: '家附近有高差，走路会喘，但能俯看一层层屋顶。', signals: [signal('hillTown', 0.88, 0.85), signal('mountain', 0.72, 0.65)] },
    { label: '穿过平整的田地再进街', description: '先经过菜地、果园或村口，最后才进入连续商铺。', signals: [signal('agricultureEconomy', 0.82, 0.72), signal('openness', 0.74, 0.5)] },
  ]),
  createQuestion('geography', 'hi-water-daily', 'high-geo-water-daily', '住处附近有水面时，哪些使用方式会让你觉得这里更像日常？', [
    { label: '傍晚沿岸散步、坐着聊天', description: '水边有长椅、树荫和连续步道，附近居民每天都会来。', signals: [signal('waterfrontLife', 0.9, 0.85), signal('publicSpace', 0.76, 0.65)] },
    { label: '周末骑车穿过湿地和芦苇', description: '水岸保留自然边缘，路线更长，能看到鸟和季节性水洼。', signals: [signal('lake', 0.7, 0.65), signal('natureAccess', 0.86, 0.78), signal('cyclingCulture', 0.72, 0.65)] },
    { label: '从桥上穿过水面去上班', description: '水面是每天通勤必须经过的城市结构，而不是周末景点。', signals: [signal('water', 0.84, 0.75), signal('transit', 0.7, 0.6), signal('urbanIntensity', 0.72, 0.55)] },
  ]),
  createQuestion('climate', 'hi-winter-heat', 'high-climate-winter-heat', '冬季在室内生活时，你更适应哪些状态？', [
    { label: '暖气稳定，回家就能穿薄衣', description: '室外很冷，但室内温度和热水稳定，冬天生活有明确边界。', signals: [signal('seasonality', 0.88, 0.8), signal('warmth', 0.28, 0.65)] },
    { label: '湿冷，衣物和墙角容易返潮', description: '温度不算极低，但潮气让室内也需要厚衣，晾衣较慢。', signals: [signal('humidity', 0.9, 0.82), signal('seasonality', 0.65, 0.6)] },
    { label: '干冷，嘴唇和皮肤容易裂', description: '晴天多、空气干，室内常备加湿器，但衣物干得快。', signals: [signal('humidity', 0.18, 0.8), signal('sunshine', 0.75, 0.55), signal('warmth', 0.3, 0.55)] },
  ]),
  createQuestion('climate', 'hi-rain-schedule', 'high-climate-rain-schedule', '你更希望降雨以哪些方式进入一年？', [
    { label: '固定雨季，连续下很多天', description: '每年有一段时间雨很集中，空气湿润，河流和植被明显变化。', signals: [signal('humidity', 0.88, 0.82), signal('water', 0.76, 0.62), signal('seasonality', 0.68, 0.6)] },
    { label: '午后阵雨，来得快去得快', description: '雨势短促，地面很快恢复干燥，日常安排不需要长期避雨。', signals: [signal('humidity', 0.58, 0.58), signal('sunshine', 0.72, 0.6), signal('publicSpace', 0.58, 0.45)] },
    { label: '全年少雨，偶尔一场就很重要', description: '晴天是常态，雨后空气和街景会有明显变化。', signals: [signal('desert', 0.82, 0.75), signal('sunshine', 0.9, 0.78), signal('humidity', 0.2, 0.7)] },
  ]),
  createQuestion('urbanForm', 'hi-street-pattern', 'high-urban-street-pattern', '你在城里走路时，更喜欢哪些街区形态？', [
    { label: '方正路口，转弯容易辨认', description: '主街横平竖直，街区边界清楚，走错也能靠方向感找回来。', signals: [signal('gridStreet', 0.88, 0.8), signal('walkability', 0.78, 0.65)] },
    { label: '顺着地势弯曲的旧街', description: '路边院落和巷口不断变化，路线不是最短，但更有探索感。', signals: [signal('organicStreet', 0.88, 0.8), signal('oldTownFabric', 0.74, 0.65)] },
    { label: '宽路加成片新社区', description: '路面宽、建筑新，生活服务集中在几个大入口里。', signals: [signal('modernDistrict', 0.82, 0.75), signal('gridStreet', 0.62, 0.5), signal('urbanIntensity', 0.58, 0.5)] },
  ]),
  createQuestion('urbanForm', 'hi-old-new-mix', 'high-urban-old-new-mix', '你更愿意把日常生活放在哪类街区？', [
    { label: '旧街、市场和修修补补的小店', description: '建筑不一定整齐，但转角有熟悉的手艺人和低成本服务。', signals: [signal('oldTownFabric', 0.88, 0.8), signal('marketCulture', 0.82, 0.72), signal('walkability', 0.7, 0.6)] },
    { label: '新商场、连锁店和宽阔人行道', description: '空间整洁、停车方便，日常消费和娱乐集中在一处。', signals: [signal('modernDistrict', 0.86, 0.78), signal('urbanIntensity', 0.78, 0.65), signal('publicSpace', 0.6, 0.5)] },
    { label: '老住宅和新公共空间挨着', description: '旧楼之间有新公园、书店或社区中心，生活不是单一风格。', signals: [signal('adaptiveReuse', 0.8, 0.7), signal('publicSpace', 0.78, 0.68), signal('oldTownFabric', 0.62, 0.55)] },
  ]),
  createQuestion('architecture', 'hi-covered-walk', 'high-arch-covered-walk', '下雨或烈日下出门，你希望街道提供哪些连续的遮蔽？', [
    { label: '沿街连续的骑楼或拱廊', description: '不用打伞也能走过一整段商业街，店面和人行道连在一起。', signals: [signal('arcadeArchitecture', 0.9, 0.85), signal('walkability', 0.74, 0.65)] },
    { label: '有顶棚的现代商业连廊', description: '连廊连接商场、车站和办公楼，路线更像室内步行系统。', signals: [signal('modernDistrict', 0.78, 0.68), signal('publicSpace', 0.62, 0.55), signal('walkability', 0.7, 0.6)] },
    { label: '树荫和沿街小檐就够了', description: '不追求完整遮蔽，路边有树、雨棚和可以临时躲雨的店面。', signals: [signal('green', 0.8, 0.7), signal('organicStreet', 0.62, 0.55), signal('walkability', 0.6, 0.5)] },
  ]),
  createQuestion('architecture', 'hi-industrial-memory', 'high-arch-industrial-memory', '旧厂房或矿区在你的日常城市里，更适合变成哪些地方？', [
    { label: '创意园、展览和咖啡空间', description: '保留一部分机器、砖墙和厂房尺度，同时加入新的公共活动。', signals: [signal('industrialHeritage', 0.88, 0.82), signal('adaptiveReuse', 0.86, 0.78), signal('creativity', 0.7, 0.6)] },
    { label: '社区市场、体育和亲子空间', description: '老建筑不再只属于游客，而是被附近居民日常使用。', signals: [signal('industrialHeritage', 0.74, 0.65), signal('communityLife', 0.82, 0.72), signal('publicSpace', 0.66, 0.55)] },
    { label: '拆掉后做新住宅和商业', description: '更看重新的居住条件和交通效率，不需要保留太多旧结构。', signals: [signal('modernDistrict', 0.8, 0.72), signal('industrialHeritage', 0.2, 0.65), signal('urbanIntensity', 0.62, 0.5)] },
  ]),
  createQuestion('history', 'hi-history-layers', 'high-history-layers', '你希望走路时能看到哪些历史层次？', [
    { label: '城门、老街和旧县衙', description: '不同年代的街道轮廓仍在，走路能感到城是怎么长出来的。', signals: [signal('heritage', 0.9, 0.82), signal('oldTownFabric', 0.86, 0.78), signal('preservationPolicy', 0.65, 0.55)] },
    { label: '铁路、厂房和工人住宅', description: '近现代工业留下的线路、仓库和宿舍仍参与城市生活。', signals: [signal('industrialHeritage', 0.9, 0.82), signal('adaptiveReuse', 0.68, 0.6), signal('heritage', 0.62, 0.5)] },
    { label: '移民、会馆和多种信仰的痕迹', description: '城市记忆来自不同来路的人，街巷里有多种生活方式并存。', signals: [signal('diversity', 0.84, 0.78), signal('heritage', 0.76, 0.68), signal('openness', 0.7, 0.62)] },
  ]),
  createQuestion('history', 'hi-history-reuse', 'high-history-reuse', '历史建筑挡住新的生活需求时，你更支持哪种处理？', [
    { label: '尽量保留并改成新用途', description: '结构能保住就保留，内部再改造成商店、学校或社区空间。', signals: [signal('adaptiveReuse', 0.9, 0.82), signal('preservationPolicy', 0.82, 0.74), signal('heritage', 0.72, 0.65)] },
    { label: '保留最关键的立面或街区', description: '不求完整保留，但让新建筑继续回应原来的尺度和记忆。', signals: [signal('preservationPolicy', 0.72, 0.7), signal('oldTownFabric', 0.76, 0.68), signal('modernDistrict', 0.52, 0.48)] },
    { label: '安全和效率优先，可以整体更新', description: '只要新空间更安全、更方便，旧建筑可以大部分让位。', signals: [signal('modernDistrict', 0.86, 0.78), signal('preservationPolicy', 0.2, 0.72), signal('safety', 0.62, 0.5)] },
  ]),
  createQuestion('culture', 'hi-museum-festival', 'high-culture-museum-festival', '周末更愿意把时间交给哪些文化活动？', [
    { label: '在博物馆或美术馆待半天', description: '看展、听讲解，再在附近书店或咖啡馆坐一会儿。', signals: [signal('museumScene', 0.9, 0.82), signal('cafeCulture', 0.68, 0.6), signal('walkability', 0.58, 0.5)] },
    { label: '参加街头节庆和庙会', description: '街区临时变成舞台和市集，音乐、食物与人流混在一起。', signals: [signal('festivalCulture', 0.9, 0.82), signal('publicSpace', 0.76, 0.68), signal('food', 0.68, 0.6)] },
    { label: '看一场小剧场或独立演出', description: '场地不大，观众和表演者距离近，结束后还能在附近继续聊天。', signals: [signal('performingArts', 0.84, 0.78), signal('indieCulture', 0.82, 0.74), signal('nightlife', 0.55, 0.5)] },
  ]),
  createQuestion('culture', 'hi-tea-cafe', 'high-culture-tea-cafe', '你和朋友想坐一下午时，更愿意去哪些地方？', [
    { label: '老茶馆，声音杂但可以坐很久', description: '桌椅简单，茶可以续水，邻桌聊天和下棋是背景声。', signals: [signal('teaCulture', 0.9, 0.82), signal('slowPace', 0.76, 0.7), signal('communityLife', 0.62, 0.52)] },
    { label: '有插座和长桌的咖啡馆', description: '适合带电脑、看书或安静聊天，空间更像日常工作的延伸。', signals: [signal('cafeCulture', 0.9, 0.82), signal('walkability', 0.6, 0.52), signal('creativity', 0.58, 0.5)] },
    { label: '街边小店，喝完就走', description: '不需要专门坐很久，买一杯饮料后继续逛街或办事。', signals: [signal('cafeCulture', 0.55, 0.55), signal('marketCulture', 0.72, 0.62), signal('creativity', 0.25, 0.5), signal('slowPace', 0.34, 0.55)] },
  ]),
  createQuestion('economy', 'hi-port-factory', 'high-econ-port-factory', '如果你的城市主要靠港口和工厂运转，你更愿意接受哪些日常？', [
    { label: '港口、货站和外贸岗位多', description: '城市节奏跟船期和货物走，街头能看到货车、仓库和报关服务。', signals: [signal('portEconomy', 0.9, 0.82), signal('manufacturingEconomy', 0.68, 0.6), signal('regionalHub', 0.62, 0.55)] },
    { label: '大型工厂和产业园区集中', description: '上下班有明显班次，生活区围绕工厂、宿舍和配套商业展开。', signals: [signal('manufacturingEconomy', 0.9, 0.82), signal('industrialHeritage', 0.58, 0.5), signal('opportunity', 0.7, 0.6)] },
    { label: '我更希望工作和生活分开', description: '不愿意让港口或工厂成为每天最显眼的城市背景。', signals: [signal('portEconomy', 0.22, 0.7), signal('manufacturingEconomy', 0.25, 0.7), signal('quietness', 0.74, 0.6)] },
  ]),
  createQuestion('economy', 'hi-resource-tech', 'high-econ-resource-tech', '你更愿意看到哪类专业工作成为城市的主要机会？', [
    { label: '矿产、能源和重工业', description: '工作与资源、设备和大型企业紧密相关，收入和生活节奏受行业周期影响。', signals: [signal('resourceEconomy', 0.9, 0.82), signal('manufacturingEconomy', 0.72, 0.65), signal('opportunity', 0.62, 0.55)] },
    { label: '软件、电子和研发岗位', description: '园区、实验室和年轻技术公司较多，工作方式更接近办公室和项目制。', signals: [signal('techEconomy', 0.9, 0.82), signal('universityCity', 0.65, 0.6), signal('openness', 0.62, 0.55)] },
    { label: '旅游、农业和本地小店', description: '就业更依赖服务业、农产品和季节性客流，城市尺度通常更轻。', signals: [signal('tourismEconomy', 0.78, 0.72), signal('agricultureEconomy', 0.76, 0.68), signal('slowPace', 0.58, 0.5)] },
  ]),
  createQuestion('dailyLife', 'hi-breakfast-night', 'high-life-breakfast-night', '哪些吃饭方式更符合你理想中的日常？', [
    { label: '早上在街边站着吃热早餐', description: '摊位密集、出餐快，吃完就能赶去上班或办事。', signals: [signal('breakfastCulture', 0.9, 0.82), signal('marketCulture', 0.64, 0.55), signal('walkability', 0.58, 0.5)] },
    { label: '晚上约朋友吃夜市和小摊', description: '夜里街道仍热闹，食物选择多，吃饭和闲逛连在一起。', signals: [signal('nightMarketCulture', 0.9, 0.82), signal('food', 0.82, 0.72), signal('nightlife', 0.7, 0.62)] },
    { label: '在家做饭，偶尔去固定小店', description: '更重视安静和规律，不需要每天被餐饮街包围。', signals: [signal('breakfastCulture', 0.35, 0.6), signal('nightMarketCulture', 0.25, 0.65), signal('quietness', 0.76, 0.65)] },
  ]),
  createQuestion('dailyLife', 'hi-market-cafe', 'high-life-market-cafe', '买菜和日常消费，你更希望城市保留哪些方式？', [
    { label: '早市、菜场和熟食摊', description: '可以买到当季本地食物，摊主和顾客之间能认得出彼此。', signals: [signal('marketCulture', 0.9, 0.82), signal('food', 0.72, 0.65), signal('communityLife', 0.62, 0.55)] },
    { label: '社区超市和连锁店', description: '营业时间长、品类稳定，不需要每天赶早市。', signals: [signal('marketCulture', 0.38, 0.6), signal('urbanIntensity', 0.62, 0.52), signal('familyFriendly', 0.6, 0.5)] },
    { label: '小店、咖啡馆和周末市集', description: '消费空间更松散，逛店和见朋友比单纯买东西重要。', signals: [signal('cafeCulture', 0.78, 0.7), signal('marketCulture', 0.66, 0.58), signal('creativity', 0.62, 0.55)] },
  ]),
  createQuestion('society', 'hi-newcomer', 'high-society-newcomer', '如果你刚搬到一个地方，哪些信号会让你觉得容易融入？', [
    { label: '街上能听到多种口音', description: '外来人口和本地人混杂，办事和购物不需要先学会一种圈子的规则。', signals: [signal('diversity', 0.9, 0.82), signal('openness', 0.84, 0.76), signal('urbanIntensity', 0.58, 0.5)] },
    { label: '邻里很快会打招呼和帮忙', description: '社区尺度小，熟人关系稳定，但新来的人需要主动进入。', signals: [signal('communityLife', 0.9, 0.82), signal('safety', 0.74, 0.65), signal('slowPace', 0.58, 0.5)] },
    { label: '大家各过各的，不太打听', description: '边界清楚、私人空间大，不需要和邻居建立太多日常联系。', signals: [signal('openness', 0.72, 0.65), signal('communityLife', 0.28, 0.7), signal('quietness', 0.68, 0.58)] },
  ]),
  createQuestion('society', 'hi-family-cost', 'high-society-family-cost', '如果考虑长期家庭生活，哪些条件会优先影响你的选择？', [
    { label: '住房压力小，日常开销可控', description: '房租或房价不会把大部分收入锁死，家庭有更稳定的余地。', signals: [signal('affordability', 0.9, 0.82), signal('familyFriendly', 0.7, 0.62), signal('safety', 0.58, 0.5)] },
    { label: '学校、医院和公园离得近', description: '带孩子和照顾老人比较方便，日常不需要长距离跨城。', signals: [signal('familyFriendly', 0.9, 0.82), signal('publicSpace', 0.7, 0.62), signal('walkability', 0.62, 0.55)] },
    { label: '机会和收入比成本更重要', description: '愿意承担更高的生活成本，换取更多工作和教育资源。', signals: [signal('opportunity', 0.86, 0.78), signal('universityCity', 0.62, 0.55), signal('affordability', 0.3, 0.72)] },
  ]),
  createQuestion('governance', 'hi-green-plan', 'high-gov-green-plan', '你更希望城市怎样处理河流、公园和新建设？', [
    { label: '保留连续绿道和自然岸线', description: '城市愿意为生态和步行空间让出一部分建设用地。', signals: [signal('greenGovernance', 0.9, 0.82), signal('green', 0.82, 0.72), signal('natureAccess', 0.7, 0.62)] },
    { label: '先把道路和公共设施建好', description: '更看重通勤、排水和学校医院等基础设施的效率。', signals: [signal('planningCulture', 0.82, 0.72), signal('transit', 0.68, 0.6), signal('greenGovernance', 0.35, 0.55)] },
    { label: '新老片区混合更新', description: '不一次性大拆大建，而是逐年修补街区、交通和公共空间。', signals: [signal('adaptiveReuse', 0.78, 0.7), signal('planningCulture', 0.7, 0.62), signal('preservationPolicy', 0.58, 0.5)] },
  ]),
  createQuestion('governance', 'hi-river-flood', 'high-gov-river-flood', '如果城市有季节性洪水风险，你更认可哪些应对方式？', [
    { label: '留出湿地和滞洪空间', description: '不把所有河岸都建成硬堤和楼盘，给水留出缓冲。', signals: [signal('greenGovernance', 0.86, 0.78), signal('water', 0.72, 0.65), signal('planningCulture', 0.72, 0.62)] },
    { label: '加高堤坝和排水泵站', description: '用工程设施保护已经建成的城区，保持现有生活密度。', signals: [signal('planningCulture', 0.82, 0.75), signal('safety', 0.76, 0.68), signal('greenGovernance', 0.35, 0.55)] },
    { label: '限制低洼地新建住宅', description: '宁可少一些可建设用地，也不让高风险区域继续扩张。', signals: [signal('greenGovernance', 0.78, 0.7), signal('safety', 0.72, 0.65), signal('modernDistrict', 0.3, 0.55)] },
  ]),
  createQuestion('symbols', 'hi-local-festival', 'high-symbol-local-festival', '你希望一座城市的年度活动更接近哪些样子？', [
    { label: '本地节庆把街道重新占满', description: '居民自己参与，摊位、表演和仪式与地方记忆有关。', signals: [signal('festivalCulture', 0.9, 0.82), signal('strongIdentity', 0.82, 0.75), signal('communityLife', 0.68, 0.6)] },
    { label: '体育赛事或音乐节吸引外地人', description: '活动规模更大，城市会因为赛事和演出被外部看见。', signals: [signal('sportsCulture', 0.8, 0.72), signal('performingArts', 0.7, 0.62), signal('internationalLinks', 0.6, 0.55)] },
    { label: '我更看重日常小规模活动', description: '比起大型节庆，更喜欢周末市集、社区演出和固定的小型聚会。', signals: [signal('marketCulture', 0.74, 0.65), signal('communityLife', 0.78, 0.7), signal('festivalCulture', 0.35, 0.58)] },
  ]),
  createQuestion('symbols', 'hi-landmark-memory', 'high-symbol-landmark-memory', '你希望城市最具辨识度的地标承担什么作用？', [
    { label: '成为每天都会经过的生活节点', description: '它可能是老桥、市场或车站，不只为游客存在。', signals: [signal('strongIdentity', 0.82, 0.75), signal('communityLife', 0.72, 0.65), signal('heritage', 0.64, 0.55)] },
    { label: '成为城市对外的文化名片', description: '有清晰的形象、故事和可参观的空间，能代表城市被记住。', signals: [signal('strongIdentity', 0.9, 0.82), signal('tourismEconomy', 0.72, 0.65), signal('museumScene', 0.6, 0.52)] },
    { label: '我更希望地标是自然景观', description: '山、河、湖或海岸比建筑更能让你记住一座城市。', signals: [signal('natureAccess', 0.86, 0.78), signal('water', 0.7, 0.62), signal('strongIdentity', 0.62, 0.55)] },
  ]),
  createQuestion('networks', 'hi-rail-air', 'high-network-rail-air', '出差和探亲时，哪些交通条件对你最重要？', [
    { label: '高铁站离城区不远', description: '周末或工作日都能较快去周边城市，不需要提前很久去机场。', signals: [signal('transportHub', 0.9, 0.82), signal('regionalHub', 0.76, 0.68), signal('transit', 0.7, 0.62)] },
    { label: '有机场，能直飞更多地方', description: '远距离出行更省时间，城市与外部市场的连接更强。', signals: [signal('transportHub', 0.82, 0.75), signal('internationalLinks', 0.78, 0.7), signal('regionalHub', 0.68, 0.6)] },
    { label: '我更希望日常在本地解决', description: '不需要频繁跨城，交通枢纽存在即可，不想住在车站或机场附近。', signals: [signal('transportHub', 0.45, 0.6), signal('quietness', 0.78, 0.68), signal('slowPace', 0.66, 0.58)] },
  ]),
  createQuestion('lifeStage', 'hi-career-start', 'high-life-stage-career-start', '刚开始工作时，你更希望城市提供哪些条件？', [
    { label: '岗位多、换工作不用换城市', description: '行业和公司密度较高，年轻人可以通过跳槽寻找方向。', signals: [signal('opportunity', 0.9, 0.82), signal('techEconomy', 0.7, 0.62), signal('transit', 0.62, 0.55)] },
    { label: '生活成本低，可以慢慢试', description: '房租和日常开销压力小，即使收入不高也能独立生活。', signals: [signal('affordability', 0.9, 0.82), signal('slowPace', 0.68, 0.6), signal('safety', 0.58, 0.5)] },
    { label: '离大学和朋友群体近', description: '年轻人集中，租房、餐饮和社交活动更容易形成圈子。', signals: [signal('universityCity', 0.82, 0.72), signal('openness', 0.76, 0.68), signal('cafeCulture', 0.6, 0.52)] },
  ]),
  createQuestion('lifeStage', 'hi-retire-pace', 'high-life-stage-retire-pace', '为长期养老或慢生活考虑时，你更看重哪些条件？', [
    { label: '气候温和，日常能出门走路', description: '不需要极端天气和高强度通勤，附近有市场、医院和公园。', signals: [signal('warmth', 0.68, 0.6), signal('walkability', 0.78, 0.7), signal('safety', 0.72, 0.62)] },
    { label: '自然环境和安静更重要', description: '愿意离中心商圈远一些，换取山、水、绿地和更慢的节奏。', signals: [signal('natureAccess', 0.86, 0.78), signal('quietness', 0.88, 0.78), signal('slowPace', 0.82, 0.72)] },
    { label: '医疗、交通和熟人网络要方便', description: '城市不需要漂亮，但办事、看病和与亲友见面要稳定。', signals: [signal('safety', 0.78, 0.68), signal('transit', 0.64, 0.58), signal('communityLife', 0.7, 0.62)] },
  ]),
  createQuestion('networks', 'hi-regional-role', 'high-network-regional-role', '你更希望所在城市在区域中扮演哪种角色？', [
    { label: '周围县镇都来这里办事和消费', description: '城市有明显中心性，医院、学校、市场和交通服务覆盖周边。', signals: [signal('regionalHub', 0.9, 0.82), signal('opportunity', 0.74, 0.65), signal('transportHub', 0.68, 0.6)] },
    { label: '靠近大城市，但保留自己的节奏', description: '可以去大城市工作或看展，但日常生活仍在本城完成。', signals: [signal('regionalHub', 0.62, 0.58), signal('slowPace', 0.7, 0.62), signal('transportHub', 0.64, 0.58)] },
    { label: '更像安静的腹地小城', description: '不追求区域中心地位，生活半径小，外来流动较少。', signals: [signal('regionalHub', 0.2, 0.72), signal('quietness', 0.84, 0.75), signal('communityLife', 0.62, 0.55)] },
  ]),
  createQuestion('geography', 'hi-island-advanced', 'high-geo-island-advanced', '如果前面的线索已经确认你会靠近海岸，岛屿体验更希望是哪一种？', [
    { label: '骑车能绕完的小岛', description: '岛不大，码头下来后一辆自行车就能走完主要路线。', signals: [signal('island', 0.92, 0.82), signal('cyclingCulture', 0.7, 0.62), signal('coastal', 0.72, 0.65)] },
    { label: '有多个村镇和码头的大岛', description: '岛上有不同片区、固定航线和日常生活，不只是当天往返的景点。', signals: [signal('island', 0.6, 0.75), signal('transportHub', 0.68, 0.6), signal('waterfrontLife', 0.72, 0.65)] },
    { label: '半岛和海岸线就够了', description: '不需要真的住到岛上，只要海边有连续的岸线和可达的渔村。', signals: [signal('island', 0.2, 0.7), signal('coastal', 0.88, 0.8), signal('waterfrontLife', 0.76, 0.68)] },
  ]),
];
