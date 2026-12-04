import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 第三轮补题：每类两道，强调城市级结构差异，避免同城内设施清单。
export const curatedRoundThreeQuestions: Question[] = [
  createQuestion('climate', 'season-transition', 'round3-climate-season-transition', '春秋换季时，你更适应哪种天气变化？', [
    {
      label: '冷热慢慢过渡，给身体和衣柜留出时间',
      description: '换季持续数周，温度起伏不猛烈，日常安排不会被突然打断。',
      signals: [signal('seasonality', 0.58, 0.58), signal('warmth', 0.55, 0.5), signal('sunshine', 0.58, 0.48)],
    },
    {
      label: '几场雨或一阵风后迅速进入下一季',
      description: '温度和湿度变化很快，常用衣物、通勤和户外计划需要频繁调整。',
      signals: [signal('seasonality', 0.9, 0.78), signal('humidity', 0.7, 0.62)],
    },
    {
      label: '季节差别不大，全年体感相对稳定',
      description: '不用为明显的冷暖切换准备太多衣物，生活更依赖日常天气而不是季节。',
      signals: [signal('seasonality', 0.2, 0.72), signal('warmth', 0.72, 0.62), signal('sunshine', 0.66, 0.55)],
    },
  ]),
  createQuestion('climate', 'weather-preparation', 'round3-climate-weather-prep', '出门前你更希望天气准备接近哪一种？', [
    {
      label: '多数时候天气稳定，带一把伞就能应付',
      description: '日常降水不频繁，天气预报变化小，通勤和户外安排容易预期。',
      signals: [signal('humidity', 0.38, 0.6), signal('seasonality', 0.35, 0.58), signal('sunshine', 0.76, 0.66)],
    },
    {
      label: '经常闷热潮湿，需要防晒、除湿和备用衣物',
      description: '空气湿度高，夏季身体感受明显，室内常依赖空调或除湿设备。',
      signals: [signal('warmth', 0.82, 0.72), signal('humidity', 0.9, 0.82)],
    },
    {
      label: '冬季保暖和防滑是长期准备，夏季相对短暂',
      description: '寒冷季节占据生活重心，厚衣、取暖和冰雪天气会影响出行。',
      signals: [signal('warmth', 0.16, 0.78), signal('seasonality', 0.88, 0.78)],
    },
  ]),
  createQuestion('geography', 'city-edge', 'round3-geo-city-edge', '周末去城市边缘，你更希望遇到哪种自然边界？', [
    {
      label: '开阔海面、沙滩或连续海岸线',
      description: '方向感被海平线打开，风、潮汐和盐分成为城市日常的一部分。',
      signals: [signal('coastal', 0.92, 0.82), signal('waterfrontLife', 0.82, 0.76)],
    },
    {
      label: '大河、湖岸或湿地连着城区',
      description: '水体沿城市展开，桥、步道和亲水平台把生活带到岸边。',
      signals: [signal('water', 0.86, 0.8), signal('lake', 0.7, 0.65), signal('riverDelta', 0.58, 0.58)],
    },
    {
      label: '山脚、林地和起伏的郊野',
      description: '城市很快接上坡地、树林和登山路，高处可以回看整片城区。',
      signals: [signal('mountain', 0.88, 0.8), signal('natureAccess', 0.84, 0.78), signal('hillTown', 0.62, 0.62)],
    },
  ]),
  createQuestion('geography', 'walking-gradient', 'round3-geo-walking-gradient', '每天步行时，你更接受哪种地形起伏？', [
    {
      label: '地势平坦，长距离走路也省力',
      description: '道路高差小，骑车、推车和老人步行都更容易。',
      signals: [signal('mountain', 0.16, 0.7), signal('hillTown', 0.15, 0.7), signal('walkability', 0.78, 0.68)],
    },
    {
      label: '轻微起伏，偶尔上坡能看到更远',
      description: '坡道不连续但能改变视线，城市空间有层次，日常又不至于太费力。',
      signals: [signal('mountain', 0.5, 0.56), signal('hillTown', 0.56, 0.6), signal('natureAccess', 0.62, 0.58)],
    },
    {
      label: '坡多、台阶多，城市顺着地形折叠',
      description: '不同楼层可能通向不同街道，通勤需要体力，但高处视野很有辨识度。',
      signals: [signal('mountain', 0.9, 0.82), signal('hillTown', 0.9, 0.82)],
    },
  ]),
  createQuestion('urbanForm', 'road-orientation', 'round3-urban-road-orientation', '在陌生城区里，你更喜欢哪种道路方向感？', [
    {
      label: '横平竖直，走过几条街就能判断方位',
      description: '路口规律、街区清楚，迷路后也容易重新找回方向。',
      signals: [signal('gridStreet', 0.9, 0.82), signal('walkability', 0.72, 0.66)],
    },
    {
      label: '几条大道向外放射，中心很容易辨认',
      description: '道路从核心区域展开，城市方向围绕中心地标组织。',
      signals: [signal('urbanIntensity', 0.76, 0.68), signal('transit', 0.7, 0.64), signal('regionalHub', 0.58, 0.56)],
    },
    {
      label: '街巷顺着地形弯曲，每个路口都有变化',
      description: '道路不追求最短，转角、坡度和院落让城市需要慢慢熟悉。',
      signals: [signal('organicStreet', 0.9, 0.82), signal('oldTownFabric', 0.72, 0.68)],
    },
  ]),
  createQuestion('urbanForm', 'block-scale', 'round3-urban-block-scale', '日常街区尺度，你更喜欢哪一种？', [
    {
      label: '小街区、密路网，转角常有小店',
      description: '步行路线多，街角商业和公共空间分散，走一段就能换一种气氛。',
      signals: [signal('compactUrban', 0.88, 0.8), signal('walkability', 0.84, 0.76), signal('marketCulture', 0.62, 0.58)],
    },
    {
      label: '大街区、宽道路，功能集中在几个入口',
      description: '住宅、商业和办公各自成片，内部空间完整，但步行绕行距离更长。',
      signals: [signal('modernDistrict', 0.76, 0.7), signal('urbanIntensity', 0.58, 0.58), signal('compactUrban', 0.24, 0.62)],
    },
    {
      label: '街区大小不一，旧巷、市场和单位院交错',
      description: '空间边界不规则，日常生活需要靠熟悉路线而不是统一规划。',
      signals: [signal('organicStreet', 0.72, 0.68), signal('oldTownFabric', 0.76, 0.7), signal('communityLife', 0.62, 0.56)],
    },
  ]),
  createQuestion('architecture', 'material-palette', 'round3-arch-material-palette', '城市街景的主材，你更希望以什么为主？', [
    {
      label: '石材、木材和较深的坡屋顶',
      description: '建筑表面有自然纹理，屋檐和墙面与山地、树木联系紧密。',
      signals: [signal('traditionalArchitecture', 0.86, 0.8), signal('heritage', 0.68, 0.64)],
    },
    {
      label: '砖墙、钢材和可见的旧结构',
      description: '建筑尺度偏大，厂房、仓库和铁路设施常被重新使用。',
      signals: [signal('industrialHeritage', 0.88, 0.82), signal('adaptiveReuse', 0.74, 0.7)],
    },
    {
      label: '浅色墙面、玻璃和成片现代立面',
      description: '街道视觉更轻，商业和公共建筑更新，夜间灯光效果明显。',
      signals: [signal('modernDistrict', 0.9, 0.82), signal('urbanIntensity', 0.66, 0.62)],
    },
  ]),
  createQuestion('architecture', 'street-face', 'round3-arch-street-face', '沿街建筑与道路的关系，你更喜欢哪一种？', [
    {
      label: '建筑紧贴人行道，底层店铺连续开放',
      description: '门窗、招牌和摊位直接面向街道，步行时不断有可看可停的内容。',
      signals: [signal('oldTownFabric', 0.78, 0.72), signal('walkability', 0.82, 0.74), signal('marketCulture', 0.7, 0.64)],
    },
    {
      label: '建筑后退留出广场，公共空间更开阔',
      description: '楼体与人行道之间有树、座椅或小广场，街道尺度更松。',
      signals: [signal('publicSpace', 0.84, 0.78), signal('modernDistrict', 0.7, 0.66)],
    },
    {
      label: '院落和围墙控制边界，入口藏在街巷里',
      description: '从外面看不到完整院内生活，转进巷子后才逐渐展开。',
      signals: [signal('traditionalArchitecture', 0.76, 0.7), signal('organicStreet', 0.66, 0.64), signal('quietness', 0.62, 0.58)],
    },
  ]),
  createQuestion('history', 'growth-clue', 'round3-history-growth-clue', '了解一座城市怎样兴起时，你更愿意先看哪种证据？', [
    {
      label: '码头、商路和早期市场的位置',
      description: '货物、旅人和交易如何聚集成街区，能解释城市的第一次扩张。',
      signals: [signal('portEconomy', 0.78, 0.72), signal('waterfrontLife', 0.7, 0.66), signal('heritage', 0.64, 0.62)],
    },
    {
      label: '铁路、厂房和第一代工人住宅',
      description: '生产和运输怎样吸引人口，能从站点、车间和宿舍一路读出来。',
      signals: [signal('industrialHeritage', 0.9, 0.82), signal('transportHub', 0.72, 0.68)],
    },
    {
      label: '旧行政中心、学校和公共建筑',
      description: '行政与公共服务如何吸引周边人口，能解释中心城区的形成。',
      signals: [signal('heritage', 0.82, 0.76), signal('regionalHub', 0.66, 0.62), signal('gridStreet', 0.58, 0.58)],
    },
  ]),
  createQuestion('history', 'memory-source', 'round3-history-memory-source', '一座城市讲自己的过去时，你更愿意相信哪种材料？', [
    {
      label: '普通家庭的口述、照片和旧物件',
      description: '从居住、工作和迁徙经历里理解城市变化，记忆更贴近日常。',
      signals: [signal('communityLife', 0.82, 0.74), signal('museumScene', 0.7, 0.66), signal('heritage', 0.62, 0.6)],
    },
    {
      label: '机器、工装、班次表和工人住宅',
      description: '生产现场和劳动生活留下的实物，能说明城市如何被产业组织。',
      signals: [signal('industrialHeritage', 0.88, 0.82), signal('manufacturingEconomy', 0.72, 0.68)],
    },
    {
      label: '地层、遗址和考古出土物',
      description: '从更早的聚落、器物和地形线索理解城市选址与长期变化。',
      signals: [signal('heritage', 0.9, 0.82), signal('museumScene', 0.74, 0.68)],
    },
  ]),
  createQuestion('culture', 'cultural-night', 'round3-culture-cultural-night', '晚上的文化活动，你更愿意从哪种地方开始？', [
    {
      label: '夜市、大排档和街头演出',
      description: '吃饭、散步和看表演混在同一条街上，参与门槛低。',
      signals: [signal('nightMarketCulture', 0.86, 0.8), signal('festivalCulture', 0.7, 0.64), signal('nightlife', 0.7, 0.64)],
    },
    {
      label: '剧院、音乐厅或艺术影院',
      description: '活动有固定节目单和观众席，夜晚围绕演出时间展开。',
      signals: [signal('performingArts', 0.88, 0.8), signal('nightlife', 0.68, 0.62)],
    },
    {
      label: '书店、茶馆和安静的小型展馆',
      description: '夜间活动以阅读、聊天和慢速观看为主，不需要持续热闹。',
      signals: [signal('quietness', 0.76, 0.7), signal('teaCulture', 0.65, 0.62), signal('indieCulture', 0.66, 0.62)],
    },
  ]),
  createQuestion('culture', 'festival-origin', 'round3-culture-festival-origin', '城市节庆更吸引你的是哪一种来源？', [
    {
      label: '地方信仰、村落传统和长期仪式',
      description: '活动与旧街区、宗族或社区记忆相连，参与者有稳定的代际关系。',
      signals: [signal('festivalCulture', 0.82, 0.76), signal('religiousHeritage', 0.72, 0.68), signal('communityLife', 0.72, 0.66)],
    },
    {
      label: '物产、食物和季节性的市集',
      description: '节庆围绕收获、食材和手艺展开，居民与周边农户共同参与。',
      signals: [signal('marketCulture', 0.82, 0.76), signal('food', 0.76, 0.7), signal('agricultureEconomy', 0.68, 0.64)],
    },
    {
      label: '音乐、艺术、体育和城市品牌活动',
      description: '活动面向更广泛观众，外来游客、媒体和商业机构参与更多。',
      signals: [signal('performingArts', 0.72, 0.66), signal('sportsCulture', 0.68, 0.64), signal('tourismEconomy', 0.72, 0.66)],
    },
  ]),
  createQuestion('economy', 'employment-structure', 'round3-econ-employment-structure', '你更希望城市的就业结构接近哪一种？', [
    {
      label: '少数大型企业支撑稳定岗位',
      description: '职业路径清楚，收入和城市节奏受主导企业影响明显。',
      signals: [signal('manufacturingEconomy', 0.68, 0.64), signal('resourceEconomy', 0.62, 0.6), signal('opportunity', 0.56, 0.56)],
    },
    {
      label: '大量小企业和商户分散经营',
      description: '就业机会分布在餐饮、零售、物流和服务业，熟人介绍很重要。',
      signals: [signal('marketCulture', 0.82, 0.76), signal('communityLife', 0.72, 0.66), signal('opportunity', 0.62, 0.6)],
    },
    {
      label: '高校、研究机构和初创公司持续出现',
      description: '新职业、新团队和学习机会更多，年轻人和专业人才不断流入。',
      signals: [signal('universityCity', 0.82, 0.76), signal('techEconomy', 0.82, 0.76), signal('opportunity', 0.82, 0.74)],
    },
  ]),
  createQuestion('economy', 'workday-street', 'round3-econ-workday-street', '工作日白天，你更愿意看到城市街道由什么主导？', [
    {
      label: '换班人流、厂门和通勤班车',
      description: '生产班次决定街道人流，早餐店、公交和园区服务围绕工厂运行。',
      signals: [signal('manufacturingEconomy', 0.86, 0.8), signal('transportHub', 0.64, 0.6)],
    },
    {
      label: '写字楼、地铁口和连续办公区',
      description: '通勤集中在固定时段，午餐、咖啡和商务服务围绕办公人群。',
      signals: [signal('transit', 0.82, 0.76), signal('urbanIntensity', 0.76, 0.7), signal('opportunity', 0.72, 0.66)],
    },
    {
      label: '市场、货车和批发配送',
      description: '交易和物流先启动，商铺、仓库和配送车辆构成白天的节奏。',
      signals: [signal('marketCulture', 0.84, 0.78), signal('transportHub', 0.72, 0.66), signal('agricultureEconomy', 0.58, 0.56)],
    },
  ]),
  createQuestion('dailyLife', 'morning-start', 'round3-daily-morning-start', '工作日早晨，你更希望城市怎样醒来？', [
    {
      label: '早餐摊和市场先热闹，街上都是熟人',
      description: '买早餐、买菜和短聊集中发生，城市从生活街区开始苏醒。',
      signals: [signal('breakfastCulture', 0.86, 0.8), signal('marketCulture', 0.72, 0.68), signal('communityLife', 0.66, 0.62)],
    },
    {
      label: '通勤人流迅速涌向车站和办公区',
      description: '早餐更偏向带走或快速解决，城市节奏由交通和上班时间驱动。',
      signals: [signal('transit', 0.84, 0.78), signal('urbanIntensity', 0.72, 0.68), signal('breakfastCulture', 0.52, 0.52)],
    },
    {
      label: '街道起步较晚，午后和晚上才真正热闹',
      description: '白天节奏松弛，餐饮、社交和娱乐更集中在傍晚以后。',
      signals: [signal('slowPace', 0.76, 0.7), signal('nightlife', 0.68, 0.64), signal('nightMarketCulture', 0.56, 0.56)],
    },
  ]),
  createQuestion('dailyLife', 'evening-meal', 'round3-daily-evening-meal', '工作日晚饭，你更希望城市提供哪种场景？', [
    {
      label: '回家路上顺手买菜，在附近小店解决',
      description: '菜场、熟食店和社区餐馆集中在住处周边，晚饭与日常采购连在一起。',
      signals: [signal('marketCulture', 0.76, 0.7), signal('communityLife', 0.7, 0.64), signal('walkability', 0.72, 0.66)],
    },
    {
      label: '约人去夜市或小吃街边走边吃',
      description: '晚饭是夜间公共生活的一部分，摊位、人流和临时座位持续到较晚。',
      signals: [signal('nightMarketCulture', 0.88, 0.8), signal('food', 0.82, 0.76), signal('nightlife', 0.64, 0.6)],
    },
    {
      label: '在商场或餐馆集中区域正式吃一顿',
      description: '选择多、环境稳定，餐饮与购物、影院等室内活动组合在一起。',
      signals: [signal('modernDistrict', 0.72, 0.68), signal('food', 0.7, 0.64), signal('urbanIntensity', 0.64, 0.6)],
    },
  ]),
  createQuestion('society', 'newcomer-path', 'round3-society-newcomer-path', '刚搬到一座城市，你更愿意怎样进入当地生活？', [
    {
      label: '邻居或同事直接带你吃饭、认识附近的人',
      description: '熟人关系是主要入口，很快知道哪里买菜、办事和聚会。',
      signals: [signal('communityLife', 0.86, 0.78), signal('openness', 0.7, 0.66)],
    },
    {
      label: '通过公开活动、社团和兴趣小组认识人',
      description: '关系建立在共同活动上，不依赖一开始就有熟人。',
      signals: [signal('openness', 0.8, 0.74), signal('festivalCulture', 0.58, 0.56), signal('communityLife', 0.64, 0.6)],
    },
    {
      label: '保持礼貌距离，主要靠公共服务和线上渠道',
      description: '新环境更容易保持私人空间，认识人需要更长时间。',
      signals: [signal('openness', 0.48, 0.56), signal('safety', 0.7, 0.64), signal('quietness', 0.72, 0.66)],
    },
  ]),
  createQuestion('society', 'diversity-preference', 'round3-society-diversity-preference', '长期生活时，你更希望周围人群和文化氛围接近哪一种？', [
    {
      label: '本地人占多数，方言和共同习惯很明显',
      description: '社区关系稳定，外来者需要更长时间熟悉当地规则。',
      signals: [signal('strongIdentity', 0.82, 0.76), signal('communityLife', 0.72, 0.66), signal('diversity', 0.24, 0.62)],
    },
    {
      label: '本地人与外地人混住，口音和饮食多样',
      description: '不同来路的人共同使用市场、学校和公共空间，关系更开放。',
      signals: [signal('diversity', 0.84, 0.78), signal('openness', 0.76, 0.7), signal('marketCulture', 0.62, 0.58)],
    },
    {
      label: '经常遇到外国人、跨文化活动和新居民',
      description: '城市与外部联系紧密，公共空间和文化活动更国际化。',
      signals: [signal('internationalLinks', 0.86, 0.8), signal('diversity', 0.8, 0.74), signal('openness', 0.8, 0.72)],
    },
  ]),
  createQuestion('governance', 'growth-direction', 'round3-governance-growth-direction', '城市需要增长时，你更希望它往哪里走？', [
    {
      label: '优先加密已有街区，少占外围土地',
      description: '新增住宅和公共服务沿现有道路、公交和商业补齐。',
      signals: [signal('compactUrban', 0.86, 0.8), signal('planningCulture', 0.72, 0.66), signal('walkability', 0.7, 0.64)],
    },
    {
      label: '围绕车站建设功能完整的新片区',
      description: '住宅、商业、学校和交通一起规划，城市形成新的中心。',
      signals: [signal('modernDistrict', 0.86, 0.8), signal('transit', 0.78, 0.72), signal('planningCulture', 0.74, 0.68)],
    },
    {
      label: '优先扩展产业园和物流通道',
      description: '先扩大生产和运输空间，再逐步完善周边居住服务。',
      signals: [signal('manufacturingEconomy', 0.78, 0.72), signal('transportHub', 0.76, 0.7), signal('planningCulture', 0.56, 0.54)],
    },
  ]),
  createQuestion('governance', 'heritage-path', 'round3-governance-heritage-path', '一片有历史的街区需要更新时，你更支持哪种路径？', [
    {
      label: '保留街巷和居民生活，逐栋修缮',
      description: '优先改善排水、消防和住房，不把原有小店和住户整体迁走。',
      signals: [signal('preservationPolicy', 0.9, 0.82), signal('oldTownFabric', 0.84, 0.78), signal('communityLife', 0.72, 0.66)],
    },
    {
      label: '保留代表建筑，转成展馆和文化空间',
      description: '街区变得更面向游客，历史以展览和公共活动的方式被讲述。',
      signals: [signal('museumScene', 0.76, 0.7), signal('preservationPolicy', 0.62, 0.6), signal('tourismEconomy', 0.66, 0.62)],
    },
    {
      label: '保留少量记忆，其余重建为新社区',
      description: '优先解决住房和基础设施问题，让更多新居民进入中心区。',
      signals: [signal('modernDistrict', 0.84, 0.76), signal('preservationPolicy', 0.22, 0.66), signal('compactUrban', 0.62, 0.58)],
    },
  ]),
  createQuestion('symbols', 'local-pride-source', 'round3-symbol-local-pride-source', '本地人介绍家乡时，你更愿意听到哪种自豪来源？', [
    {
      label: '一家老厂、一项产品或一门制造手艺',
      description: '城市因长期生产某种东西被记住，产品与就业紧密相关。',
      signals: [signal('manufacturingEconomy', 0.82, 0.76), signal('industrialHeritage', 0.72, 0.68), signal('strongIdentity', 0.8, 0.74)],
    },
    {
      label: '旧城、古迹和长期延续的地方传统',
      description: '历史空间仍被居民使用，城市以时间积累形成辨识度。',
      signals: [signal('heritage', 0.88, 0.8), signal('preservationPolicy', 0.66, 0.62), signal('strongIdentity', 0.82, 0.76)],
    },
    {
      label: '球队、赛事、节庆或固定的城市活动',
      description: '居民按赛季或节庆定期聚集，共同关注形成城市身份。',
      signals: [signal('sportsCulture', 0.74, 0.68), signal('festivalCulture', 0.76, 0.7), signal('strongIdentity', 0.76, 0.7)],
    },
  ]),
  createQuestion('symbols', 'postcard-scene', 'round3-symbol-postcard-scene', '一张代表城市的海报，你更愿意它呈现什么？', [
    {
      label: '高楼、桥梁和夜间灯光',
      description: '城市以建设规模、交通和夜间活力形成第一印象。',
      signals: [signal('urbanIntensity', 0.84, 0.76), signal('modernDistrict', 0.7, 0.66), signal('strongIdentity', 0.74, 0.68)],
    },
    {
      label: '市场、旧街和早餐摊的日常',
      description: '没有单一地标，食物、叫卖和步行人群共同构成城市表情。',
      signals: [signal('marketCulture', 0.84, 0.78), signal('breakfastCulture', 0.72, 0.66), signal('strongIdentity', 0.8, 0.74)],
    },
    {
      label: '山脊、水面和城市边缘的自然',
      description: '地形和天气先进入画面，建筑只是嵌在山水之间。',
      signals: [signal('natureAccess', 0.86, 0.8), signal('water', 0.68, 0.64), signal('mountain', 0.68, 0.64)],
    },
  ]),
  createQuestion('networks', 'regional-link', 'round3-networks-regional-link', '你更希望城市与更大区域保持哪种关系？', [
    {
      label: '本地生活基本自足，不需要频繁跨城',
      description: '工作、购物、看病和朋友往来大多能在本城完成。',
      signals: [signal('regionalHub', 0.38, 0.62), signal('slowPace', 0.72, 0.66), signal('communityLife', 0.66, 0.62)],
    },
    {
      label: '依靠邻近大城市补足工作、医疗和文化',
      description: '跨城班次和通勤重要，但本城仍保有自己的生活节奏。',
      signals: [signal('regionalHub', 0.62, 0.6), signal('transportHub', 0.72, 0.66), signal('slowPace', 0.5, 0.54)],
    },
    {
      label: '本身就是区域中心和交通枢纽',
      description: '周边人口持续来办事、工作、换乘和消费，城市网络密度高。',
      signals: [signal('regionalHub', 0.9, 0.82), signal('transportHub', 0.88, 0.8), signal('opportunity', 0.7, 0.64)],
    },
  ]),
  createQuestion('networks', 'gateway-type', 'round3-networks-gateway-type', '城市作为对外门户时，你更喜欢哪种连接方式？', [
    {
      label: '高铁和城际铁路连接多个城市',
      description: '出行以固定班次和站点为中心，适合频繁往返周边。',
      signals: [signal('transportHub', 0.88, 0.8), signal('transit', 0.72, 0.66), signal('regionalHub', 0.72, 0.66)],
    },
    {
      label: '港口、码头和货运航线连接外部',
      description: '集装箱、仓库和航运构成城市产业，外部联系以货物为主。',
      signals: [signal('portEconomy', 0.9, 0.82), signal('internationalLinks', 0.7, 0.66), signal('transportHub', 0.72, 0.66)],
    },
    {
      label: '机场和跨区域商务往来更突出',
      description: '远距离出行频繁，酒店、会展和商务服务围绕机场与国际连接发展。',
      signals: [signal('internationalLinks', 0.9, 0.82), signal('transportHub', 0.78, 0.72), signal('tourismEconomy', 0.6, 0.58)],
    },
  ]),
  createQuestion('lifeStage', 'settlement-pattern', 'round3-life-settlement-pattern', '考虑长期定居，你更希望职业与生活形成哪种关系？', [
    {
      label: '在本地稳定工作，生活圈长期不变',
      description: '熟悉同事、街区和公共服务，职业和家庭都围绕同一片区域积累。',
      signals: [signal('communityLife', 0.82, 0.76), signal('slowPace', 0.7, 0.64), signal('affordability', 0.72, 0.66)],
    },
    {
      label: '保持职业流动，随时可能换工作或城市',
      description: '更看重机会、交通和租赁灵活性，不把长期住房作为唯一目标。',
      signals: [signal('opportunity', 0.86, 0.78), signal('transit', 0.76, 0.7), signal('urbanIntensity', 0.7, 0.64)],
    },
    {
      label: '远程工作，住处优先靠近自然和低成本生活',
      description: '工作不必依赖本地公司密度，可以选择更安静、自然或便宜的地方。',
      signals: [signal('techEconomy', 0.64, 0.6), signal('natureAccess', 0.82, 0.76), signal('quietness', 0.8, 0.72)],
    },
  ]),
  createQuestion('lifeStage', 'care-access', 'round3-life-care-access', '家里需要长期看病或照护时，你更希望城市怎样组织服务？', [
    {
      label: '主要医院和照护机构集中在中心区',
      description: '资源集中、选择多，但从较远住处过去需要更长时间。',
      signals: [signal('transit', 0.72, 0.66), signal('urbanIntensity', 0.7, 0.64), signal('familyFriendly', 0.6, 0.58)],
    },
    {
      label: '多个片区都有基础医疗和社区照护',
      description: '日常复诊和服务可以就近解决，复杂问题再转去中心医院。',
      signals: [signal('familyFriendly', 0.82, 0.76), signal('communityLife', 0.74, 0.68), signal('walkability', 0.68, 0.64)],
    },
    {
      label: '靠近铁路或高速，方便去更大城市看专科',
      description: '本地服务有限，但跨城交通稳定，长期复诊可以按班次安排。',
      signals: [signal('transportHub', 0.82, 0.76), signal('regionalHub', 0.68, 0.64), signal('familyFriendly', 0.62, 0.6)],
    },
  ]),
];
