import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 第二轮高信息量题：用生活画面比较城市结构，避免同类设施清单。
export const curatedRoundTwoQuestions: Question[] = [
  createQuestion('geography', 'daily-horizon', 'round2-geo-daily-horizon', '每天出门时，你最希望城市边界以哪种方式出现？', [
    {
      label: '海面、潮汐和开阔地平线',
      description: '日常路线经常能看到水面延伸到远处，湿度和风向也会影响体感。',
      signals: [signal('coastal', 0.92, 0.84), signal('waterfrontLife', 0.82, 0.76), signal('water', 0.72, 0.68)],
    },
    {
      label: '一条大河或成片湖面穿过城市',
      description: '桥梁、岸线和亲水空间是通勤与散步的常见背景，城市沿水面展开。',
      signals: [signal('water', 0.86, 0.8), signal('lake', 0.7, 0.66), signal('riverDelta', 0.62, 0.6)],
    },
    {
      label: '山脊、坡地和城市背后的高处',
      description: '视线经常被山体或高差截住，街区顺着地形形成不同层次。',
      signals: [signal('mountain', 0.9, 0.82), signal('hillTown', 0.78, 0.72), signal('natureAccess', 0.72, 0.68)],
    },
  ]),

  createQuestion('climate', 'weather-body', 'round2-climate-body', '一年里，你更能接受哪种身体感受成为日常背景？', [
    {
      label: '空气湿润，夏天闷热，空调使用时间长',
      description: '衣物不容易干，室内常要除湿或降温，雨季和热季的存在感很强。',
      signals: [signal('warmth', 0.86, 0.78), signal('humidity', 0.88, 0.82), signal('seasonality', 0.42, 0.54)],
    },
    {
      label: '四季分明，冷热和干湿都随季节明显切换',
      description: '衣柜、作息和户外活动会随季节改变，冬天与夏天是两种不同的生活。',
      signals: [signal('seasonality', 0.92, 0.84), signal('humidity', 0.42, 0.6), signal('sunshine', 0.58, 0.58)],
    },
    {
      label: '总体温和，极端天气少但阳光不一定多',
      description: '不太需要长期对抗酷热或严寒，日常生活更少被天气打断。',
      signals: [signal('seasonality', 0.25, 0.7), signal('warmth', 0.62, 0.62), signal('sunshine', 0.55, 0.55)],
    },
  ]),

  createQuestion('architecture', 'material-region', 'round2-arch-material-region', '如果城市建筑有明显的地方材料，你更愿意看到哪一种？', [
    {
      label: '石材、木材和偏深的坡屋顶',
      description: '墙面和屋顶能看出本地材料与手工修补，建筑与地形、树荫联系紧密。',
      signals: [signal('traditionalArchitecture', 0.88, 0.8), signal('heritage', 0.76, 0.7), signal('mountain', 0.5, 0.52)],
    },
    {
      label: '砖墙、厂房钢架和旧仓库立面',
      description: '城市面貌带着工业和运输的尺度，旧建筑常被重新使用。',
      signals: [signal('industrialHeritage', 0.88, 0.8), signal('adaptiveReuse', 0.78, 0.72), signal('oldTownFabric', 0.58, 0.58)],
    },
    {
      label: '浅色墙面、玻璃和成片的新建筑',
      description: '街区整体更轻、更现代，公共建筑和商业空间大量使用新材料。',
      signals: [signal('modernDistrict', 0.9, 0.82), signal('urbanIntensity', 0.72, 0.66), signal('creativity', 0.64, 0.6)],
    },
  ]),

  createQuestion('history', 'growth-origin', 'round2-history-growth-origin', '如果只能留下一个解释城市为何兴起的线索，你更愿意选择哪种？', [
    {
      label: '码头、商路和沿水形成的市场',
      description: '货物、旅人和店铺先聚集在岸边，城市后来才向内部扩展。',
      signals: [signal('portEconomy', 0.84, 0.78), signal('waterfrontLife', 0.78, 0.72), signal('heritage', 0.72, 0.68)],
    },
    {
      label: '铁路、厂房和成片工人住宅',
      description: '生产和运输决定了道路、居住区与城市边界，工业记忆仍在街区里。',
      signals: [signal('industrialHeritage', 0.88, 0.82), signal('manufacturingEconomy', 0.82, 0.76), signal('transportHub', 0.72, 0.68)],
    },
    {
      label: '行政中心、学校和长期居住的旧街区',
      description: '城市因行政、教育和区域服务逐渐集中，街道与公共建筑形成稳定中心。',
      signals: [signal('heritage', 0.86, 0.8), signal('gridStreet', 0.68, 0.64), signal('museumScene', 0.64, 0.6)],
    },
  ]),

  createQuestion('culture', 'weekly-cultural-scene', 'round2-culture-weekly-scene', '一个普通周末，你更希望城市提供哪种文化场景？', [
    {
      label: '街头演出、庙会式市集和公共活动',
      description: '活动发生在开放空间，居民和游客可以随时加入，气氛更热闹。',
      signals: [signal('festivalCulture', 0.88, 0.82), signal('publicSpace', 0.8, 0.74), signal('performingArts', 0.7, 0.64)],
    },
    {
      label: '博物馆、画廊和长期展览',
      description: '可以在室内慢慢看展，展览内容与城市历史、艺术或科技有关。',
      signals: [signal('museumScene', 0.9, 0.82), signal('creativity', 0.76, 0.7), signal('heritage', 0.62, 0.6)],
    },
    {
      label: '小剧场、独立书店和音乐现场',
      description: '空间规模不大，观众与创作者距离近，活动更新频繁。',
      signals: [signal('indieCulture', 0.9, 0.82), signal('performingArts', 0.82, 0.76), signal('nightlife', 0.66, 0.62)],
    },
  ]),

  createQuestion('economy', 'morning-workflow', 'round2-economy-morning-workflow', '工作日的清晨，你更愿意看到城市因为什么而开始运转？', [
    {
      label: '工厂换班、通勤班车和园区人流',
      description: '大量人按固定班次进入生产区，早餐店和公交线路围绕工厂运行。',
      signals: [signal('manufacturingEconomy', 0.9, 0.82), signal('transportHub', 0.72, 0.68), signal('breakfastCulture', 0.6, 0.58)],
    },
    {
      label: '地铁、写字楼和中心区的通勤潮',
      description: '人流从居住区涌向办公、商业和公共服务集中的区域。',
      signals: [signal('transit', 0.88, 0.8), signal('opportunity', 0.8, 0.74), signal('urbanIntensity', 0.78, 0.72)],
    },
    {
      label: '批发市场、货车和农产品集散',
      description: '交易和运输先于办公开始，市场、仓储和道路决定清晨节奏。',
      signals: [signal('marketCulture', 0.88, 0.82), signal('transportHub', 0.78, 0.72), signal('agricultureEconomy', 0.62, 0.6)],
    },
  ]),

  createQuestion('economy', 'opportunity-web', 'round2-economy-opportunity-web', '长期工作时，你更希望城市的机会结构接近哪一种？', [
    {
      label: '少数大企业提供稳定岗位，换工作选择有限',
      description: '职业路径较稳定，收入和城市节奏受主导产业影响明显。',
      signals: [signal('manufacturingEconomy', 0.82, 0.76), signal('opportunity', 0.55, 0.58), signal('safety', 0.68, 0.62)],
    },
    {
      label: '大量小企业和商户，靠服务和本地网络经营',
      description: '机会分散在餐饮、零售、物流和家庭生意里，熟人介绍很重要。',
      signals: [signal('marketCulture', 0.82, 0.76), signal('opportunity', 0.66, 0.64), signal('communityLife', 0.76, 0.7)],
    },
    {
      label: '高校、研究机构和创业公司不断产生新方向',
      description: '职业转换和学习机会更多，年轻人、研究者和创业者持续流入。',
      signals: [signal('techEconomy', 0.9, 0.82), signal('universityCity', 0.84, 0.78), signal('opportunity', 0.86, 0.8)],
    },
  ]),

  createQuestion('dailyLife', 'weekday-rhythm', 'round2-daily-weekday-rhythm', '工作日的一天，你更希望城市按哪种节奏推进？', [
    {
      label: '清早开始，午间停顿，傍晚较早回家',
      description: '市场、早餐和午休构成明显节拍，夜间活动相对克制。',
      signals: [signal('breakfastCulture', 0.8, 0.74), signal('slowPace', 0.86, 0.8), signal('communityLife', 0.68, 0.64)],
    },
    {
      label: '白天正常，入夜后餐饮和社交才真正展开',
      description: '下班后街道重新热闹，晚餐、夜宵和娱乐持续到较晚。',
      signals: [signal('nightMarketCulture', 0.78, 0.72), signal('nightlife', 0.88, 0.8), signal('food', 0.76, 0.7)],
    },
    {
      label: '全天持续运转，通勤和消费时间更分散',
      description: '不同班次、行业和人群交错使用城市，白天夜里都有稳定人流。',
      signals: [signal('urbanIntensity', 0.86, 0.8), signal('transit', 0.8, 0.74), signal('cafeCulture', 0.62, 0.58)],
    },
  ]),

  createQuestion('society', 'public-distance', 'round2-society-public-distance', '在市场和公交这类公共空间里，你更喜欢怎样的陌生人距离？', [
    {
      label: '容易搭话、彼此认识，熟人网络明显',
      description: '店主、邻居和常客会互相招呼，外来者很快能感受到本地关系。',
      signals: [signal('communityLife', 0.88, 0.82), signal('openness', 0.7, 0.66), signal('marketCulture', 0.76, 0.7)],
    },
    {
      label: '礼貌、有秩序，但大多数交往保持距离',
      description: '公共服务可靠，陌生人之间不需要频繁交谈，个人空间清楚。',
      signals: [signal('safety', 0.78, 0.72), signal('openness', 0.5, 0.54), signal('quietness', 0.7, 0.66)],
    },
    {
      label: '口音和生活方式很多样，陌生感是常态',
      description: '新居民、游客和不同背景的人持续流动，公共空间更开放也更匿名。',
      signals: [signal('diversity', 0.9, 0.82), signal('openness', 0.84, 0.78), signal('internationalLinks', 0.62, 0.6)],
    },
  ]),

  createQuestion('governance', 'growth-priority', 'round2-governance-growth-priority', '城市需要增长时，你更愿意把优先级放在哪里？', [
    {
      label: '先修复和加密已有街区，尽量少拆少扩',
      description: '学校、市场和交通沿现有生活区补齐，城市边界变化较小。',
      signals: [signal('preservationPolicy', 0.84, 0.78), signal('oldTownFabric', 0.82, 0.76), signal('compactUrban', 0.74, 0.68)],
    },
    {
      label: '围绕车站建设新社区，把公共服务一起带过去',
      description: '新住宅、商业和交通同步规划，城市以交通节点形成多中心。',
      signals: [signal('transit', 0.86, 0.8), signal('modernDistrict', 0.82, 0.76), signal('planningCulture', 0.76, 0.7)],
    },
    {
      label: '优先建设产业园、道路和物流设施',
      description: '先扩大生产和运输能力，再逐步补齐住宅与生活服务。',
      signals: [signal('manufacturingEconomy', 0.78, 0.72), signal('transportHub', 0.78, 0.72), signal('planningCulture', 0.6, 0.58)],
    },
  ]),

  createQuestion('symbols', 'shared-memory', 'round2-symbols-shared-memory', '如果城市只能保留一处最常被居民提起的共同记忆，你更愿意是哪一种？', [
    {
      label: '清晨市场的固定吃法和熟人摊位',
      description: '食物、口音和日常交易共同形成城市最稳定的生活画面。',
      signals: [signal('marketCulture', 0.86, 0.8), signal('breakfastCulture', 0.76, 0.7), signal('strongIdentity', 0.82, 0.76)],
    },
    {
      label: '工厂、铁路或矿区留下的集体经历',
      description: '一代人的工作、宿舍和通勤构成城市身份，今天仍能在空间里认出。',
      signals: [signal('industrialHeritage', 0.86, 0.8), signal('manufacturingEconomy', 0.72, 0.68), signal('strongIdentity', 0.8, 0.74)],
    },
    {
      label: '山水、气候和每年重复的自然变化',
      description: '居民用季节、风向、水位或山色描述家乡，自然成为共同时间表。',
      signals: [signal('natureAccess', 0.86, 0.8), signal('water', 0.7, 0.66), signal('strongIdentity', 0.78, 0.72)],
    },
  ]),

  createQuestion('networks', 'cross-city-life', 'round2-networks-cross-city-life', '你更希望自己的日常生活与外部城市保持多强的连接？', [
    {
      label: '大多数事情在本地解决，偶尔才去外地',
      description: '工作、购物、看病和朋友往来主要集中在本城，跨城不是每周必需。',
      signals: [signal('internationalLinks', 0.22, 0.68), signal('regionalHub', 0.48, 0.56), signal('slowPace', 0.72, 0.66)],
    },
    {
      label: '每周或每月去邻近城市办事、看展或访友',
      description: '本地有基本生活，但更大的机会和文化资源需要跨城补充。',
      signals: [signal('internationalLinks', 0.5, 0.6), signal('regionalHub', 0.68, 0.64), signal('transportHub', 0.72, 0.66)],
    },
    {
      label: '每天或经常跨城通勤、出差和连接外地',
      description: '城市本身是网络节点，工作、客户和社交关系经常跨出城市边界。',
      signals: [signal('internationalLinks', 0.9, 0.82), signal('regionalHub', 0.8, 0.74), signal('transportHub', 0.9, 0.82)],
    },
  ]),

  createQuestion('networks', 'freight-character', 'round2-networks-freight-character', '如果城市有货运和物流功能，你更能接受哪种形态？', [
    {
      label: '铁路货场、工业园和固定班次',
      description: '货运沿铁路和园区集中，城市节奏与生产、仓储和换班联系紧密。',
      signals: [signal('transportHub', 0.82, 0.76), signal('manufacturingEconomy', 0.82, 0.76), signal('industrialHeritage', 0.62, 0.6)],
    },
    {
      label: '港口、集装箱和跨区域航运',
      description: '城市与海外市场连接，码头、仓库和海关构成明显产业景观。',
      signals: [signal('portEconomy', 0.92, 0.84), signal('internationalLinks', 0.8, 0.74), signal('transportHub', 0.76, 0.7)],
    },
    {
      label: '高速出入口、冷链和农产品批发',
      description: '货车主要在城郊和批发市场活动，把周边农田与更大市场连接起来。',
      signals: [signal('agricultureEconomy', 0.74, 0.68), signal('transportHub', 0.76, 0.7), signal('marketCulture', 0.6, 0.58)],
    },
  ]),

  createQuestion('lifeStage', 'future-base', 'round2-life-future-base', '考虑五年后的生活，你更希望城市提供哪种基础？', [
    {
      label: '稳定工作、可负担住房和熟悉的生活圈',
      description: '收入和住所相对稳定，熟人网络、市场和日常服务能长期积累。',
      signals: [signal('affordability', 0.84, 0.78), signal('communityLife', 0.82, 0.76), signal('slowPace', 0.68, 0.64)],
    },
    {
      label: '不断出现新工作、新居民和新机会',
      description: '城市仍在扩张，换工作、学习和认识新朋友的概率更高。',
      signals: [signal('opportunity', 0.9, 0.82), signal('urbanIntensity', 0.76, 0.7), signal('openness', 0.76, 0.7)],
    },
    {
      label: '靠近自然、成本较低，能远程工作和慢慢生活',
      description: '工作不必绑定中心区，住房压力较小，山水和安静更重要。',
      signals: [signal('natureAccess', 0.86, 0.8), signal('quietness', 0.82, 0.76), signal('techEconomy', 0.58, 0.58)],
    },
  ]),

  createQuestion('lifeStage', 'work-life-form', 'round2-life-work-life', '你更希望工作与城市生活形成哪种关系？', [
    {
      label: '通勤短、下班早，工作和生活边界清楚',
      description: '日常时间更多留给家庭、散步和固定爱好，城市节奏相对稳定。',
      signals: [signal('walkability', 0.82, 0.76), signal('slowPace', 0.84, 0.78), signal('familyFriendly', 0.72, 0.66)],
    },
    {
      label: '工作密度高、机会多，愿意接受较长通勤',
      description: '职业发展和城市资源优先，地铁、加班和夜间消费成为生活的一部分。',
      signals: [signal('opportunity', 0.88, 0.8), signal('transit', 0.82, 0.76), signal('urbanIntensity', 0.86, 0.78)],
    },
    {
      label: '远程或弹性工作，住处可以离中心更远',
      description: '更依赖网络和工作空间，愿意用较长距离换安静、自然或更低成本。',
      signals: [signal('cafeCulture', 0.76, 0.7), signal('techEconomy', 0.76, 0.7), signal('quietness', 0.8, 0.74)],
    },
  ]),
];
