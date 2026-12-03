import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const symbolsQuestions: Question[] = [
  createQuestion(
    'symbols',
    'identity-first-clue',
    'sym-001',
    '判断一座城市是否有辨识度时，你会重点看哪些线索？',
    [
      {
        label: '独有的天际线或建筑轮廓',
        signals: [signal('strongIdentity', 0.9, 0.8), signal('modernDistrict', 0.5, 0.4)],
      },
      {
        label: '反复出现在影像和纪念品中的视觉符号',
        signals: [signal('strongIdentity', 0.8, 0.7), signal('tourismEconomy', 0.6, 0.5)],
      },
      {
        label: '居民日常使用的口号、颜色或图案',
        signals: [signal('strongIdentity', 0.75, 0.65), signal('communityLife', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'annual-sports-events',
    'sym-002',
    '哪些体育赛事你会愿意每年关注？',
    [
      {
        label: '职业球队的联赛主场比赛',
        signals: [signal('sportsCulture', 0.9, 0.8), signal('communityLife', 0.65, 0.55)],
      },
      {
        label: '跑步、骑行或公开水域等大众赛事',
        signals: [signal('sportsCulture', 0.75, 0.65), signal('cyclingCulture', 0.7, 0.6)],
      },
      {
        label: '校园、社区和业余联赛',
        signals: [signal('sportsCulture', 0.7, 0.6), signal('communityLife', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'sports-participation',
    'sym-003',
    '你会愿意参与哪些运动型城市活动？',
    [
      {
        label: '城市马拉松和长距离步行',
        signals: [signal('sportsCulture', 0.75, 0.65), signal('walkability', 0.6, 0.5)],
      },
      {
        label: '自行车骑行和骑行路线活动',
        signals: [signal('cyclingCulture', 0.85, 0.75), signal('sportsCulture', 0.7, 0.6)],
      },
      {
        label: '社区球赛、健身课和家庭运动日',
        signals: [signal('sportsCulture', 0.75, 0.65), signal('familyFriendly', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'food-label-building',
    'sym-004',
    '一座城市要形成清晰的美食标签，你会认可哪些做法？',
    [
      {
        label: '把几道代表性家常菜做稳定、做地道',
        signals: [signal('food', 0.9, 0.8), signal('strongIdentity', 0.6, 0.5)],
      },
      {
        label: '支持不同菜系和年轻厨师持续创新',
        signals: [signal('food', 0.75, 0.65), signal('diversity', 0.75, 0.65)],
      },
      {
        label: '用早餐、夜市或市集形成固定饮食场景',
        signals: [signal('food', 0.8, 0.7), signal('breakfastCulture', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'visitor-food-experience',
    'sym-005',
    '有访客来时，你会优先带他们体验哪些饮食？',
    [
      {
        label: '居民常去的早餐店和市场熟食',
        signals: [signal('breakfastCulture', 0.65, 0.7), signal('marketCulture', 0.75, 0.65)],
      },
      {
        label: '夜市、小吃街和夜间摊档',
        signals: [signal('nightMarketCulture', 0.6, 0.7), signal('food', 0.7, 0.6)],
      },
      {
        label: '特色餐厅、城市风味菜和厨师菜单',
        signals: [signal('food', 0.85, 0.75), signal('tourismEconomy', 0.55, 0.45)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'civic-pride-source',
    'sym-006',
    '哪些事情会让你对一座城市更有认同感？',
    [
      {
        label: '公共空间维护得好，居民愿意共同使用',
        signals: [signal('publicSpace', 0.85, 0.75), signal('communityLife', 0.75, 0.65)],
      },
      {
        label: '城市球队、学校或文化团体有持续表现',
        signals: [signal('sportsCulture', 0.65, 0.55), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '居民能参与城市事务和社区决定',
        signals: [signal('communityLife', 0.8, 0.7), signal('openness', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'single-external-label',
    'sym-007',
    '面对单一的外部标签，你会认同哪些处理方式？',
    [
      {
        label: '先判断标签是否反映日常生活，而非只服务旅游宣传',
        signals: [signal('strongIdentity', 0.75, 0.65), signal('tourismEconomy', 0.55, 0.45)],
      },
      {
        label: '给城市留下发展新文化形象的空间',
        signals: [signal('creativity', 0.8, 0.7), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '优先确认居民是否认同这个标签',
        signals: [signal('communityLife', 0.8, 0.7), signal('strongIdentity', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'internal-identity-clues',
    'sym-008',
    '你会用哪些线索描述一座城市的内部认同？',
    [
      {
        label: '居民常用的称呼、口头语和生活习惯',
        signals: [signal('communityLife', 0.8, 0.7), signal('strongIdentity', 0.7, 0.6)],
      },
      {
        label: '社区节日、球队和公共活动',
        signals: [signal('festivalCulture', 0.7, 0.6), signal('sportsCulture', 0.65, 0.55)],
      },
      {
        label: '街区记忆、老店和共同经历的事件',
        signals: [signal('heritage', 0.7, 0.6), signal('strongIdentity', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'memorable-cultural-ip',
    'sym-009',
    '哪些文化 IP 更容易让你记住一座城市？',
    [
      {
        label: '有完整世界观的原创角色或故事',
        signals: [signal('creativity', 0.85, 0.75), signal('strongIdentity', 0.75, 0.65)],
      },
      {
        label: '从历史人物、工艺或日常传统中再创作的符号',
        signals: [signal('heritage', 0.7, 0.6), signal('creativity', 0.75, 0.65)],
      },
      {
        label: '长期运营的音乐节、展览或体育赛事',
        signals: [signal('festivalCulture', 0.8, 0.7), signal('sportsCulture', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'event-brand-elements',
    'sym-010',
    '城市赛事要形成自己的标签，你会看重哪些元素？',
    [
      {
        label: '固定的赛程、路线和观赛传统',
        signals: [signal('sportsCulture', 0.85, 0.75), signal('strongIdentity', 0.75, 0.65)],
      },
      {
        label: '居民参与、社区队伍和志愿者文化',
        signals: [signal('sportsCulture', 0.7, 0.6), signal('communityLife', 0.8, 0.7)],
      },
      {
        label: '与音乐、市集和夜间活动结合',
        signals: [signal('sportsCulture', 0.6, 0.5), signal('festivalCulture', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'memorable-city-symbols',
    'sym-011',
    '你更容易记住哪些城市符号？',
    [
      {
        label: '独特的建筑轮廓和公共空间',
        signals: [signal('strongIdentity', 0.8, 0.7), signal('publicSpace', 0.55, 0.45)],
      },
      {
        label: '球队颜色、吉祥物和赛事口号',
        signals: [signal('sportsCulture', 0.75, 0.65), signal('strongIdentity', 0.75, 0.65)],
      },
      {
        label: '食物、节庆和日常生活的固定图像',
        signals: [signal('food', 0.7, 0.6), signal('festivalCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'neighborhood-belonging',
    'sym-012',
    '街区认同感通常来自哪些具体事物？',
    [
      {
        label: '老店、菜市场和固定摊主',
        signals: [signal('marketCulture', 0.8, 0.7), signal('communityLife', 0.8, 0.7)],
      },
      {
        label: '社区活动室、图书馆和公共广场',
        signals: [signal('publicSpace', 0.7, 0.6), signal('communityLife', 0.75, 0.65)],
      },
      {
        label: '球队、学校、节庆和志愿组织',
        signals: [signal('sportsCulture', 0.6, 0.5), signal('festivalCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'external-promotion-content',
    'sym-013',
    '城市对外宣传时，你会愿意看到哪些内容？',
    [
      {
        label: '居民日常使用空间和真实生活片段',
        signals: [signal('communityLife', 0.75, 0.65), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '历史遗产与工艺的细节故事',
        signals: [signal('heritage', 0.75, 0.65), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '音乐、艺术、体育等当代活动',
        signals: [signal('creativity', 0.7, 0.6), signal('sportsCulture', 0.5, 0.4)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'food-and-identity-link',
    'sym-014',
    '美食标签与城市认同之间，你会看重哪些联系？',
    [
      {
        label: '食物与城市食材、家庭做法有清楚联系',
        signals: [signal('food', 0.85, 0.75), signal('heritage', 0.65, 0.55)],
      },
      {
        label: '不同背景的人都能参与改良和经营',
        signals: [signal('food', 0.7, 0.6), signal('diversity', 0.75, 0.65)],
      },
      {
        label: '有稳定的市场、早餐和夜市场景承载',
        signals: [signal('food', 0.75, 0.65), signal('marketCulture', 0.75, 0.65)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'sports-and-civic-identity',
    'sym-015',
    '体育参与城市认同，你会认可哪些方式？',
    [
      {
        label: '职业球队成为跨街区共同支持的对象',
        signals: [signal('sportsCulture', 0.9, 0.8), signal('communityLife', 0.7, 0.6)],
      },
      {
        label: '公共运动空间覆盖日常社区',
        signals: [signal('sportsCulture', 0.7, 0.6), signal('publicSpace', 0.75, 0.65)],
      },
      {
        label: '大型赛事带来外来观众和城市曝光',
        signals: [signal('sportsCulture', 0.7, 0.6), signal('tourismEconomy', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'cultural-ip-durability',
    'sym-016',
    '城市文化 IP 要长期成立，你会看重哪些条件？',
    [
      {
        label: '角色、故事和视觉系统能持续更新',
        signals: [signal('creativity', 0.85, 0.75), signal('strongIdentity', 0.7, 0.6)],
      },
      {
        label: '由城市创作者和机构共同维护',
        signals: [signal('indieCulture', 0.75, 0.65), signal('communityLife', 0.65, 0.55)],
      },
      {
        label: '能进入日常用品、公共空间和活动',
        signals: [signal('strongIdentity', 0.7, 0.6), signal('publicSpace', 0.6, 0.5)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'shared-civic-ritual',
    'sym-017',
    '哪些共同活动最容易形成市民认同？',
    [
      {
        label: '固定节庆、巡游和公共仪式',
        signals: [signal('festivalCulture', 0.85, 0.75), signal('communityLife', 0.7, 0.6)],
      },
      {
        label: '球队比赛、跑步和骑行活动',
        signals: [signal('sportsCulture', 0.75, 0.65), signal('cyclingCulture', 0.6, 0.5)],
      },
      {
        label: '市集、社区晚餐和邻里互助',
        signals: [signal('marketCulture', 0.75, 0.65), signal('communityLife', 0.8, 0.7)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'external-label-attitude',
    'sym-018',
    '对城市的外部标签，你会认同哪些看法？',
    [
      {
        label: '可以作为吸引游客的入口，但不能代替真实生活',
        signals: [signal('tourismEconomy', 0.6, 0.5), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '应由居民参与定义和修正',
        signals: [signal('communityLife', 0.8, 0.7), signal('openness', 0.65, 0.55)],
      },
      {
        label: '应鼓励多个标签并存，而不是只留一个',
        signals: [signal('diversity', 0.8, 0.7), signal('creativity', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'iconic-public-space',
    'sym-019',
    '公共空间要形成辨识度，你会看重哪些特征？',
    [
      {
        label: '有清晰视觉记忆点的建筑或装置',
        signals: [signal('strongIdentity', 0.8, 0.7), signal('publicSpace', 0.7, 0.6)],
      },
      {
        label: '能承载市集、演出和日常活动',
        signals: [signal('publicSpace', 0.8, 0.7), signal('marketCulture', 0.65, 0.55)],
      },
      {
        label: '与周围街区和步行路线连成整体',
        signals: [signal('publicSpace', 0.65, 0.55), signal('walkability', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'cultural-export-content',
    'sym-020',
    '城市文化 IP 向外传播时，你会愿意看到哪些内容？',
    [
      {
        label: '原创音乐、影视或出版内容',
        signals: [signal('creativity', 0.8, 0.7), signal('indieCulture', 0.6, 0.6)],
      },
      {
        label: '体育队伍、赛事和运动员故事',
        signals: [signal('sportsCulture', 0.8, 0.7)],
      },
      {
        label: '食物、工艺和节庆品牌',
        signals: [signal('food', 0.7, 0.6), signal('festivalCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'city-slogan-direction',
    'sym-021',
    '城市宣传语或口号，你会认可哪些方向？',
    [
      {
        label: '具体描述一种可体验的日常',
        signals: [signal('strongIdentity', 0.7, 0.6), signal('communityLife', 0.6, 0.5)],
      },
      {
        label: '强调独特历史或工艺传统',
        signals: [signal('heritage', 0.7, 0.6), signal('strongIdentity', 0.65, 0.55)],
      },
      {
        label: '强调开放、多元和新文化',
        signals: [signal('openness', 0.75, 0.65), signal('diversity', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'mega-event-priority',
    'sym-022',
    '举办大型赛事或文化活动时，你会看重哪些结果？',
    [
      {
        label: '留下可长期使用的场馆和公共空间',
        signals: [signal('sportsCulture', 0.6, 0.5), signal('publicSpace', 0.8, 0.7)],
      },
      {
        label: '带动餐饮、住宿和小商铺',
        signals: [signal('tourismEconomy', 0.7, 0.6), signal('food', 0.6, 0.5)],
      },
      {
        label: '让居民参与志愿服务和城市表达',
        signals: [signal('communityLife', 0.8, 0.7), signal('strongIdentity', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'everyday-identity-details',
    'sym-023',
    '哪些日常细节最能构成城市辨识度？',
    [
      {
        label: '早餐、夜市和固定饮食节奏',
        signals: [signal('breakfastCulture', 0.75, 0.65), signal('nightMarketCulture', 0.7, 0.6)],
      },
      {
        label: '公共交通、步行习惯和公共空间使用',
        signals: [signal('transit', 0.65, 0.55), signal('walkability', 0.7, 0.6)],
      },
      {
        label: '球队、社区活动和文化节庆',
        signals: [signal('sportsCulture', 0.65, 0.55), signal('festivalCulture', 0.65, 0.55)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'identity-conflict-resolution',
    'sym-024',
    '城市新形象与旧记忆冲突时，你会倾向哪些做法？',
    [
      {
        label: '保留旧记忆的实物和公共叙事',
        signals: [signal('heritage', 0.75, 0.65), signal('preservationPolicy', 0.75, 0.5)],
      },
      {
        label: '让新旧形象并存，由居民自由使用',
        signals: [signal('openness', 0.7, 0.6), signal('diversity', 0.65, 0.55)],
      },
      {
        label: '优先塑造更清晰的新文化 IP',
        signals: [signal('creativity', 0.75, 0.65), signal('strongIdentity', 0.7, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'daily-habit-preferences',
    'sym-025',
    '哪些日常习惯更符合你的选择？',
    [
      {
        label: '早餐只喝咖啡或吃方便食品，不专门找早餐店',
        signals: [signal('breakfastCulture', 0.2, 0.7), signal('food', 0.65, 0.45)],
      },
      {
        label: '我从不骑车，城市骑行活动不会吸引我',
        signals: [signal('cyclingCulture', 0.2, 0.65), signal('sportsCulture', 0.3, 0.6)],
      },
      {
        label: '我基本开车出门，不关心公交和步行是否方便',
        signals: [signal('transit', 0.2, 0.65), signal('walkability', 0.2, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'avoid-city-events',
    'sym-026',
    '哪些城市活动你会主动避开？',
    [
      {
        label: '节假日大型节庆和巡游我不参加',
        signals: [signal('festivalCulture', 0.2, 0.7)],
      },
      {
        label: '夜市太拥挤，我通常买完就走',
        signals: [signal('nightMarketCulture', 0.2, 0.7), signal('marketCulture', 0.25, 0.6)],
      },
      {
        label: '独立商铺和实验活动不在我路线里，更愿意去连锁商业中心',
        signals: [signal('indieCulture', 0.2, 0.7), signal('creativity', 0.25, 0.6)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'low-interest-city-culture',
    'sym-027',
    '哪些场所或文化内容你兴趣较低？',
    [
      {
        label: '老建筑和历史展示我很少专门去',
        signals: [signal('heritage', 0.2, 0.7)],
      },
      {
        label: '我不把食物当作城市标签，日常吃饭只求方便',
        signals: [signal('food', 0.2, 0.7)],
      },
      {
        label: '城市有没有独特标志不重要，只要公交和菜场方便',
        signals: [signal('strongIdentity', 0.2, 0.7), signal('transit', 0.75, 0.45)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'low-community-public-life',
    'sym-028',
    '哪些社区和公共生活你参与得少？',
    [
      {
        label: '我不参加邻里活动，也不使用社区广场',
        signals: [signal('communityLife', 0.2, 0.7), signal('publicSpace', 0.25, 0.65)],
      },
      {
        label: '城市里多种文化并存让我不自在，我更愿意待在熟悉的小圈子',
        signals: [signal('diversity', 0.2, 0.7), signal('openness', 0.2, 0.7)],
      },
      {
        label: '家庭亲子活动通常不在我的安排里',
        signals: [signal('familyFriendly', 0.2, 0.65)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'unsupported-city-image',
    'sym-029',
    '哪些城市形象或发展方式你不会支持？',
    [
      {
        label: '旧建筑挡路且维修成本高时，我支持拆除后建新房',
        signals: [signal('preservationPolicy', 0.2, 0.7), signal('modernDistrict', 0.75, 0.5)],
      },
      {
        label: '城市不应把预算放在游客和旅游宣传上',
        signals: [signal('tourismEconomy', 0.2, 0.7), signal('strongIdentity', 0.35, 0.4)],
      },
      {
        label: '我不主张城市一直强调历史身份，更愿意塑造全新的形象',
        signals: [signal('heritage', 0.2, 0.65), signal('modernDistrict', 0.75, 0.45)],
      },
    ],
  ),
  createQuestion(
    'symbols',
    'preferred-identity-space',
    'sym-030',
    '哪些空间或认同方式你会主动选择？',
    [
      {
        label: '我愿意参加由居民共同组织的社区活动',
        signals: [signal('communityLife', 0.8, 0.65), signal('familyFriendly', 0.75, 0.5)],
      },
      {
        label: '我更喜欢保留旧铺面和小尺度街区的城市环境，不喜欢成片新商业区',
        signals: [signal('modernDistrict', 0.25, 0.65), signal('preservationPolicy', 0.55, 0.55)],
      },
      {
        label: '我更喜欢有统一视觉标志和清晰城市口号的街区',
        signals: [signal('strongIdentity', 0.85, 0.7), signal('publicSpace', 0.65, 0.45)],
      },
    ],
  ),];



