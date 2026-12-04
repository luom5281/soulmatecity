import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const dailyLifeQuestions: Question[] = [
  createQuestion('dailyLife', 'breakfast-walk-sacrifice', 'daily-breakfast-walk-sacrifice', '为了住在步行可达的早餐店附近，你愿意接受哪些居住取舍？', [
    {
      label: '每月多付一成房租',
      description: '通勤和早餐路线不用反复计算，早上的时间可以留给吃饭。',
      signals: [signal('breakfastCulture', 0.9, 0.9), signal('affordability', 0.35, 0.65)],
    },
    {
      label: '少一间房，换五分钟早餐路',
      description: '住处小一点没关系，但最好下楼走几步就能买到热食。',
      signals: [signal('breakfastCulture', 0.95, 1), signal('walkability', 0.9, 0.8)],
    },
    {
      label: '接受更小的客厅',
      description: '公共区域够用就好，你更想把预算和位置留给固定早餐店。',
      signals: [signal('breakfastCulture', 0.8, 0.7), signal('affordability', 0.5, 0.45)],
    },
  ]),
  createQuestion('dailyLife', 'late-night-rhythm', 'daily-late-night-rhythm', '工作日晚上十点后，你希望住处附近还能做哪些事？', [
    {
      label: '步行去吃一碗热食',
      description: '加班或晚归时，附近有营业到凌晨的小馆，能让人很快放松下来。',
      signals: [signal('nightlife', 0.9, 0.8), signal('food', 0.7, 0.6)],
    },
    {
      label: '找一家安静咖啡店坐一会儿',
      description: '店里不必热闹，但可以喝点东西、收尾工作或独自缓一缓。',
      signals: [signal('nightlife', 0.7, 0.55), signal('cafeCulture', 0.9, 0.75)],
    },
    {
      label: '便利店和末班公交都还在',
      description: '夜里能补买东西，也有稳定交通回家，不必完全依赖临时叫车。',
      signals: [signal('nightlife', 0.6, 0.5), signal('transit', 0.8, 0.7)],
    },
  ]),
  createQuestion('dailyLife', 'night-market-scenes', 'daily-night-market-scenes', '哪些夜市场景会让你愿意在晚上多出门？', [
    {
      label: '边走边吃的小吃摊',
      description: '几条连续摊位摆着现做食物，你可以少量多样地吃一轮。',
      signals: [signal('nightMarketCulture', 0.9, 0.85), signal('food', 0.9, 0.8)],
    },
    {
      label: '能淘旧物和手作的小摊',
      description: '你愿意慢慢看摊主做的东西，买不买都可以和对方聊几句。',
      signals: [signal('nightMarketCulture', 0.75, 0.7), signal('marketCulture', 0.8, 0.6)],
    },
    {
      label: '有现场音乐和座位的夜间市集',
      description: '吃、坐、听音乐能连在一起，停留时间自然变长。',
      signals: [signal('nightMarketCulture', 0.7, 0.6), signal('nightlife', 0.8, 0.7)],
    },
  ]),
  createQuestion('dailyLife', 'cafe-work-routine', 'daily-cafe-work-routine', '每周需要半天在外处理工作时，你会怎样选咖啡馆？', [
    {
      label: '步行十分钟内有插座和网络',
      description: '不用专门规划路线，临时要工作也能带着电脑下楼。',
      signals: [signal('cafeCulture', 0.9, 0.8), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '坐二十分钟车去更安静的店',
      description: '你愿意多花一点路上时间，换一个不容易被谈话声打断的位置。',
      signals: [signal('cafeCulture', 0.8, 0.7), signal('quietness', 0.8, 0.75)],
    },
    {
      label: '咖啡馆只偶尔见朋友',
      description: '你不需要长时间占座，但希望附近有适合聊天的轻松小店。',
      signals: [signal('cafeCulture', 0.45, 0.45), signal('communityLife', 0.6, 0.5)],
    },
  ]),
  createQuestion('dailyLife', 'tea-afternoon', 'daily-tea-afternoon', '下午想慢下来时，茶在你的日常里是什么位置？', [
    {
      label: '每天留二十分钟泡一壶',
      description: '家里常备茶叶，下午固定停一下，比匆匆喝一杯更有意义。',
      signals: [signal('teaCulture', 0.9, 0.85), signal('slowPace', 0.8, 0.75)],
    },
    {
      label: '周末去茶馆坐半天',
      description: '你愿意为了喝茶出门，在安静座位上聊天、看书或发呆。',
      signals: [signal('teaCulture', 0.8, 0.75), signal('quietness', 0.7, 0.6)],
    },
    {
      label: '更常喝咖啡、奶茶或饮用水，很少专门喝茶',
      description: '茶不是固定习惯，日常更依赖咖啡、冷饮或随手可得的饮料。',
      signals: [signal('teaCulture', 0.2, 0.65), signal('cafeCulture', 0.68, 0.55), signal('urbanIntensity', 0.55, 0.45)],
    },
  ]),
  createQuestion('dailyLife', 'breakfast-variety', 'daily-breakfast-variety', '一周的早餐，你希望有多大变化？', [
    {
      label: '固定两三家店轮换',
      description: '熟悉老板和口味，早上不用做决定，吃完就能按计划出门。',
      signals: [signal('breakfastCulture', 0.6, 0.55), signal('communityLife', 0.5, 0.4)],
    },
    {
      label: '每天换一种口味',
      description: '愿意多走十分钟，把早餐当成一天里第一件有新鲜感的事。',
      signals: [signal('breakfastCulture', 0.85, 0.75), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '周末吃一顿有风格的早餐',
      description: '工作日可以简单，周末愿意认真排队，慢慢吃一顿有记忆点的早餐。',
      signals: [signal('breakfastCulture', 0.9, 0.8), signal('food', 0.8, 0.7)],
    },
  ]),
  createQuestion('dailyLife', 'food-adventure', 'daily-food-adventure', '面对没吃过的菜系或做法，你通常会怎样安排尝试？', [
    {
      label: '每月专门找一家新店试菜',
      description: '你愿意把一部分外食预算留给陌生口味，点菜时尽量选没吃过的。',
      signals: [signal('food', 0.9, 0.8), signal('openness', 0.7, 0.65)],
    },
    {
      label: '先看熟人推荐再决定',
      description: '有人吃过并说清楚口味后，你更愿意去试，也更放心点特色菜。',
      signals: [signal('food', 0.7, 0.6), signal('communityLife', 0.6, 0.5)],
    },
    {
      label: '反复去熟悉的老店',
      description: '你更看重稳定和熟练的手艺，陌生菜单偶尔尝试就够了。',
      signals: [signal('food', 0.55, 0.5), signal('quietness', 0.4, 0.35)],
    },
  ]),
  createQuestion('dailyLife', 'food-market-routine', 'daily-food-market-routine', '买菜这件事，你更希望日常中保留哪些方式？', [
    {
      label: '每周去一次综合市场',
      description: '可以比较食材、问做法，也顺便和摊主聊几句家常。',
      signals: [signal('food', 0.8, 0.7), signal('marketCulture', 0.85, 0.8)],
    },
    {
      label: '下班路上在社区小店补货',
      description: '不需要一次买齐，缺什么就顺路买一点，尽量少绕路。',
      signals: [signal('food', 0.6, 0.55), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '一次采购一周食材',
      description: '你愿意集中处理采购，减少每天为买菜额外出门的次数。',
      signals: [signal('food', 0.5, 0.45), signal('marketCulture', 0.25, 0.5)],
    },
  ]),
  createQuestion('dailyLife', 'slow-morning', 'daily-slow-morning', '没有闹钟的周末早晨，你希望时间怎样流过去？', [
    {
      label: '慢慢做早餐，听广播',
      description: '不急着出门，让厨房、餐桌和声音把一天的节奏调慢。',
      signals: [signal('slowPace', 0.9, 0.85), signal('breakfastCulture', 0.8, 0.7)],
    },
    {
      label: '先去附近公园走一圈',
      description: '在树荫和步道上醒过来，再顺手买杯咖啡回家。',
      signals: [signal('slowPace', 0.8, 0.7), signal('green', 0.7, 0.6)],
    },
    {
      label: '睡到自然醒，下午再社交',
      description: '上午不安排事情，下午或傍晚才见朋友、吃饭或闲逛。',
      signals: [signal('slowPace', 0.7, 0.65), signal('quietness', 0.6, 0.55)],
    },
  ]),
  createQuestion('dailyLife', 'after-work-decompression', 'daily-after-work-decompression', '工作日晚饭后，你会把哪些安排留给放松？', [
    {
      label: '沿街慢慢走三十分钟',
      description: '不设目的地，看看店里和路上的人，走到舒服再回家。',
      signals: [signal('slowPace', 0.85, 0.75), signal('walkability', 0.85, 0.8)],
    },
    {
      label: '找一家安静的店坐着发呆',
      description: '不聊天也不工作，只想在低噪音里待一会儿。',
      signals: [signal('slowPace', 0.8, 0.7), signal('quietness', 0.9, 0.85)],
    },
    {
      label: '参加固定的兴趣小组',
      description: '每周同一时间见同一群人，让运动或爱好成为下班后的锚点。',
      signals: [signal('slowPace', 0.4, 0.4), signal('communityLife', 0.8, 0.75)],
    },
  ]),
  createQuestion('dailyLife', 'quiet-home-tradeoff', 'daily-quiet-home-tradeoff', '想住得安静，你愿意接受哪些日常代价？', [
    {
      label: '离热闹街区多走十五分钟',
      description: '晚上回家路上人少一点，换窗外更少车声和人声。',
      signals: [signal('quietness', 0.9, 0.85), signal('walkability', 0.5, 0.4)],
    },
    {
      label: '接受夜间店铺更少',
      description: '十点后想买热食要提前准备，但睡觉时不容易被街面吵醒。',
      signals: [signal('quietness', 0.85, 0.8), signal('nightlife', 0.25, 0.55)],
    },
    {
      label: '楼层或朝向差一点',
      description: '只要窗外不临主路，你愿意牺牲采光或景观来换夜间安静。',
      signals: [signal('quietness', 0.9, 0.8), signal('affordability', 0.55, 0.4)],
    },
  ]),
  createQuestion('dailyLife', 'street-noise-tolerance', 'daily-street-noise-tolerance', '住处附近哪些声音会让你觉得可以长期忍受？', [
    {
      label: '清晨早餐摊的招呼声',
      description: '你接受早上被生活气息叫醒，也愿意顺手买一份热早餐。',
      signals: [signal('quietness', 0.4, 0.5), signal('breakfastCulture', 0.85, 0.75)],
    },
    {
      label: '夜里十点前的餐馆人声',
      description: '你接受晚饭时段有些热闹，但希望入夜后能逐渐安静。',
      signals: [signal('quietness', 0.5, 0.5), signal('nightlife', 0.75, 0.65)],
    },
    {
      label: '全天不断的车流声',
      description: '只要交通方便，你愿意训练自己忽略持续的路面噪音。',
      signals: [signal('quietness', 0.2, 0.6), signal('transit', 0.7, 0.55)],
    },
  ]),
  createQuestion('dailyLife', 'commute-time-budget', 'daily-commute-time-budget', '固定通勤里，你会怎样分配时间和住房花费？', [
    {
      label: '单程十五分钟，房租高一些',
      description: '你愿意为短通勤多付钱，把每天省下的时间留给生活和休息。',
      signals: [signal('walkability', 0.9, 0.75), signal('affordability', 0.3, 0.65)],
    },
    {
      label: '单程四十分钟，换更大住处',
      description: '接受每天多坐一会儿车，用同样的预算换更宽敞的房间。',
      signals: [signal('transit', 0.85, 0.8), signal('affordability', 0.75, 0.7)],
    },
    {
      label: '骑车二十分钟，少换乘',
      description: '你更喜欢自己掌握时间，不必等车，也不愿频繁转线。',
      signals: [signal('cyclingCulture', 0.9, 0.85), signal('walkability', 0.5, 0.45)],
    },
  ]),
  createQuestion('dailyLife', 'late-transit-options', 'daily-late-transit-options', '晚间回家，你会优先保留哪些交通选择？', [
    {
      label: '末班车足够晚',
      description: '偶尔加班或聚会后，仍能坐公共交通回家，不必仓促离场。',
      signals: [signal('transit', 0.9, 0.85), signal('nightlife', 0.5, 0.45)],
    },
    {
      label: '住处附近随时能叫到车',
      description: '错过末班车也不必担心，短时间内能安全回到住处。',
      signals: [signal('transit', 0.7, 0.55), signal('safety', 0.8, 0.7)],
    },
    {
      label: '步行十五分钟能到主要车站',
      description: '你愿意走一小段路换更多线路，晚归时也有稳定选择。',
      signals: [signal('transit', 0.8, 0.75), signal('walkability', 0.75, 0.65)],
    },
  ]),
  createQuestion('dailyLife', 'errand-walkability', 'daily-errand-walkability', '日常杂事，你希望有多少能靠步行解决？', [
    {
      label: '十分钟内完成买菜和取药',
      description: '日常小店集中，临时缺东西也不用专门安排半天。',
      signals: [signal('walkability', 0.95, 0.9), signal('safety', 0.6, 0.45)],
    },
    {
      label: '骑车十分钟去更全的店',
      description: '你接受范围稍远一点，只要一路好骑、停车方便。',
      signals: [signal('cyclingCulture', 0.85, 0.8), signal('walkability', 0.6, 0.5)],
    },
    {
      label: '坐两站公交集中办事',
      description: '你更愿意把几件事放在同一趟出行里完成。',
      signals: [signal('transit', 0.9, 0.8), signal('walkability', 0.35, 0.5)],
    },
  ]),
  createQuestion('dailyLife', 'workday-lunch', 'daily-workday-lunch', '工作日午餐，你更愿意怎样安排？', [
    {
      label: '楼下吃二十分钟的家常饭',
      description: '不需要提前准备，走出去就能吃到热菜，再按时回来。',
      signals: [signal('food', 0.8, 0.7), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '去有座位的小店慢慢吃',
      description: '愿意多留一会儿，让午餐成为工作日中间真正的停顿。',
      signals: [signal('food', 0.75, 0.7), signal('slowPace', 0.8, 0.75)],
    },
    {
      label: '提前备饭，午休留在室内',
      description: '更看重安静和可控制的花费，吃饭不必每天出门。',
      signals: [signal('food', 0.55, 0.45), signal('quietness', 0.6, 0.55)],
    },
  ]),
  createQuestion('dailyLife', 'family-night-out', 'daily-family-night-out', '带孩子或与家人晚上出门，你会希望附近有哪些选择？', [
    {
      label: '有儿童座椅的家庭餐馆',
      description: '早点开饭、早点收摊，桌距不拥挤，带孩子也不用一直紧张。',
      signals: [signal('familyFriendly', 0.9, 0.85), signal('food', 0.75, 0.65)],
    },
    {
      label: '照明良好的口袋公园',
      description: '饭后可以让孩子跑一会儿，家长坐在看得见的地方。',
      signals: [signal('familyFriendly', 0.85, 0.75), signal('publicSpace', 0.8, 0.7)],
    },
    {
      label: '一站式吃饭和买东西的商场',
      description: '天气不好也能完成晚餐和采购，不必带着一家人反复转场。',
      signals: [signal('familyFriendly', 0.7, 0.6), signal('urbanIntensity', 0.6, 0.45)],
    },
  ]),
  createQuestion('dailyLife', 'family-weekend', 'daily-family-weekend', '周末的家庭活动，你愿意为哪些场景多走几步？', [
    {
      label: '步行去社区图书馆或亲子空间',
      description: '不用开车，孩子也容易记住路线，随时可以出发。',
      signals: [signal('familyFriendly', 0.9, 0.8), signal('walkability', 0.85, 0.75)],
    },
    {
      label: '坐车去有大草地的大公园',
      description: '愿意为更开阔的玩耍空间多走一段路，带足水和垫子。',
      signals: [signal('familyFriendly', 0.85, 0.75), signal('green', 0.85, 0.8)],
    },
    {
      label: '留在附近参加邻里亲子活动',
      description: '活动规模不必大，能遇到熟悉的家庭、孩子有伴就够。',
      signals: [signal('familyFriendly', 0.8, 0.7), signal('communityLife', 0.8, 0.75)],
    },
  ]),
  createQuestion('dailyLife', 'family-dining', 'daily-family-dining', '一家人日常吃饭，你更看重哪些条件？', [
    {
      label: '餐厅有儿童餐具和大桌',
      description: '一家人能坐在一起，孩子也有合适餐具，不必分桌将就。',
      signals: [signal('familyFriendly', 0.8, 0.7), signal('food', 0.7, 0.6)],
    },
    {
      label: '街边小店出餐快',
      description: '孩子不用等太久，吃完还能顺路散步或回家。',
      signals: [signal('familyFriendly', 0.75, 0.65), signal('food', 0.6, 0.5)],
    },
    {
      label: '能买到适合全家的熟食',
      description: '忙碌时买几样回家拼成一桌，省去做饭和洗碗。',
      signals: [signal('familyFriendly', 0.7, 0.6), signal('marketCulture', 0.6, 0.5)],
    },
  ]),
  createQuestion('dailyLife', 'nightlife-companionship', 'daily-nightlife-companionship', '夜里出门时，哪些场景会让你更愿意逗留？', [
    {
      label: '营业到深夜的书店',
      description: '可以翻书、看小展，安静地待到自己想回家。',
      signals: [signal('nightlife', 0.8, 0.7), signal('indieCulture', 0.85, 0.75)],
    },
    {
      label: '能聊天又不吵的甜品店',
      description: '座位舒服，音乐不过响，适合慢慢说完一段话。',
      signals: [signal('nightlife', 0.85, 0.75), signal('quietness', 0.6, 0.5)],
    },
    {
      label: '有夜间市集和街头表演的广场',
      description: '你愿意在人群和音乐里走动，随时停下来看看。',
      signals: [signal('nightlife', 0.9, 0.8), signal('publicSpace', 0.8, 0.7)],
    },
  ]),
  createQuestion('dailyLife', 'cafe-social-boundary', 'daily-cafe-social-boundary', '在咖啡馆里，你更喜欢怎样使用公共座位？', [
    {
      label: '和熟人坐一下午慢慢聊',
      description: '不赶时间，点几次饮料，把见面当作半天的安排。',
      signals: [signal('cafeCulture', 0.8, 0.7), signal('openness', 0.55, 0.6)],
    },
    {
      label: '独自工作，邻桌不必搭话',
      description: '需要一张稳定桌子和适度背景声，不想被反复打断。',
      signals: [signal('cafeCulture', 0.75, 0.65), signal('openness', 0.25, 0.55)],
    },
    {
      label: '拼桌认识新朋友',
      description: '你愿意从一句闲聊开始，接受一点热闹和不确定。',
      signals: [signal('cafeCulture', 0.7, 0.6), signal('openness', 0.85, 0.75)],
    },
  ]),
  createQuestion('dailyLife', 'tea-ritual', 'daily-tea-ritual', '如果把喝茶变成固定习惯，你愿意投入哪些时间？', [
    {
      label: '每天早饭后泡十分钟',
      description: '不需要复杂仪式，一小壶茶就能把早餐和上午分开。',
      signals: [signal('teaCulture', 0.8, 0.7), signal('breakfastCulture', 0.65, 0.55)],
    },
    {
      label: '每周约人喝一个下午',
      description: '喝茶是见面的理由，你会留出完整时间和座位慢慢聊。',
      signals: [signal('teaCulture', 0.85, 0.75), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '每到新地方就找茶馆体验',
      description: '你愿意花时间比较茶叶、泡法和空间，把喝茶当成探索的一部分。',
      signals: [signal('teaCulture', 0.75, 0.7), signal('openness', 0.7, 0.6)],
    },
  ]),
  createQuestion('dailyLife', 'evening-snack-occasions', 'daily-evening-snack-occasions', '哪些情况下你愿意为夜间餐饮破例？', [
    {
      label: '加班回家后买点热食',
      description: '住处附近有还开着的摊或小店，能快速解决一顿。',
      signals: [signal('nightMarketCulture', 0.75, 0.65), signal('food', 0.75, 0.65)],
    },
    {
      label: '朋友来访时下楼吃宵夜',
      description: '不提前计划，临时找到能坐下来的夜宵摊就够了。',
      signals: [signal('nightMarketCulture', 0.85, 0.75), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '周末夜里买点甜点',
      description: '愿意多走几步，把一份小吃当作周末晚间的奖励。',
      signals: [signal('nightMarketCulture', 0.8, 0.7), signal('nightlife', 0.6, 0.55)],
    },
  ]),
  createQuestion('dailyLife', 'schedule-flexibility', 'daily-schedule-flexibility', '你理想的一天里，作息节奏更接近哪些安排？', [
    {
      label: '早上七点前起床',
      description: '中午前把事情办完，下午和晚上留给运动、家人或休息。',
      signals: [signal('slowPace', 0.45, 0.45), signal('breakfastCulture', 0.6, 0.5)],
    },
    {
      label: '上午慢慢开始，晚上更清醒',
      description: '你愿意把工作、吃饭和见朋友安排到更晚的时段。',
      signals: [signal('slowPace', 0.8, 0.7), signal('nightlife', 0.65, 0.6)],
    },
    {
      label: '时间不固定，困了就睡',
      description: '更看重自主安排，不想每天被同一种作息钉住。',
      signals: [signal('slowPace', 0.9, 0.8), signal('quietness', 0.55, 0.45)],
    },
  ]),
  createQuestion('dailyLife', 'cafe-tea-engagement', 'daily-cafe-tea-engagement', '一周里，咖啡和茶各自要占多少位置？哪些安排符合你的习惯？', [
    {
      label: '我不需要专门买咖啡或茶',
      description: '凉白开或家里现成的饮品就够，不为咖啡店和茶馆绕路。',
      signals: [signal('cafeCulture', 0.2, 0.6), signal('teaCulture', 0.25, 0.6)],
    },
    {
      label: '偶尔坐一次咖啡店或茶馆',
      description: '周末或见朋友时去一次，平时在家喝什么都可以。',
      signals: [signal('cafeCulture', 0.55, 0.7), signal('teaCulture', 0.55, 0.7)],
    },
    {
      label: '每天固定一杯咖啡或茶',
      description: '愿意为顺口的一杯绕几分钟路，把店当成日常路线的一部分。',
      signals: [signal('cafeCulture', 0.85, 0.8), signal('teaCulture', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'breakfast-night-market-time', 'daily-breakfast-night-market-time', '早餐和夜市，你愿意为哪些时段专门出门？', [
    {
      label: '早餐在家吃，晚上不去夜市',
      description: '早上用现成食物解决，夜里更愿意留在家，不为摊位专门出门。',
      signals: [signal('breakfastCulture', 0.25, 0.65), signal('nightMarketCulture', 0.2, 0.65)],
    },
    {
      label: '周末早餐外食，夜市偶尔逛一次',
      description: '把早餐摊和夜市当作偶尔换口味的地方，不必每周都去。',
      signals: [signal('breakfastCulture', 0.6, 0.65), signal('nightMarketCulture', 0.55, 0.65)],
    },
    {
      label: '愿意早起排队，也愿意晚归逛夜市',
      description: '早餐和夜市都值得专门安排时间，甚至改变起床或睡觉的节奏。',
      signals: [signal('breakfastCulture', 0.85, 0.8), signal('nightMarketCulture', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'active-travel-mode', 'daily-active-travel-mode', '买菜办事时，你更愿意走路、骑车还是坐车？', [
    {
      label: '办事开车，不愿骑车或等公交',
      description: '宁可把东西一次装上车，也不想为短途出门找车、等车或走路。',
      signals: [signal('cyclingCulture', 0.2, 0.65), signal('transit', 0.2, 0.65)],
    },
    {
      label: '偶尔骑车或坐两站公交',
      description: '天气合适时骑车，东西多时坐两站车，不追求每天都靠同一种方式。',
      signals: [signal('cyclingCulture', 0.55, 0.65), signal('transit', 0.55, 0.65)],
    },
    {
      label: '固定骑车办事，也常坐公交转线',
      description: '愿意把骑车和公共交通变成主要日常，接受换乘和停车的小麻烦。',
      signals: [signal('cyclingCulture', 0.85, 0.8), signal('transit', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'market-walk-food-trip', 'daily-market-walk-food-trip', '买菜和吃饭这件事，你愿意为走路和市场花多少时间？', [
    {
      label: '不愿为买菜走路，开车一次囤货',
      description: '市场远一点无所谓，最好一次买齐，平时少为吃饭再出门。',
      signals: [signal('walkability', 0.2, 0.65), signal('food', 0.25, 0.65)],
    },
    {
      label: '步行去附近小市场，买几样常吃的东西',
      description: '愿意走十分钟左右，挑当天要吃的菜，不必一次囤很多。',
      signals: [signal('walkability', 0.55, 0.7), signal('marketCulture', 0.55, 0.7)],
    },
    {
      label: '按固定路线步行逛市场，顺便解决一餐',
      description: '买菜、吃小吃和看摊主出摊能连在一起，愿意把半天交给市场。',
      signals: [signal('walkability', 0.85, 0.8), signal('marketCulture', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'neighborhood-family-weekend', 'daily-neighborhood-family-weekend', '周末的邻里活动和家庭活动，你愿意留出多少时间？', [
    {
      label: '我不需要固定邻里活动',
      description: '家庭活动也各自安排，周末更愿意待在家里，不参加公共聚会。',
      signals: [signal('communityLife', 0.25, 0.65), signal('familyFriendly', 0.25, 0.65)],
    },
    {
      label: '每月一次邻里或家庭活动',
      description: '偶尔和邻居吃顿饭，或陪家人参加一次活动，频率不用很高。',
      signals: [signal('communityLife', 0.55, 0.7), signal('familyFriendly', 0.55, 0.7)],
    },
    {
      label: '愿意把周末固定留给邻里和家庭活动',
      description: '经常参加楼里或社区的活动，也希望家人有固定的活动安排。',
      signals: [signal('communityLife', 0.85, 0.8), signal('familyFriendly', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'night-public-space-safety', 'daily-night-public-space-safety', '晚上在住处附近活动，你会怎样选择公共空间和安全投入？', [
    {
      label: '我不需要夜间巡看，也不想在户外久留',
      description: '晚上直接回家，普通门禁就够，不要求有额外巡逻或夜间广场。',
      signals: [signal('safety', 0.3, 0.65), signal('publicSpace', 0.2, 0.65)],
    },
    {
      label: '偶尔在有照明的公共空间坐一会儿',
      description: '饭后走到附近坐坐，希望灯光和行人基本够用，但不追求很热闹。',
      signals: [signal('safety', 0.55, 0.7), signal('publicSpace', 0.55, 0.7)],
    },
    {
      label: '愿意常去夜里有人的广场和步道',
      description: '希望夜间也有开放空间、照明和人流，愿意经常出门活动。',
      signals: [signal('safety', 0.85, 0.8), signal('publicSpace', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'green-indie-weekend', 'daily-green-indie-weekend', '周末寻找绿地和独立文化活动，你愿意专程出门吗？', [
    {
      label: '我不需要专程去绿地或独立文化场所',
      description: '待在家或随便走走就够，不把公园和小型展览列入固定周末。',
      signals: [signal('green', 0.2, 0.65), signal('indieCulture', 0.2, 0.65)],
    },
    {
      label: '偶尔去一次公园或小展览',
      description: '天气好或有朋友约时出门，愿意为一次活动安排半天。',
      signals: [signal('green', 0.55, 0.7), signal('indieCulture', 0.55, 0.7)],
    },
    {
      label: '愿意每周专门安排绿地和文化活动',
      description: '把公园、小型演出或独立展览写成固定周末计划，愿意为此坐车。',
      signals: [signal('green', 0.85, 0.8), signal('indieCulture', 0.85, 0.8)],
    },
  ]),
  createQuestion('dailyLife', 'pace-intensity-food-simple', 'daily-pace-intensity-food-simple', '日常节奏、周边热闹程度和吃饭方式，你更接受哪种组合？', [
    {
      label: '宁可少一点热闹，吃饭简单就好',
      description: '附近店少也没关系，日子慢一点，家里煮面或吃现成饭就够。',
      signals: [signal('slowPace', 0.25, 0.65), signal('urbanIntensity', 0.2, 0.65)],
    },
    {
      label: '节奏适中，有几家固定餐馆和店铺',
      description: '不用追赶太多新鲜事，但下班后有几家熟悉的店可以吃饭和买东西。',
      signals: [signal('food', 0.55, 0.7), signal('urbanIntensity', 0.55, 0.7)],
    },
    {
      label: '喜欢楼下全天热闹，吃饭选择越多越好',
      description: '愿意住在店铺密集、随时能出门吃饭的地方，接受更快的日常节奏。',
      signals: [signal('urbanIntensity', 0.85, 0.8), signal('food', 0.85, 0.8)],
    },
  ]),];
