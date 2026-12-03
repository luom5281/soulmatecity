import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const historyQuestions: Question[] = [
  createQuestion(
    'history',
    'old-city-renewal',
    'hst-001',
    '哪些旧城更新做法你会愿意支持？',
    [
      {
        label: '保留不同年代的建筑，让街区留下连续的时间痕迹',
        signals: [signal('heritage', 0.9, 0.8), signal('oldTownFabric', 0.9, 0.8)],
      },
      {
        label: '用清楚的展陈和导览，把街区历史按时间顺序讲明白',
        signals: [signal('heritage', 0.75, 0.7), signal('museumScene', 0.65, 0.45)],
      },
      {
        label: '只保留少量代表建筑，其余空间改为新的公共功能',
        signals: [signal('adaptiveReuse', 0.75, 0.6), signal('publicSpace', 0.7, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'archaeological-site-visit',
    'hst-002',
    '参观一处考古遗址时，你会愿意参加哪些项目？',
    [
      {
        label: '按发掘现场的原状参观，观察地层和遗迹范围',
        signals: [signal('heritage', 0.9, 0.8), signal('tourismEconomy', 0.75, 0.35)],
      },
      {
        label: '参加动手复原活动，体验器物整理或拼接',
        signals: [signal('museumScene', 0.8, 0.65), signal('creativity', 0.65, 0.5)],
      },
      {
        label: '先看数字化沙盘，再到现场走一圈',
        signals: [signal('museumScene', 0.75, 0.65), signal('heritage', 0.75, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'industrial-reuse-use',
    'hst-003',
    '旧厂房和仓库改造后，你会愿意常去哪些空间？',
    [
      {
        label: '保留机器、轨道和墙面痕迹的生产现场',
        signals: [signal('industrialHeritage', 0.9, 0.85), signal('adaptiveReuse', 0.6, 0.6)],
      },
      {
        label: '系统介绍生产工艺和产品历史的展馆',
        signals: [signal('industrialHeritage', 0.65, 0.75), signal('museumScene', 0.75, 0.65)],
      },
      {
        label: '由旧厂房改成的开放工作室、剧场或社区空间',
        signals: [signal('adaptiveReuse', 0.9, 0.8), signal('publicSpace', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'religious-site-use',
    'hst-004',
    '面对仍在使用的宗教场所，你会接受哪些参观方式？',
    [
      {
        label: '只在开放时段安静参观，不进入正在进行的仪式',
        signals: [signal('religiousHeritage', 0.85, 0.75), signal('quietness', 0.6, 0.4)],
      },
      {
        label: '参加公开讲解，了解建筑空间与仪式的关系',
        signals: [signal('religiousHeritage', 0.6, 0.7), signal('heritage', 0.65, 0.55)],
      },
      {
        label: '跟随社区活动，在非仪式区域体验日常使用',
        signals: [signal('religiousHeritage', 0.85, 0.7), signal('communityLife', 0.75, 0.6)],
      },
    ],
  ),
  createQuestion(
    'history',
    'old-town-walk-route',
    'hst-005',
    '你愿意花半天走哪些旧城街巷？',
    [
      {
        label: '窄街、老铺面和院落相连的生活街区',
        signals: [signal('oldTownFabric', 0.9, 0.85), signal('communityLife', 0.65, 0.55)],
      },
      {
        label: '由城墙、城门或护城河遗址串成的路线',
        signals: [signal('heritage', 0.9, 0.8), signal('preservationPolicy', 0.5, 0.35)],
      },
      {
        label: '由旧厂房、货场和铁路支线串成的路线',
        signals: [signal('industrialHeritage', 0.9, 0.8), signal('heritage', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'collective-memory-exhibition',
    'hst-006',
    '一座城市的集体记忆展，你会愿意看哪些内容？',
    [
      {
        label: '普通人的日记、票证和家庭照片',
        signals: [signal('heritage', 0.7, 0.65), signal('communityLife', 0.75, 0.65)],
      },
      {
        label: '重大工程或产业变迁中的工人访谈',
        signals: [signal('industrialHeritage', 0.65, 0.75), signal('communityLife', 0.65, 0.55)],
      },
      {
        label: '不同年代居民对同一街区变化的回忆',
        signals: [signal('oldTownFabric', 0.75, 0.65), signal('heritage', 0.7, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'historical-narrative-angle',
    'hst-007',
    '你愿意从哪些角度了解一座城市的历史？',
    [
      {
        label: '从普通居民的日常变化讲起',
        signals: [signal('heritage', 0.7, 0.6), signal('communityLife', 0.8, 0.7)],
      },
      {
        label: '从产业、技术和工程的变迁讲起',
        signals: [signal('industrialHeritage', 0.8, 0.7), signal('manufacturingEconomy', 0.75, 0.45)],
      },
      {
        label: '从建筑风格和空间形态的变化讲起',
        signals: [signal('heritage', 0.75, 0.65), signal('traditionalArchitecture', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'on-site-history-interpretation',
    'hst-008',
    '获取城市历史信息时，你会愿意停留在哪些现场方式？',
    [
      {
        label: '阅读遗址现场的文字牌，直接观察实物遗迹',
        signals: [signal('heritage', 0.85, 0.75)],
      },
      {
        label: '进入修复后的建筑，观看模型、影像和展陈',
        signals: [signal('adaptiveReuse', 0.75, 0.65), signal('museumScene', 0.65, 0.55)],
      },
      {
        label: '跟随熟悉街区的居民导览员边走边听',
        signals: [signal('communityLife', 0.75, 0.65), signal('heritage', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'history-walk-theme',
    'hst-009',
    '历史主题漫步中，你会愿意选择哪些线索？',
    [
      {
        label: '老店铺、手工作坊和行业行会旧址',
        signals: [signal('heritage', 0.75, 0.65), signal('marketCulture', 0.8, 0.55)],
      },
      {
        label: '学校、医院、会堂等公共服务建筑',
        signals: [signal('heritage', 0.7, 0.6), signal('publicSpace', 0.5, 0.4)],
      },
      {
        label: '居住院落、巷道和邻里生活空间',
        signals: [signal('oldTownFabric', 0.9, 0.8), signal('communityLife', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'religious-heritage-content',
    'hst-010',
    '宗教遗产内容中，你会愿意看哪些部分？',
    [
      {
        label: '建筑空间、装饰细节与修复工艺',
        signals: [signal('religiousHeritage', 0.8, 0.75), signal('traditionalArchitecture', 0.7, 0.6)],
      },
      {
        label: '节庆、音乐和公共仪式的现场记录',
        signals: [signal('religiousHeritage', 0.7, 0.6), signal('festivalCulture', 0.75, 0.55)],
      },
      {
        label: '不同类型宗教场所并置形成的街区关系',
        signals: [signal('religiousHeritage', 0.8, 0.7), signal('diversity', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'street-history-signs',
    'hst-011',
    '街头历史说明牌上，你会愿意看到哪些信息？',
    [
      {
        label: '居民生活故事，而不只是年代和事件',
        signals: [signal('communityLife', 0.7, 0.6), signal('heritage', 0.6, 0.55)],
      },
      {
        label: '旧建筑原来的用途和改造前后的差异',
        signals: [signal('adaptiveReuse', 0.75, 0.65), signal('oldTownFabric', 0.65, 0.55)],
      },
      {
        label: '把分散遗址串成一条路线的小地图',
        signals: [signal('heritage', 0.7, 0.6), signal('walkability', 0.5, 0.4)],
      },
    ],
  ),
  createQuestion(
    'history',
    'historic-building-use',
    'hst-012',
    '老建筑保护中，你会愿意接受哪些使用方式？',
    [
      {
        label: '维持原貌，只做结构和防火修缮',
        signals: [signal('preservationPolicy', 0.9, 0.8), signal('heritage', 0.8, 0.75)],
      },
      {
        label: '保留外壳，内部改为展馆或社区服务',
        signals: [signal('adaptiveReuse', 0.85, 0.75), signal('oldTownFabric', 0.65, 0.55)],
      },
      {
        label: '拆除部分非历史加建，恢复公共庭院',
        signals: [signal('publicSpace', 0.75, 0.65), signal('preservationPolicy', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'industrial-heritage-scene',
    'hst-013',
    '工业遗产中，你会愿意使用哪些场景？',
    [
      {
        label: '保留生产线并开放参观的车间',
        signals: [signal('industrialHeritage', 0.9, 0.8), signal('museumScene', 0.7, 0.6)],
      },
      {
        label: '由厂房改成的周末市集和演出场地',
        signals: [signal('adaptiveReuse', 0.8, 0.7), signal('marketCulture', 0.65, 0.55)],
      },
      {
        label: '由旧工业空间改造的公园和滨水步道',
        signals: [signal('adaptiveReuse', 0.75, 0.65), signal('waterfrontLife', 0.75, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'historical-reading',
    'hst-014',
    '关于城市历史，你会愿意读哪些内容？',
    [
      {
        label: '居民口述史与街区生活记录',
        signals: [signal('communityLife', 0.75, 0.65), signal('heritage', 0.7, 0.65)],
      },
      {
        label: '建筑测绘、旧地图和空间变迁分析',
        signals: [signal('preservationPolicy', 0.7, 0.6), signal('heritage', 0.75, 0.65)],
      },
      {
        label: '产业史、技术史与劳动故事',
        signals: [signal('industrialHeritage', 0.8, 0.7), signal('manufacturingEconomy', 0.75, 0.45)],
      },
    ],
  ),
  createQuestion(
    'history',
    'layered-city-observation',
    'hst-015',
    '观察城市历史层叠时，你会愿意用哪些方法？',
    [
      {
        label: '在同一街区寻找不同年代的立面与材料',
        signals: [signal('heritage', 0.8, 0.7), signal('oldTownFabric', 0.75, 0.65)],
      },
      {
        label: '沿旧道路或水系看城市边界如何扩展',
        signals: [signal('heritage', 0.75, 0.65), signal('organicStreet', 0.75, 0.45)],
      },
      {
        label: '比较旧城与新区的公共空间布局',
        signals: [signal('oldTownFabric', 0.65, 0.55), signal('modernDistrict', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'memorial-space-use',
    'hst-016',
    '纪念性空间中，你会愿意参加哪些活动？',
    [
      {
        label: '安静阅读名字、碑文和档案',
        signals: [signal('heritage', 0.75, 0.65), signal('quietness', 0.6, 0.5)],
      },
      {
        label: '参加公共讲座和纪念活动',
        signals: [signal('communityLife', 0.7, 0.6), signal('heritage', 0.65, 0.55)],
      },
      {
        label: '把纪念空间与日常散步、休憩结合',
        signals: [signal('publicSpace', 0.8, 0.7), signal('heritage', 0.55, 0.45)],
      },
    ],
  ),
  createQuestion(
    'history',
    'adaptive-reuse-experience',
    'hst-017',
    '旧建筑再生项目里，你会愿意体验哪些空间？',
    [
      {
        label: '由旧建筑改成的社区图书馆或文化站',
        signals: [signal('adaptiveReuse', 0.8, 0.7), signal('communityLife', 0.7, 0.6)],
      },
      {
        label: '独立工作室、手作空间和小型画廊',
        signals: [signal('adaptiveReuse', 0.75, 0.65), signal('indieCulture', 0.7, 0.6)],
      },
      {
        label: '小型博物馆、档案室和历史展陈',
        signals: [signal('museumScene', 0.8, 0.7), signal('heritage', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'history',
    'heritage-at-night',
    'hst-018',
    '夜间开放的历史区域里，你会愿意参加哪些活动？',
    [
      {
        label: '灯光下的建筑导览',
        signals: [signal('heritage', 0.75, 0.65), signal('nightlife', 0.75, 0.45)],
      },
      {
        label: '庭院里的历史主题讲座',
        signals: [signal('heritage', 0.65, 0.55), signal('communityLife', 0.5, 0.4)],
      },
      {
        label: '旧建筑中的小型演出',
        signals: [signal('nightlife', 0.65, 0.6), signal('performingArts', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'industrial-memory-material',
    'hst-019',
    '了解工业记忆时，你会愿意接触哪些材料？',
    [
      {
        label: '老工人的口述录音',
        signals: [signal('industrialHeritage', 0.8, 0.7), signal('communityLife', 0.65, 0.55)],
      },
      {
        label: '机器、产品与生产流程实物',
        signals: [signal('industrialHeritage', 0.9, 0.8), signal('museumScene', 0.65, 0.55)],
      },
      {
        label: '厂区平面图以及班次、居住区的生活记录',
        signals: [signal('industrialHeritage', 0.75, 0.65), signal('heritage', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'religious-heritage-route',
    'hst-020',
    '安排宗教遗产参观时，你会愿意选择哪些方式？',
    [
      {
        label: '集中看一座保存完整的宗教建筑',
        signals: [signal('religiousHeritage', 0.85, 0.75), signal('traditionalArchitecture', 0.65, 0.55)],
      },
      {
        label: '走访同一街区内不同类型的宗教场所',
        signals: [signal('religiousHeritage', 0.8, 0.7), signal('diversity', 0.75, 0.65)],
      },
      {
        label: '参加修复工作坊，了解材料与工艺',
        signals: [signal('religiousHeritage', 0.75, 0.65), signal('preservationPolicy', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'old-town-daily-clues',
    'hst-021',
    '旧城保护中，你会愿意保留哪些日常线索？',
    [
      {
        label: '原有店铺、摊点和邻里交往',
        signals: [signal('communityLife', 0.85, 0.75), signal('marketCulture', 0.65, 0.55)],
      },
      {
        label: '院落、巷道和公共水井等生活设施',
        signals: [signal('oldTownFabric', 0.8, 0.7), signal('publicSpace', 0.6, 0.5)],
      },
      {
        label: '旧建筑的招牌、门窗和墙面痕迹',
        signals: [signal('heritage', 0.8, 0.7), signal('traditionalArchitecture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'history-learning-activity',
    'hst-022',
    '带孩子或朋友认识城市历史时，你会愿意选择哪些活动？',
    [
      {
        label: '按图寻找散落的旧址',
        signals: [signal('heritage', 0.75, 0.65), signal('walkability', 0.55, 0.45)],
      },
      {
        label: '参加手作或修复体验',
        signals: [signal('preservationPolicy', 0.65, 0.55), signal('creativity', 0.75, 0.55)],
      },
      {
        label: '看一场基于城市档案的展览',
        signals: [signal('museumScene', 0.8, 0.7), signal('heritage', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'history',
    'city-origin-clue',
    'hst-023',
    '认识一座城市的起源时，你会愿意从哪些线索入手？',
    [
      {
        label: '先看地形、水系与早期聚落遗址',
        signals: [signal('heritage', 0.8, 0.7), signal('water', 0.75, 0.5)],
      },
      {
        label: '读城市志、旧地图与人口变化',
        signals: [signal('preservationPolicy', 0.65, 0.55), signal('heritage', 0.7, 0.6)],
      },
      {
        label: '看考古出土物和现场复原展示',
        signals: [signal('museumScene', 0.8, 0.7), signal('heritage', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'dilapidated-building-plan',
    'hst-024',
    '面对年久失修的历史建筑，你会愿意支持哪些方案？',
    [
      {
        label: '原址修复并继续原有公共用途',
        signals: [signal('preservationPolicy', 0.9, 0.8), signal('adaptiveReuse', 0.6, 0.5)],
      },
      {
        label: '迁移到展馆中保护并开放参观',
        signals: [signal('museumScene', 0.75, 0.65), signal('preservationPolicy', 0.65, 0.55)],
      },
      {
        label: '保留外观，内部更新为社区空间',
        signals: [signal('adaptiveReuse', 0.85, 0.75), signal('communityLife', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'shorten-historic-stay',
    'hst-025',
    '历史街区出现哪些情况时，你会缩短停留或改去别处？',
    [
      {
        label: '整条街只剩纪念品店和旅行团，我会很快离开',
        signals: [signal('tourismEconomy', 0.2, 0.7), signal('marketCulture', 0.25, 0.6)],
      },
      {
        label: '旧建筑内部昏暗、设施不便时，我会改去新开发商场',
        signals: [signal('oldTownFabric', 0.2, 0.65), signal('modernDistrict', 0.7, 0.55)],
      },
      {
        label: '宗教场所只在仪式时开放，我通常不会专门进去',
        signals: [signal('religiousHeritage', 0.25, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'avoid-cultural-activities',
    'hst-026',
    '哪些文化活动你通常会主动避开？',
    [
      {
        label: '连续逛多个博物馆展厅会让我疲惫，更愿意去公园坐一会儿',
        signals: [signal('museumScene', 0.2, 0.7), signal('publicSpace', 0.75, 0.5)],
      },
      {
        label: '现场戏剧和音乐演出时间固定，我更愿意在家看电影',
        signals: [signal('performingArts', 0.25, 0.65), signal('nightlife', 0.25, 0.55)],
      },
      {
        label: '手作课只是按模板复制，我不会专门报名',
        signals: [signal('creativity', 0.25, 0.65), signal('indieCulture', 0.25, 0.55)],
      },
    ],
  ),
  createQuestion(
    'history',
    'avoid-preservation-plans',
    'hst-027',
    '哪些历史保护做法你会明确避开？',
    [
      {
        label: '为了保留老房子而长期空置，我会支持拆除后建新住宅',
        signals: [signal('preservationPolicy', 0.2, 0.75), signal('modernDistrict', 0.8, 0.5)],
      },
      {
        label: '只保留外观、内部完全商业化，我通常不会进去',
        signals: [signal('adaptiveReuse', 0.25, 0.65), signal('heritage', 0.65, 0.5)],
      },
      {
        label: '旧厂房改造如果只做成拍照打卡，我只会短暂停留',
        signals: [signal('industrialHeritage', 0.25, 0.7), signal('tourismEconomy', 0.5, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'low-participation-history',
    'hst-028',
    '哪些共同记忆或历史场景你参与得较少？',
    [
      {
        label: '我不太参加邻里节庆和公共仪式，节假日更愿意独处',
        signals: [signal('communityLife', 0.25, 0.65), signal('festivalCulture', 0.25, 0.65)],
      },
      {
        label: '我不太关注不同群体的历史叙事，更偏好单一主线',
        signals: [signal('diversity', 0.25, 0.65), signal('heritage', 0.6, 0.45)],
      },
      {
        label: '纪念空间如果过于安静、不能聊天，我不会久留',
        signals: [signal('quietness', 0.25, 0.65), signal('communityLife', 0.6, 0.45)],
      },
    ],
  ),
  createQuestion(
    'history',
    'avoid-street-environment',
    'hst-029',
    '哪些街区环境会让你绕开或减少停留？',
    [
      {
        label: '晚上十点后仍有人群和演出，我会绕开',
        signals: [signal('nightlife', 0.25, 0.65), signal('quietness', 0.8, 0.6)],
      },
      {
        label: '成片新开发商业街区缺少沿街小铺，我通常不会久留',
        signals: [signal('modernDistrict', 0.2, 0.7), signal('marketCulture', 0.7, 0.45)],
      },
      {
        label: '传统样式建筑和弯曲窄巷让我觉得压抑',
        signals: [signal('traditionalArchitecture', 0.25, 0.7), signal('organicStreet', 0.25, 0.65)],
      },
    ],
  ),
  createQuestion(
    'history',
    'low-use-history-resources',
    'hst-030',
    '哪些城市空间或历史遗存不在你的日常选择里？',
    [
      {
        label: '比起保留老建筑，我更愿意使用统一规划的新街区',
        signals: [signal('heritage', 0.2, 0.7), signal('modernDistrict', 0.75, 0.5)],
      },
      {
        label: '我不需要住得靠近河湖，也不常走滨水步道',
        signals: [signal('water', 0.25, 0.65), signal('waterfrontLife', 0.2, 0.65)],
      },
      {
        label: '历史街区没有清晰导览时，我不会自己步行探索',
        signals: [signal('walkability', 0.25, 0.65), signal('organicStreet', 0.55, 0.45)],
      },
    ],
  ),
  createQuestion(
    'history',
    'low-interest-public-industry',
    'hst-031',
    '哪些公共生活或产业内容不会吸引你？',
    [
      {
        label: '我不考虑制造业岗位，也更愿意住在没有滨水活动的社区',
        signals: [signal('manufacturingEconomy', 0.2, 0.7), signal('waterfrontLife', 0.55, 0.45)],
      },
      {
        label: '历史街区里的广场节庆和庭院活动我很少停留，更愿意待在室内',
        signals: [signal('publicSpace', 0.25, 0.7), signal('festivalCulture', 0.5, 0.45)],
      },
      {
        label: '产业历史展如果没有个人创作和互动，我通常不会看完',
        signals: [signal('manufacturingEconomy', 0.55, 0.5), signal('creativity', 0.55, 0.5)],
      },
    ],
  ),
  createQuestion(
    'history',
    'preferred-history-activity',
    'hst-032',
    '哪些历史主题活动你愿意参加？',
    [
      {
        label: '我愿意看历史主题的独立舞蹈或小型朗诵，不进大型剧场',
        signals: [signal('performingArts', 0.5, 0.6), signal('indieCulture', 0.55, 0.5)],
      },
      {
        label: '我会参加由老工人带队的厂区步行讲解',
        signals: [signal('industrialHeritage', 0.75, 0.65), signal('walkability', 0.75, 0.5)],
      },
      {
        label: '夜间博物馆开放时，我愿意看展并沿附近河湖走一圈',
        signals: [signal('museumScene', 0.85, 0.65), signal('water', 0.55, 0.45)],
      },
    ],
  ),];





