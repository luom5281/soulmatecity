import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 城市辨识度补充题：每个选项都描述一种可观察的城市结构，而不是同一城内的设施清单。
export const curatedIdentityQuestions: Question[] = [
  createQuestion('architecture', 'arrival-street', 'curated-arch-street-arrival', '第一次到一座陌生城市，哪种连续街景最会让你放下地图乱走？', [
    {
      label: '有连续骑楼和檐廊的商业街',
      description: '雨水和烈日都被挡在廊外，店铺、行人与街边摊沿一条有顶通道连续展开。',
      signals: [signal('arcadeArchitecture', 0.92, 0.84), signal('marketCulture', 0.76, 0.7), signal('walkability', 0.74, 0.66)],
    },
    {
      label: '砖石、木构和窄巷连成的旧城区',
      description: '街道顺着旧城边界弯折，墙面有不同年代的修补，转角常出现院落和小铺。',
      signals: [signal('traditionalArchitecture', 0.88, 0.8), signal('oldTownFabric', 0.84, 0.78), signal('organicStreet', 0.66, 0.62)],
    },
    {
      label: '厂房、仓库和旧铁路旁的开放街区',
      description: '大尺度建筑沿运输线排列，旧站台和车间已经变成展览、市场或公共空间。',
      signals: [signal('industrialHeritage', 0.88, 0.82), signal('adaptiveReuse', 0.76, 0.7), signal('modernDistrict', 0.52, 0.52)],
    },
  ]),

  createQuestion('architecture', 'climate-adaptive-street', 'curated-arch-climate-walk', '日晒或阵雨常见的地方，你更愿意主街怎样支持连续步行？', [
    {
      label: '整条街由骑楼连成有顶通道',
      description: '店铺退到柱廊后面，行人不必打伞就能穿过大半条商业街。',
      signals: [signal('arcadeArchitecture', 0.92, 0.84), signal('walkability', 0.8, 0.72)],
    },
    {
      label: '宽树荫、檐口和一段段雨棚交替',
      description: '没有完全封闭的走廊，但树冠、店檐和临时顶棚让步行不必频繁躲雨。',
      signals: [signal('arcadeArchitecture', 0.5, 0.56), signal('green', 0.84, 0.76), signal('walkability', 0.68, 0.62)],
    },
    {
      label: '主要靠地下通道、商场和室内连廊',
      description: '步行系统连接地铁、商场和办公楼，人在室内完成大部分换乘和购物。',
      signals: [signal('arcadeArchitecture', 0.2, 0.68), signal('modernDistrict', 0.86, 0.76), signal('transit', 0.72, 0.64)],
    },
  ]),

  createQuestion('history', 'origin-route', 'curated-history-origin-route', '只有半天认识一座城市，你更愿意沿哪条线索走？', [
    {
      label: '从旧城门走到县衙或市政中心',
      description: '沿着旧城边界、十字街和公共建筑，看见行政与商业怎样共同形成中心。',
      signals: [signal('heritage', 0.86, 0.78), signal('oldTownFabric', 0.84, 0.78), signal('gridStreet', 0.58, 0.56)],
    },
    {
      label: '从老码头走到商帮会馆和仓库',
      description: '货物上岸、店铺沿河生长，街巷和建筑仍保留水路贸易留下的方向。',
      signals: [signal('waterfrontLife', 0.8, 0.74), signal('portEconomy', 0.8, 0.76), signal('heritage', 0.72, 0.68)],
    },
    {
      label: '从矿井或车站走到厂房和工人宿舍',
      description: '运输线、生产区和居住区连成一片，能看出城市因哪种产业迅速扩张。',
      signals: [signal('industrialHeritage', 0.9, 0.82), signal('resourceEconomy', 0.7, 0.66), signal('transportHub', 0.66, 0.62)],
    },
  ]),

  createQuestion('history', 'museum-first-room', 'curated-history-museum-room', '一座城市博物馆刚进门，哪个展厅最可能让你停下来？', [
    {
      label: '普通居民的衣食住行与街巷变化',
      description: '用家具、票证、照片和口述录音，讲清不同年代的人怎样在城里生活。',
      signals: [signal('communityLife', 0.86, 0.78), signal('heritage', 0.72, 0.68), signal('museumScene', 0.76, 0.7)],
    },
    {
      label: '工厂、矿区、铁路和第一代工人',
      description: '机器、工装、宿舍和班次表把生产史与家庭生活放在同一个展厅里。',
      signals: [signal('industrialHeritage', 0.9, 0.82), signal('manufacturingEconomy', 0.74, 0.7), signal('museumScene', 0.72, 0.68)],
    },
    {
      label: '移民迁徙、方言和不同来路的人',
      description: '家谱、口音、饮食和节庆器物呈现城市怎样由多批新来者共同组成。',
      signals: [signal('diversity', 0.86, 0.8), signal('openness', 0.76, 0.7), signal('museumScene', 0.74, 0.68)],
    },
  ]),

  createQuestion('history', 'water-memory', 'curated-history-water-memory', '如果只能从一条线索理解城市与水的关系，你更想看到哪种过去？', [
    {
      label: '堤坝、水闸和一代代人的治水记录',
      description: '城市边界被水位塑形，桥、渠和防洪门至今仍在决定哪些地方可以建设。',
      signals: [signal('water', 0.88, 0.8), signal('planningCulture', 0.7, 0.66), signal('heritage', 0.68, 0.64)],
    },
    {
      label: '人工河道、渡口和沿岸仓库带来的繁华',
      description: '船运把市场、会馆和住宅串在一起，街区朝向和道路仍能看出旧码头的位置。',
      signals: [signal('riverDelta', 0.84, 0.78), signal('waterfrontLife', 0.82, 0.76), signal('portEconomy', 0.74, 0.7)],
    },
    {
      label: '泉水、坎儿井和绿洲农田怎样分水',
      description: '水从远处被引入聚落，渠线、果园和村庄边界共同形成城市与农田的关系。',
      signals: [signal('desert', 0.84, 0.78), signal('agricultureEconomy', 0.8, 0.74), signal('water', 0.64, 0.62)],
    },
  ]),

  createQuestion('history', 'sacred-daily-life', 'curated-history-sacred-daily', '在旧城区里散步时，哪种信仰空间与日常生活的连接更让你愿意停留？', [
    {
      label: '香火、戏台和节庆摊位连成一片',
      description: '庙前不只是参拜场所，也承担看戏、摆席、聊天和临时买卖。',
      signals: [signal('religiousHeritage', 0.9, 0.82), signal('festivalCulture', 0.8, 0.74), signal('communityLife', 0.74, 0.68)],
    },
    {
      label: '山脚或坡上的寺院，与登山路相连',
      description: '人们既来参拜，也来散步和看远景，宗教空间与山地路径一起使用。',
      signals: [signal('religiousHeritage', 0.58, 0.64), signal('mountain', 0.76, 0.7), signal('natureAccess', 0.7, 0.66)],
    },
    {
      label: '旧礼拜场所改成展馆或社区文化空间',
      description: '建筑仍留在街坊里，但主要用途已经转为展览、阅读或公共活动。',
      signals: [signal('religiousHeritage', 0.22, 0.64), signal('adaptiveReuse', 0.78, 0.72), signal('museumScene', 0.66, 0.62)],
    },
  ]),

  createQuestion('history', 'industrial-evidence', 'curated-history-industrial-evidence', '一座城市要讲近现代历史，哪种证据最值得继续留在日常生活里？', [
    {
      label: '厂门、换班铃声和成片工人住宅',
      description: '生产与居住曾经紧密相连，今天仍能看见班次、食堂和宿舍形成的社区节奏。',
      signals: [signal('industrialHeritage', 0.86, 0.8), signal('manufacturingEconomy', 0.8, 0.74), signal('communityLife', 0.7, 0.66)],
    },
    {
      label: '铁路货场、码头和成排仓库',
      description: '原料与货物从这里进出，城市的方向、道路和就业都围绕运输节点展开。',
      signals: [signal('transportHub', 0.84, 0.78), signal('portEconomy', 0.76, 0.72), signal('industrialHeritage', 0.72, 0.7)],
    },
    {
      label: '老校园、研究所和早期技术园区',
      description: '教学、研发和试验空间连在一起，城市记忆更多来自知识和新技术。',
      signals: [signal('universityCity', 0.88, 0.8), signal('techEconomy', 0.8, 0.74), signal('modernDistrict', 0.58, 0.58)],
    },
  ]),

  createQuestion('history', 'memory-layers', 'curated-history-memory-layers', '旧城更新时，你最愿意优先留下哪一种城市记忆？', [
    {
      label: '仍在使用的小店、菜场和旧住宅',
      description: '居民每天还在其中买菜、修东西、聊天，历史通过生活继续存在。',
      signals: [signal('oldTownFabric', 0.88, 0.82), signal('marketCulture', 0.82, 0.76), signal('communityLife', 0.74, 0.7)],
    },
    {
      label: '车间、烟囱、铁路和工人住宅',
      description: '这些结构记录城市怎样被产业组织，也能改造成公园、展馆或工作空间。',
      signals: [signal('industrialHeritage', 0.9, 0.84), signal('adaptiveReuse', 0.76, 0.72), signal('manufacturingEconomy', 0.66, 0.64)],
    },
    {
      label: '会馆、祠堂和多种信仰留下的院落',
      description: '不同来路的人在同一街区留下聚会、祭祀和互助空间，城市记忆因此是多元的。',
      signals: [signal('diversity', 0.82, 0.76), signal('religiousHeritage', 0.78, 0.74), signal('heritage', 0.72, 0.68)],
    },
  ]),

  createQuestion('culture', 'weekend-cultural-place', 'curated-culture-weekend-place', '周末有半天自由时间，你更愿意把它交给哪种城市文化生活？', [
    {
      label: '在博物馆或美术馆慢慢看一整个下午',
      description: '展馆集中、临时展览更新快，附近还能找到讲座、书店和咖啡。',
      signals: [signal('museumScene', 0.9, 0.82), signal('creativity', 0.7, 0.64), signal('cafeCulture', 0.66, 0.6)],
    },
    {
      label: '去老茶馆、戏园或社区舞台坐一场',
      description: '节目带地方口音和熟人观众，喝茶、聊天和看演出来自同一种日常。',
      signals: [signal('teaCulture', 0.88, 0.8), signal('performingArts', 0.82, 0.76), signal('communityLife', 0.72, 0.68)],
    },
    {
      label: '逛独立书店、唱片店和小剧场',
      description: '空间不大，活动密度高，常能遇到作者、乐队和本地创作者。',
      signals: [signal('indieCulture', 0.9, 0.82), signal('creativity', 0.82, 0.76), signal('performingArts', 0.68, 0.62)],
    },
  ]),

  createQuestion('culture', 'festival-type', 'curated-culture-festival-type', '一年只参加一次城市节庆，你更愿意选择哪种场面？', [
    {
      label: '庙会、巡游和地方仪式把旧街占满',
      description: '居民自己组织队伍、摊位和表演，节庆与街区记忆紧密相连。',
      signals: [signal('festivalCulture', 0.92, 0.84), signal('religiousHeritage', 0.66, 0.64), signal('communityLife', 0.78, 0.72)],
    },
    {
      label: '丰收市集、食物节和手作摊位连成长街',
      description: '农户、餐馆和手艺人在同一场地交易，能直接尝到或带走地方物产。',
      signals: [signal('marketCulture', 0.88, 0.8), signal('food', 0.82, 0.76), signal('agricultureEconomy', 0.72, 0.68)],
    },
    {
      label: '音乐节、体育赛事或大型公共演出',
      description: '外地观众大量到来，城市用场馆、主场或固定赛季形成共同记忆。',
      signals: [signal('performingArts', 0.78, 0.72), signal('sportsCulture', 0.74, 0.7), signal('tourismEconomy', 0.68, 0.64)],
    },
  ]),

  createQuestion('culture', 'night-culture', 'curated-culture-night-scene', '晚上十点以后，你更希望城市的公共生活以哪种方式继续？', [
    {
      label: '夜市、大排档和沿街小吃仍然热闹',
      description: '吃饭、聊天和临时买卖集中在街道，深夜仍有稳定人流。',
      signals: [signal('nightMarketCulture', 0.9, 0.84), signal('food', 0.8, 0.74), signal('nightlife', 0.74, 0.68)],
    },
    {
      label: '剧场、影院和音乐现场刚刚散场',
      description: '观众从固定场馆走向车站和餐馆，夜间活动有清晰的节目表。',
      signals: [signal('performingArts', 0.86, 0.8), signal('nightlife', 0.78, 0.72), signal('indieCulture', 0.56, 0.56)],
    },
    {
      label: '只剩书店、茶室和少量安静小店',
      description: '街上没有大群人，仍能找地方读书、聊天或慢慢走回家。',
      signals: [signal('quietness', 0.86, 0.78), signal('cafeCulture', 0.7, 0.66), signal('nightlife', 0.28, 0.62)],
    },
  ]),

  createQuestion('culture', 'arts-ecology', 'curated-culture-arts-ecology', '一座城市的艺术氛围，你更愿意从哪种地方感受到？', [
    {
      label: '旧厂房改造的画廊、剧场和工作室',
      description: '大空间保留工业结构，年轻创作者和观众在同一个片区活动。',
      signals: [signal('adaptiveReuse', 0.86, 0.8), signal('indieCulture', 0.82, 0.76), signal('creativity', 0.84, 0.78)],
    },
    {
      label: '大学周边的书店、讲座和学生演出',
      description: '校园与文化空间相互渗透，公共讲座、社团活动和实验作品更新频繁。',
      signals: [signal('universityCity', 0.9, 0.82), signal('indieCulture', 0.72, 0.68), signal('creativity', 0.74, 0.7)],
    },
    {
      label: '老街上仍在营业的手工作坊和戏班',
      description: '技艺通过订单、演出和师徒关系延续，传统不是只放在展柜里。',
      signals: [signal('traditionalArchitecture', 0.7, 0.66), signal('heritage', 0.82, 0.76), signal('creativity', 0.64, 0.62)],
    },
  ]),

  createQuestion('culture', 'performance-room', 'curated-culture-performance-room', '看现场演出时，你更喜欢哪种空间和观众关系？', [
    {
      label: '小场地、近距离，能和演员或乐手互动',
      description: '座位不多，观众反应直接影响现场，结束后还能留下来交流。',
      signals: [signal('indieCulture', 0.88, 0.8), signal('performingArts', 0.78, 0.72), signal('nightlife', 0.66, 0.62)],
    },
    {
      label: '正式剧院或音乐厅，按完整节目观看',
      description: '舞台、声学和座位都按专业演出设计，观众在固定时间集中到场。',
      signals: [signal('performingArts', 0.92, 0.84), signal('urbanIntensity', 0.64, 0.6), signal('quietness', 0.5, 0.54)],
    },
    {
      label: '公园、广场或江边的露天演出',
      description: '不需要正式门票，路过的人也能停下观看，演出与散步和夜市共享空间。',
      signals: [signal('festivalCulture', 0.8, 0.74), signal('publicSpace', 0.8, 0.74), signal('performingArts', 0.62, 0.6)],
    },
  ]),

  createQuestion('culture', 'language-culture', 'curated-culture-language-identity', '在一座城市生活，你更愿意听到怎样的语言与文化混合？', [
    {
      label: '本地方言、老叫卖和本地故事占主导',
      description: '市场、公交和小店都使用熟悉口音，地方传统有稳定的日常听众。',
      signals: [signal('strongIdentity', 0.86, 0.78), signal('communityLife', 0.76, 0.7), signal('heritage', 0.66, 0.62)],
    },
    {
      label: '本地方言和多种外地口音混在一起',
      description: '街区里既有本地老住户，也有来自不同地区的家庭和商铺。',
      signals: [signal('diversity', 0.86, 0.8), signal('openness', 0.8, 0.74), signal('marketCulture', 0.66, 0.62)],
    },
    {
      label: '经常能遇到外语、国际展览和巡演',
      description: '学校、企业、场馆和餐饮带来跨国交流，城市文化更依赖外部连接。',
      signals: [signal('internationalLinks', 0.9, 0.82), signal('openness', 0.8, 0.74), signal('diversity', 0.74, 0.68)],
    },
  ]),

  createQuestion('culture', 'rainy-day-culture', 'curated-culture-rainy-day', '下雨的周末，你更愿意把时间花在哪种室内公共生活里？', [
    {
      label: '城市博物馆、档案馆或主题展馆',
      description: '能连续看展、听讲座，也能从地方档案里理解城市怎样变化。',
      signals: [signal('museumScene', 0.88, 0.8), signal('heritage', 0.7, 0.66), signal('quietness', 0.62, 0.58)],
    },
    {
      label: '老茶馆或社区活动室里下棋聊天',
      description: '熟客各自有固定座位，喝茶、打牌和聊天可以消磨整个下午。',
      signals: [signal('teaCulture', 0.9, 0.84), signal('communityLife', 0.82, 0.76), signal('slowPace', 0.72, 0.68)],
    },
    {
      label: '有长桌的咖啡馆或独立书店',
      description: '可以阅读、工作或参加小型分享会，身边多是独自前来的年轻人。',
      signals: [signal('cafeCulture', 0.88, 0.8), signal('indieCulture', 0.76, 0.72), signal('creativity', 0.66, 0.62)],
    },
  ]),

  createQuestion('symbols', 'first-image', 'curated-symbol-first-image', '想起一座城市时，你最希望首先浮现哪幅画面？', [
    {
      label: '高楼、灯火和连续城市天际线',
      description: '中心区密度高，夜晚灯光连成一片，城市以规模和速度形成记忆。',
      signals: [signal('strongIdentity', 0.82, 0.76), signal('urbanIntensity', 0.86, 0.78), signal('modernDistrict', 0.72, 0.68)],
    },
    {
      label: '旧街、菜市场和沿街小店的日常',
      description: '没有单一地标，早餐摊、老店招牌和步行人群共同构成城市表情。',
      signals: [signal('strongIdentity', 0.86, 0.8), signal('oldTownFabric', 0.82, 0.76), signal('marketCulture', 0.82, 0.76)],
    },
    {
      label: '山脊、水面和城市上空的天气',
      description: '地形和云雨先进入记忆，建筑顺着坡面或岸线展开，四季变化很明显。',
      signals: [signal('strongIdentity', 0.8, 0.74), signal('natureAccess', 0.84, 0.78), signal('water', 0.66, 0.62)],
    },
  ]),

  createQuestion('symbols', 'local-pride', 'curated-symbol-local-pride', '本地人最常拿来介绍家乡的，你最希望是哪一种？', [
    {
      label: '一家老厂、一门手艺或一项本地产品',
      description: '产品长期出现在就业和家庭记忆中，城市也以制造能力被外界记住。',
      signals: [signal('strongIdentity', 0.84, 0.78), signal('manufacturingEconomy', 0.82, 0.76), signal('industrialHeritage', 0.68, 0.64)],
    },
    {
      label: '一处古迹、旧城区或长期延续的地方传统',
      description: '历史不是短期宣传，而是居民仍在使用和讲述的空间与习惯。',
      signals: [signal('strongIdentity', 0.86, 0.8), signal('heritage', 0.86, 0.78), signal('preservationPolicy', 0.62, 0.58)],
    },
    {
      label: '一支球队、一项赛事或固定的城市活动',
      description: '居民按赛季或节庆定期聚在一起，城市身份通过共同关注形成。',
      signals: [signal('strongIdentity', 0.8, 0.74), signal('sportsCulture', 0.82, 0.76), signal('festivalCulture', 0.68, 0.64)],
    },
  ]),

  createQuestion('symbols', 'slogan-style', 'curated-symbol-slogan-style', '如果只能留下一句城市介绍，你更希望它强调什么？', [
    {
      label: '一种每天都能体验的生活节奏',
      description: '例如早餐、夜市、步行和熟人街坊，语言朴素，指向真实日常。',
      signals: [signal('strongIdentity', 0.82, 0.76), signal('communityLife', 0.76, 0.7), signal('breakfastCulture', 0.68, 0.64)],
    },
    {
      label: '一段能解释城市来历的历史',
      description: '强调历史城区、港口、工业或移民传统，让人知道城市为什么长成现在这样。',
      signals: [signal('strongIdentity', 0.78, 0.72), signal('heritage', 0.84, 0.76), signal('preservationPolicy', 0.58, 0.56)],
    },
    {
      label: '一种面向未来的开放与新机会',
      description: '强调新产业、新技术和外来人口，城市形象更年轻、更依赖外部连接。',
      signals: [signal('strongIdentity', 0.72, 0.68), signal('openness', 0.82, 0.76), signal('techEconomy', 0.72, 0.68)],
    },
  ]),

  createQuestion('symbols', 'arrival-gateway', 'curated-symbol-arrival-gateway', '从外地到达一座城市时，哪种第一印象最符合你的期待？', [
    {
      label: '老车站在中心，出门就是连续街区',
      description: '车站正面没有大片空地，旅馆、市场和公交都在步行范围内。',
      signals: [signal('transit', 0.82, 0.76), signal('oldTownFabric', 0.72, 0.68), signal('walkability', 0.8, 0.74)],
    },
    {
      label: '高铁站外是宽阔新路和新的城市功能区',
      description: '站体规模大，周边以新住宅、产业园和接驳交通为主。',
      signals: [signal('transportHub', 0.86, 0.8), signal('modernDistrict', 0.82, 0.76), signal('urbanIntensity', 0.62, 0.58)],
    },
    {
      label: '港口、机场或货运通道先进入视野',
      description: '到达城市时先看到集装箱、仓库、跑道或工业设施，连接外地是城市日常的一部分。',
      signals: [signal('portEconomy', 0.82, 0.76), signal('internationalLinks', 0.74, 0.7), signal('transportHub', 0.78, 0.72)],
    },
  ]),

  createQuestion('symbols', 'annual-ritual', 'curated-symbol-annual-ritual', '一年里哪一种共同活动最容易让你记住一座城市？', [
    {
      label: '庙会、祭祀或地方巡游',
      description: '仪式路线穿过旧街，居民按社区组织队伍、摊位和表演。',
      signals: [signal('festivalCulture', 0.9, 0.82), signal('religiousHeritage', 0.72, 0.68), signal('communityLife', 0.76, 0.7)],
    },
    {
      label: '主场赛季、马拉松或骑行节',
      description: '比赛有固定时间和路线，居民按球队、俱乐部或社区持续参与。',
      signals: [signal('sportsCulture', 0.9, 0.82), signal('communityLife', 0.68, 0.64), signal('cyclingCulture', 0.58, 0.56)],
    },
    {
      label: '丰收节、食物节或城市市集',
      description: '农产品、餐馆和手艺人在固定季节集中出现，地方物产成为共同记忆。',
      signals: [signal('festivalCulture', 0.78, 0.72), signal('marketCulture', 0.86, 0.8), signal('agricultureEconomy', 0.72, 0.68)],
    },
  ]),

  createQuestion('symbols', 'neighborhood-identity', 'curated-symbol-neighborhood', '城市里哪一种地方最容易让你产生“这里的人这样生活”的感觉？', [
    {
      label: '菜市场、老店和固定摊主',
      description: '交易、招呼和日常饮食集中发生，熟人关系与城市记忆连在一起。',
      signals: [signal('marketCulture', 0.88, 0.8), signal('communityLife', 0.82, 0.76), signal('food', 0.72, 0.68)],
    },
    {
      label: '校园、研究所和周边书店',
      description: '学生、教师和研究者形成稳定人群，讲座、社团与实验空间持续更新。',
      signals: [signal('universityCity', 0.9, 0.82), signal('indieCulture', 0.68, 0.64), signal('creativity', 0.7, 0.66)],
    },
    {
      label: '江边、湖岸或山脚步道',
      description: '居民按固定时间散步、运动和带孩子，自然空间直接进入日常。',
      signals: [signal('waterfrontLife', 0.84, 0.78), signal('natureAccess', 0.86, 0.8), signal('publicSpace', 0.7, 0.66)],
    },
  ]),

  createQuestion('symbols', 'tangible-memory', 'curated-symbol-tangible-memory', '外地朋友离开时，你最愿意让他带走哪种城市记忆？', [
    {
      label: '一份本地食物、配方或早餐做法',
      description: '味道与具体市场、店铺和家庭习惯相连，回家后仍能重新做出来。',
      signals: [signal('food', 0.86, 0.8), signal('strongIdentity', 0.8, 0.74), signal('breakfastCulture', 0.72, 0.68)],
    },
    {
      label: '一件来自本地工厂、矿山或手艺的旧物',
      description: '材料、工具和制作痕迹都指向城市的产业历史，而不是通用纪念品。',
      signals: [signal('industrialHeritage', 0.84, 0.78), signal('manufacturingEconomy', 0.72, 0.68), signal('strongIdentity', 0.74, 0.7)],
    },
    {
      label: '一块本地石头、植物图案或山水纹理',
      description: '把城市的地形、气候和自然材料压缩成能带走的视觉记忆。',
      signals: [signal('natureAccess', 0.82, 0.76), signal('strongIdentity', 0.7, 0.66), signal('creativity', 0.66, 0.62)],
    },
  ]),

  createQuestion('symbols', 'sports-belonging', 'curated-symbol-sports-belonging', '体育在你的城市归属感里，更接近哪一种位置？', [
    {
      label: '固定主场和赛季是城市共同话题',
      description: '居民按球队或项目形成长期支持关系，比赛日会改变街区人流。',
      signals: [signal('sportsCulture', 0.92, 0.84), signal('communityLife', 0.72, 0.68), signal('strongIdentity', 0.72, 0.68)],
    },
    {
      label: '跑步、骑行和大众比赛参与的人很多',
      description: '运动更多发生在公园、河岸和公共路线，普通居民也能持续加入。',
      signals: [signal('sportsCulture', 0.62, 0.64), signal('cyclingCulture', 0.82, 0.76), signal('natureAccess', 0.66, 0.62)],
    },
    {
      label: '体育不是城市身份的主轴',
      description: '你更希望城市因街市、手艺、文化或自然被记住，而不是靠赛事。',
      signals: [signal('sportsCulture', 0.2, 0.66), signal('marketCulture', 0.56, 0.56), signal('heritage', 0.58, 0.58)],
    },
  ]),
  createQuestion('economy', 'work-landscape', 'curated-economy-work-landscape', '如果长期在同一座城市工作，你更愿意每天经过哪种产业景观？', [
    {
      label: '港口、货车、仓库和换班的工厂',
      description: '货物与原料持续进出，城市节奏受班次、物流和生产计划影响。',
      signals: [signal('portEconomy', 0.84, 0.78), signal('manufacturingEconomy', 0.8, 0.74), signal('transportHub', 0.72, 0.68)],
    },
    {
      label: '校园、研发楼和不断出现的新公司',
      description: '年轻人、研究人员和创业团队频繁流动，转岗与试验新方向的机会更多。',
      signals: [signal('techEconomy', 0.88, 0.8), signal('universityCity', 0.78, 0.72), signal('opportunity', 0.84, 0.76)],
    },
    {
      label: '批发市场、小工坊和沿街服务业',
      description: '大量小商户依靠本地顾客和周边乡镇经营，熟人网络与家庭生意很重要。',
      signals: [signal('marketCulture', 0.86, 0.8), signal('communityLife', 0.74, 0.68), signal('agricultureEconomy', 0.64, 0.62)],
    },
  ]),

  createQuestion('lifeStage', 'long-term-city-fit', 'curated-life-stage-long-term-fit', '考虑五年以上的长期生活，你更希望城市提供哪一种底盘？', [
    {
      label: '稳定产业、熟悉街区和长期邻里关系',
      description: '工作与生活半径变化不大，熟人网络和本地服务能持续积累。',
      signals: [signal('communityLife', 0.84, 0.78), signal('slowPace', 0.74, 0.68), signal('manufacturingEconomy', 0.64, 0.62)],
    },
    {
      label: '不断出现新工作、新居民和新公共设施',
      description: '城市持续扩张，换工作、认识新朋友和接触新文化的机会更多。',
      signals: [signal('opportunity', 0.9, 0.82), signal('urbanIntensity', 0.78, 0.72), signal('openness', 0.72, 0.68)],
    },
    {
      label: '较低生活成本，靠近自然且日常不需要挤',
      description: '住房压力较小，通勤短，附近有山水、公园或开放乡野可以频繁使用。',
      signals: [signal('affordability', 0.9, 0.82), signal('natureAccess', 0.82, 0.76), signal('quietness', 0.78, 0.72)],
    },
  ]),
  createQuestion('urbanForm', 'growth-shape', 'curated-urban-growth-shape', '城市要容纳下一批新居民时，你更希望它整体怎样长大？', [
    {
      label: '在现有街区内加密，沿公交和步行路线补住房',
      description: '新住宅插入已建成的街道，学校、商店和交通不必等很多年才出现。',
      signals: [signal('compactUrban', 0.9, 0.82), signal('transit', 0.8, 0.74), signal('walkability', 0.78, 0.72)],
    },
    {
      label: '在车站或城市边缘建一个功能完整的新的城市功能区',
      description: '道路、住宅、学校和商业一起规划，城市以清晰边界整体向外增加。',
      signals: [signal('modernDistrict', 0.88, 0.8), signal('planningCulture', 0.76, 0.7), signal('transit', 0.7, 0.66)],
    },
    {
      label: '沿公路低密度扩展，每户有较大院落和停车位',
      description: '居住空间更分散，日常更多依赖汽车，但单户住宅和绿地面积更大。',
      signals: [signal('urbanIntensity', 0.22, 0.68), signal('transit', 0.24, 0.64), signal('affordability', 0.68, 0.6)],
    },
  ]),

  createQuestion('governance', 'water-adaptation', 'curated-governance-water-adaptation', '如果城市需要长期应对暴雨和涨水，你更支持哪种建设顺序？', [
    {
      label: '先恢复湿地、河道和可渗水地面',
      description: '让雨水有地方停留和慢慢排走，公园与河岸同时承担调蓄功能。',
      signals: [signal('water', 0.9, 0.82), signal('greenGovernance', 0.9, 0.82), signal('planningCulture', 0.72, 0.68)],
    },
    {
      label: '先加固堤坝、泵站和排水管网',
      description: '用工程设施把水尽快挡在外侧或排走，优先保证已建成区安全。',
      signals: [signal('water', 0.72, 0.7), signal('planningCulture', 0.82, 0.76), signal('safety', 0.76, 0.7)],
    },
    {
      label: '先限制低洼地新建住宅，并把关键设施移高',
      description: '不继续把人和医院、学校放到风险最高的位置，长期减少暴露。',
      signals: [signal('water', 0.64, 0.66), signal('safety', 0.88, 0.8), signal('greenGovernance', 0.6, 0.62)],
    },
  ]),

  createQuestion('networks', 'regional-role', 'curated-networks-regional-role', '在城市与周边地区的关系里，你更希望它扮演哪种角色？', [
    {
      label: '周边来办事、看病、上学和消费的中心',
      description: '医院、学校、市场和公共服务覆盖较大腹地，日常有大量周边居民进出。',
      signals: [signal('regionalHub', 0.9, 0.82), signal('transportHub', 0.68, 0.64), signal('communityLife', 0.62, 0.58)],
    },
    {
      label: '区域产业链中的制造和物流节点',
      description: '工厂、仓储和运输线路与邻近城市紧密连接，就业受订单和供应链影响。',
      signals: [signal('manufacturingEconomy', 0.86, 0.8), signal('transportHub', 0.82, 0.76), signal('portEconomy', 0.58, 0.58)],
    },
    {
      label: '承接游客、远程来客和跨城换乘的门户',
      description: '车站、机场、景区和酒店构成重要经济，城市与外部市场联系紧密。',
      signals: [signal('tourismEconomy', 0.86, 0.8), signal('internationalLinks', 0.76, 0.72), signal('transportHub', 0.78, 0.72)],
    },
  ]),

  createQuestion('dailyLife', 'food-rhythm', 'curated-daily-food-rhythm', '一座城市的日常饮食节奏，你更希望它围绕什么展开？', [
    {
      label: '早餐摊和市场先热闹，午后慢慢收下来',
      description: '清早的粉面、早点、买菜和熟人招呼构成一天最鲜明的开始。',
      signals: [signal('breakfastCulture', 0.9, 0.82), signal('marketCulture', 0.82, 0.76), signal('slowPace', 0.62, 0.6)],
    },
    {
      label: '白天普通，入夜后餐饮和夜宵才集中出现',
      description: '下班后人群重新回到街上，大排档、烧烤和夜宵摊持续到很晚。',
      signals: [signal('nightMarketCulture', 0.9, 0.82), signal('nightlife', 0.76, 0.7), signal('food', 0.8, 0.74)],
    },
    {
      label: '咖啡馆、面包店和轻食贯穿白天',
      description: '早餐和午餐较灵活，人们更常在咖啡馆、烘焙店或商场里解决。',
      signals: [signal('cafeCulture', 0.9, 0.82), signal('urbanIntensity', 0.68, 0.64), signal('breakfastCulture', 0.48, 0.52)],
    },
  ]),
  createQuestion('dailyLife', 'weekend-half-day', 'curated-daily-weekend-half-day', '休息日只有半天，你更希望城市把你带向哪种日常？', [
    {
      label: '旧街、市场和小吃摊一路慢慢逛',
      description: '路线不长，边走边吃，能不断遇到老店、摊主和街坊。',
      signals: [signal('oldTownFabric', 0.78, 0.72), signal('marketCulture', 0.84, 0.78), signal('food', 0.8, 0.74)],
    },
    {
      label: '去城市边缘看山、水或成片绿地',
      description: '半天足够到达自然边界，散步、骑行或坐着看风景是主要目的。',
      signals: [signal('natureAccess', 0.9, 0.82), signal('water', 0.68, 0.64), signal('mountain', 0.65, 0.62)],
    },
    {
      label: '在新商场、影院和室内场馆待一下午',
      description: '吃饭、购物和娱乐集中在同一建筑群，天气对行程影响较小。',
      signals: [signal('modernDistrict', 0.86, 0.78), signal('urbanIntensity', 0.72, 0.68), signal('cafeCulture', 0.6, 0.58)],
    },
  ]),

  createQuestion('society', 'neighbor-visibility', 'curated-society-neighbor-visibility', '在住处周边，你更希望邻里关系保持哪种可见度？', [
    {
      label: '彼此认识，常一起吃饭、帮忙和照看孩子',
      description: '熟人网络延伸到楼道、市场和公共空间，日常事情常由邻居互相协助。',
      signals: [signal('communityLife', 0.9, 0.82), signal('familyFriendly', 0.74, 0.7), signal('slowPace', 0.62, 0.6)],
    },
    {
      label: '见面会打招呼，但大多数时间互不打扰',
      description: '邻里关系礼貌而稳定，私人空间清楚，遇到事情主要依靠正式服务。',
      signals: [signal('quietness', 0.82, 0.76), signal('safety', 0.7, 0.66), signal('communityLife', 0.48, 0.54)],
    },
    {
      label: '住户流动快，身边总有不同口音和新面孔',
      description: '邻里关系开放但较短暂，新居民、新店铺和新习惯持续进入街区。',
      signals: [signal('diversity', 0.86, 0.8), signal('openness', 0.84, 0.78), signal('communityLife', 0.58, 0.6)],
    },
  ]),
];
