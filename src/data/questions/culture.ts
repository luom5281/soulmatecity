import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const cultureQuestions: Question[] = [
  createQuestion(
    'culture',
    'monthly-museum-types',
    'cul-001',
    '哪些展馆你会愿意每月至少去一次？',
    [
      {
        label: '常设城市历史与档案展',
        signals: [signal('museumScene', 0.9, 0.8), signal('heritage', 0.6, 0.5)],
      },
      {
        label: '当代艺术、设计与工艺特展',
        signals: [signal('museumScene', 0.75, 0.65), signal('creativity', 0.8, 0.7)],
      },
      {
        label: '自然、科技或行业主题展',
        signals: [signal('museumScene', 0.75, 0.65), signal('universityCity', 0.5, 0.4)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'museum-visit-format',
    'cul-002',
    '参观博物馆时，你会喜欢哪些安排？',
    [
      {
        label: '自由看展，遇到感兴趣的内容再停留',
        signals: [signal('museumScene', 0.65, 0.55), signal('quietness', 0.6, 0.5)],
      },
      {
        label: '跟随策展人听完一场完整讲解',
        signals: [signal('museumScene', 0.75, 0.65), signal('performingArts', 0.35, 0.2)],
      },
      {
        label: '参加动手工作坊或公共活动',
        signals: [signal('museumScene', 0.7, 0.6), signal('creativity', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'theatre-ticket-genres',
    'cul-003',
    '哪些现场演出你会愿意提前买票？',
    [
      {
        label: '话剧、音乐剧等有完整故事的舞台剧',
        signals: [signal('performingArts', 0.9, 0.8)],
      },
      {
        label: '舞蹈、歌剧或实验剧场',
        signals: [signal('performingArts', 0.8, 0.7), signal('creativity', 0.7, 0.6)],
      },
      {
        label: '小型喜剧、朗读或即兴表演',
        signals: [signal('performingArts', 0.8, 0.7), signal('indieCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'monthly-live-music',
    'cul-004',
    '哪些音乐现场你会愿意每月至少去一次？',
    [
      {
        label: '小型演出空间里的独立乐队',
        signals: [signal('indieCulture', 0.85, 0.75), signal('nightlife', 0.6, 0.5)],
      },
      {
        label: '音乐厅里的交响、室内乐或独奏',
        signals: [signal('performingArts', 0.9, 0.8)],
      },
      {
        label: '户外音乐节或广场演出',
        signals: [signal('festivalCulture', 0.85, 0.75), signal('performingArts', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'bookstore-programs',
    'cul-005',
    '独立书店里，哪些活动会吸引你常去？',
    [
      {
        label: '作者分享与新书讨论',
        signals: [signal('indieCulture', 0.8, 0.7), signal('creativity', 0.65, 0.55)],
      },
      {
        label: '小型展览、放映或音乐演出',
        signals: [signal('indieCulture', 0.75, 0.65), signal('performingArts', 0.55, 0.45)],
      },
      {
        label: '安静阅读区与主题选书',
        signals: [signal('indieCulture', 0.6, 0.6), signal('quietness', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'street-art-types',
    'cul-006',
    '哪些街头艺术你会愿意专门绕路去看？',
    [
      {
        label: '大型墙面壁画与涂鸦',
        signals: [signal('indieCulture', 0.75, 0.65), signal('creativity', 0.85, 0.75)],
      },
      {
        label: '街道装置、快闪展和临时雕塑',
        signals: [signal('creativity', 0.85, 0.75), signal('publicSpace', 0.7, 0.6)],
      },
      {
        label: '由居民共同完成的社区创作',
        signals: [signal('communityLife', 0.8, 0.7), signal('creativity', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'annual-festival-types',
    'cul-007',
    '哪些节庆活动你会愿意每年参加？',
    [
      {
        label: '音乐、电影或戏剧节',
        signals: [signal('festivalCulture', 0.9, 0.8), signal('performingArts', 0.7, 0.6)],
      },
      {
        label: '饮食、手作或农产品市集',
        signals: [signal('festivalCulture', 0.6, 0.65), signal('marketCulture', 0.8, 0.7)],
      },
      {
        label: '社区巡游、传统表演和公共仪式',
        signals: [signal('festivalCulture', 0.85, 0.75), signal('communityLife', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'film-screening-types',
    'cul-008',
    '哪些观影或影像活动你会愿意固定参加？',
    [
      {
        label: '艺术影院中的经典与作者电影',
        signals: [signal('indieCulture', 0.75, 0.65), signal('nightlife', 0.45, 0.35)],
      },
      {
        label: '露天放映和映后交流',
        signals: [signal('festivalCulture', 0.7, 0.6), signal('communityLife', 0.6, 0.5)],
      },
      {
        label: '城市影像档案与纪录短片展',
        signals: [signal('museumScene', 0.6, 0.5), signal('indieCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'literature-events',
    'cul-009',
    '哪些文学活动你会愿意参加？',
    [
      {
        label: '作者对谈和作品朗读',
        signals: [signal('indieCulture', 0.8, 0.7), signal('performingArts', 0.55, 0.45)],
      },
      {
        label: '写作工作坊与读书小组',
        signals: [signal('creativity', 0.8, 0.7), signal('indieCulture', 0.7, 0.6)],
      },
      {
        label: '书店里的诗歌夜或小型刊物发布',
        signals: [signal('indieCulture', 0.85, 0.75), signal('nightlife', 0.55, 0.45)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'night-culture-choice',
    'cul-010',
    '夜间文化活动里，你会优先选择哪些？',
    [
      {
        label: '剧场、音乐厅或影院夜场',
        signals: [signal('nightlife', 0.8, 0.7), signal('performingArts', 0.75, 0.65)],
      },
      {
        label: '夜间开放的博物馆和展览',
        signals: [signal('nightlife', 0.75, 0.65), signal('museumScene', 0.8, 0.7)],
      },
      {
        label: '书店、咖啡馆里的深夜讨论',
        signals: [signal('nightlife', 0.7, 0.6), signal('cafeCulture', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'night-market-activities',
    'cul-011',
    '夜市类活动中，哪些原因会让你停留？',
    [
      {
        label: '吃小吃和看现场烹饪',
        signals: [signal('nightMarketCulture', 0.9, 0.8), signal('food', 0.8, 0.7)],
      },
      {
        label: '逛手作、旧物和独立设计摊位',
        signals: [signal('nightMarketCulture', 0.6, 0.6), signal('marketCulture', 0.8, 0.7)],
      },
      {
        label: '看街头演出和临时舞台',
        signals: [signal('nightMarketCulture', 0.7, 0.6), signal('festivalCulture', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'cafe-culture-programs',
    'cul-012',
    '咖啡馆里的文化活动，你会愿意参加哪些？',
    [
      {
        label: '小型读书会和作者分享',
        signals: [signal('cafeCulture', 0.8, 0.7), signal('indieCulture', 0.75, 0.65)],
      },
      {
        label: '黑胶试听、音乐夜和开放麦',
        signals: [signal('cafeCulture', 0.7, 0.6), signal('nightlife', 0.55, 0.45)],
      },
      {
        label: '展览、手作课和社区聚会',
        signals: [signal('cafeCulture', 0.6, 0.6), signal('communityLife', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'heritage-performance-setting',
    'cul-013',
    '历史空间里的演出，你会选择哪些观看方式？',
    [
      {
        label: '在庭院或旧建筑中看戏剧',
        signals: [signal('performingArts', 0.75, 0.65), signal('heritage', 0.7, 0.6)],
      },
      {
        label: '在遗址现场听音乐或朗诵',
        signals: [signal('performingArts', 0.7, 0.6), signal('heritage', 0.6, 0.5)],
      },
      {
        label: '参加夜间沉浸式历史演出',
        signals: [signal('performingArts', 0.75, 0.65), signal('nightlife', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'community-art-participation',
    'cul-014',
    '社区艺术项目中，你会愿意参与哪些？',
    [
      {
        label: '和邻居一起完成墙面或装置',
        signals: [signal('communityLife', 0.85, 0.75), signal('creativity', 0.8, 0.7)],
      },
      {
        label: '参加儿童与家庭工作坊',
        signals: [signal('communityLife', 0.75, 0.65), signal('familyFriendly', 0.7, 0.6)],
      },
      {
        label: '为社区活动做摄影、记录或口述史',
        signals: [signal('communityLife', 0.75, 0.65), signal('heritage', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'music-extension-activities',
    'cul-015',
    '音乐现场之外，你会参加哪些延伸活动？',
    [
      {
        label: '演出后的乐手交流',
        signals: [signal('performingArts', 0.6, 0.5), signal('indieCulture', 0.7, 0.6)],
      },
      {
        label: '乐器、声音或制作的体验课',
        signals: [signal('performingArts', 0.65, 0.55), signal('creativity', 0.75, 0.65)],
      },
      {
        label: '唱片、乐器或音乐书市集',
        signals: [signal('marketCulture', 0.75, 0.65), signal('indieCulture', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'theatre-beyond-show',
    'cul-016',
    '除了看戏，你还愿意参加哪些剧院活动？',
    [
      {
        label: '后台导览与舞台技术展示',
        signals: [signal('performingArts', 0.7, 0.6), signal('museumScene', 0.55, 0.45)],
      },
      {
        label: '剧本朗读和表演工作坊',
        signals: [signal('performingArts', 0.75, 0.65), signal('creativity', 0.75, 0.65)],
      },
      {
        label: '演后谈和主创交流',
        signals: [signal('performingArts', 0.7, 0.6), signal('indieCulture', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'temporary-public-culture',
    'cul-017',
    '公共空间中的临时文化活动，你会愿意参加哪些？',
    [
      {
        label: '街头剧场、舞蹈或行为艺术',
        signals: [signal('performingArts', 0.65, 0.55), signal('publicSpace', 0.8, 0.7)],
      },
      {
        label: '艺术装置、灯光节和夜间投影',
        signals: [signal('festivalCulture', 0.8, 0.7), signal('creativity', 0.75, 0.65)],
      },
      {
        label: '露天书市、唱片市集和手作摊',
        signals: [signal('marketCulture', 0.8, 0.7), signal('publicSpace', 0.6, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'film-festival-programs',
    'cul-018',
    '电影节期间，你会愿意参加哪些活动？',
    [
      {
        label: '连续观看多部竞赛片',
        signals: [signal('festivalCulture', 0.8, 0.7), signal('indieCulture', 0.65, 0.55)],
      },
      {
        label: '导演、编剧和演员的映后交流',
        signals: [signal('festivalCulture', 0.7, 0.6), signal('performingArts', 0.55, 0.45)],
      },
      {
        label: '短片竞赛、学生作品和露天放映',
        signals: [signal('festivalCulture', 0.75, 0.65), signal('creativity', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'public-reading-activities',
    'cul-019',
    '公共阅读活动里，你会选择哪些形式？',
    [
      {
        label: '公园或广场上的露天阅读与分享',
        signals: [signal('publicSpace', 0.75, 0.65), signal('quietness', 0.55, 0.45)],
      },
      {
        label: '图书馆里的主题讲座与档案展',
        signals: [signal('museumScene', 0.6, 0.5), signal('creativity', 0.55, 0.45)],
      },
      {
        label: '书店发起的社区共读计划',
        signals: [signal('communityLife', 0.75, 0.65), signal('indieCulture', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'festival-participation-mode',
    'cul-020',
    '你会愿意用哪些方式参与节庆？',
    [
      {
        label: '做志愿者或参与组织',
        signals: [signal('communityLife', 0.8, 0.7), signal('festivalCulture', 0.7, 0.6)],
      },
      {
        label: '看巡游、演出和比赛',
        signals: [signal('festivalCulture', 0.85, 0.75), signal('performingArts', 0.6, 0.5)],
      },
      {
        label: '逛市集、吃限定食物',
        signals: [signal('festivalCulture', 0.7, 0.6), signal('marketCulture', 0.8, 0.7)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'frequent-night-venues',
    'cul-021',
    '哪些夜间去处你会愿意经常光顾？',
    [
      {
        label: '独立影院、剧场和音乐现场',
        signals: [signal('nightlife', 0.8, 0.7), signal('indieCulture', 0.65, 0.55)],
      },
      {
        label: '夜间书店、咖啡馆和小型展馆',
        signals: [signal('nightlife', 0.7, 0.6), signal('cafeCulture', 0.7, 0.6)],
      },
      {
        label: '夜市、街边摊和夜间市集',
        signals: [signal('nightlife', 0.7, 0.6), signal('nightMarketCulture', 0.85, 0.75)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'creative-district-content',
    'cul-022',
    '创意街区里，哪些内容会让你停留更久？',
    [
      {
        label: '设计工作室、画廊和概念店',
        signals: [signal('creativity', 0.85, 0.75), signal('indieCulture', 0.75, 0.65)],
      },
      {
        label: '旧建筑改造的剧场、影院和展厅',
        signals: [signal('adaptiveReuse', 0.75, 0.65), signal('performingArts', 0.65, 0.55)],
      },
      {
        label: '街头表演、公共艺术和开放工作坊',
        signals: [signal('creativity', 0.75, 0.65), signal('publicSpace', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'music-venue-conditions',
    'cul-023',
    '选择音乐演出场地时，你会看重哪些具体条件？',
    [
      {
        label: '声音效果与座位舒适度',
        signals: [signal('performingArts', 0.75, 0.65), signal('quietness', 0.4, 0.3)],
      },
      {
        label: '站立区、近距离和现场互动',
        signals: [signal('nightlife', 0.75, 0.65), signal('indieCulture', 0.7, 0.6)],
      },
      {
        label: '户外环境与自由走动空间',
        signals: [signal('festivalCulture', 0.7, 0.6), signal('publicSpace', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'monthly-cultural-calendar',
    'cul-024',
    '哪些活动会被你写进每月固定计划？',
    [
      {
        label: '博物馆新展与讲座',
        signals: [signal('museumScene', 0.85, 0.75)],
      },
      {
        label: '剧场、影院或音乐现场演出',
        signals: [signal('performingArts', 0.8, 0.7), signal('nightlife', 0.6, 0.5)],
      },
      {
        label: '书店、市集或社区艺术活动',
        signals: [signal('indieCulture', 0.75, 0.65), signal('marketCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'less-frequented-culture-places',
    'cul-025',
    '哪些文化场所或活动你会主动少去？',
    [
      {
        label: '咖啡馆只卖咖啡和甜点，我通常买完就走',
        signals: [signal('cafeCulture', 0.25, 0.65), signal('food', 0.55, 0.45)],
      },
      {
        label: '旧建筑改造的场馆我通常不去，更愿意选新落成影院',
        signals: [signal('adaptiveReuse', 0.25, 0.65)],
      },
      {
        label: '家庭工作坊通常太吵，我会避开',
        signals: [signal('familyFriendly', 0.25, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'culture-tradeoffs',
    'cul-026',
    '逛文化场馆或看演出时，你会愿意做哪些取舍？',
    [
      {
        label: '连续逛展厅会累，我更愿意去户外散步',
        signals: [signal('museumScene', 0.2, 0.7)],
      },
      {
        label: '由旧厂房改造的展厅我愿意去，但不参加夜场',
        signals: [signal('adaptiveReuse', 0.55, 0.6), signal('nightlife', 0.25, 0.55)],
      },
      {
        label: '现场戏剧时间固定，我更愿意在家看影像',
        signals: [signal('performingArts', 0.25, 0.65)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'non-daily-culture-content',
    'cul-027',
    '哪些文化内容不会进入你的日常？',
    [
      {
        label: '独立书店和实验演出离我的生活较远',
        signals: [signal('indieCulture', 0.2, 0.7)],
      },
      {
        label: '我不把饮食体验当成文化活动，常随便吃',
        signals: [signal('food', 0.2, 0.7)],
      },
      {
        label: '老建筑里的实验演出我不感兴趣，更愿意去标准影院',
        signals: [signal('heritage', 0.25, 0.65), signal('creativity', 0.25, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'low-community-culture',
    'cul-028',
    '哪些共同活动或公共文化空间你参与得少？',
    [
      {
        label: '我不太参加社区艺术和邻里活动',
        signals: [signal('communityLife', 0.25, 0.7)],
      },
      {
        label: '公共空间里的临时活动太拥挤，我会绕开',
        signals: [signal('publicSpace', 0.25, 0.65)],
      },
      {
        label: '夜间出门看演出或逛夜市不符合我的作息',
        signals: [signal('nightlife', 0.2, 0.7), signal('nightMarketCulture', 0.25, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'festival-personal-choices',
    'cul-029',
    '哪些节庆活动符合你的实际选择？',
    [
      {
        label: '大型巡游太挤时，我会留在安静的书店或公园',
        signals: [signal('festivalCulture', 0.25, 0.65), signal('quietness', 0.8, 0.55)],
      },
      {
        label: '有儿童区和家庭时段的展览，我愿意按月参加',
        signals: [signal('familyFriendly', 0.5, 0.55), signal('museumScene', 0.75, 0.5)],
      },
      {
        label: '夜市里我只买完食物就走，不逛摊位和演出',
        signals: [signal('nightMarketCulture', 0.25, 0.65), signal('marketCulture', 0.25, 0.6)],
      },
    ],
  ),
  createQuestion(
    'culture',
    'preferred-cultural-environment',
    'cul-030',
    '哪些文化环境或去处你会主动选择？',
    [
      {
        label: '我愿意专程参加大学公开课、校园展览和学生演出',
        signals: [signal('universityCity', 0.75, 0.65), signal('performingArts', 0.65, 0.45)],
      },
      {
        label: '活动场所一直有背景音乐和人声，我反而更自在',
        signals: [signal('quietness', 0.2, 0.65), signal('communityLife', 0.65, 0.45)],
      },
      {
        label: '我只去校外的独立书店和剧场，校园活动基本不关注',
        signals: [signal('universityCity', 0.2, 0.65), signal('indieCulture', 0.75, 0.5)],
      },
    ],
  ),];




