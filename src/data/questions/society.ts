import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const societyQuestions: Question[] = [
  createQuestion('society', 'newcomer-welcome', 'society-newcomer-welcome', '刚搬到一个社区，哪些欢迎方式会让你愿意参与？', [
    {
      label: '邻居当面介绍并留下联系方式',
      description: '你愿意从一次简短的见面开始，知道遇到小事可以找谁。',
      signals: [signal('communityLife', 0.9, 0.85), signal('openness', 0.85, 0.75)],
    },
    {
      label: '楼下有新人聚会的小海报',
      description: '先参加一场轻松活动，比逐户认识更自然。',
      signals: [signal('communityLife', 0.75, 0.7), signal('diversity', 0.7, 0.6)],
    },
    {
      label: '先在线上群里观察一阵',
      description: '你愿意加入信息群，但想等熟悉规则后再线下见面。',
      signals: [signal('communityLife', 0.55, 0.5), signal('openness', 0.45, 0.55)],
    },
  ]),
  createQuestion('society', 'neighbor-help-boundary', 'society-neighbor-help-boundary', '和邻居相处时，哪些互助行为你能接受？', [
    {
      label: '见面打招呼，偶尔互相搭把手',
      description: '不需要频繁来往，但临时搬东西或收快递时可以开口。',
      signals: [signal('communityLife', 0.75, 0.7), signal('safety', 0.7, 0.6)],
    },
    {
      label: '临时借工具，但不交换门锁密码',
      description: '你愿意建立具体、有限的信任，同时保留清楚的私人边界。',
      signals: [signal('communityLife', 0.8, 0.75), signal('safety', 0.85, 0.8)],
    },
    {
      label: '把备用钥匙交给信任的邻居',
      description: '你接受更深的互助关系，相信长期相处能换来可靠照应。',
      signals: [signal('communityLife', 0.9, 0.8), signal('safety', 0.6, 0.5)],
    },
  ]),
  createQuestion('society', 'diverse-neighbor-living', 'society-diverse-neighbor-living', '邻居有不同生活习惯和家庭结构时，你希望社区怎样相处？', [
    {
      label: '公共空间自然混处',
      description: '不刻意分区，不同年龄和作息的人在同一个空间里各自活动。',
      signals: [signal('diversity', 0.9, 0.8), signal('publicSpace', 0.8, 0.7)],
    },
    {
      label: '为不同家庭组织活动',
      description: '让单身、伴侣、有孩子或需要照护的人都能找到适合的参与方式。',
      signals: [signal('diversity', 0.85, 0.75), signal('familyFriendly', 0.8, 0.7)],
    },
    {
      label: '各自安静生活，不过度打听',
      description: '你尊重差异，但更看重彼此不干扰，少问私事。',
      signals: [signal('diversity', 0.55, 0.5), signal('quietness', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'stranger-help', 'society-stranger-help', '在公共空间遇到陌生人需要帮助，你会采取哪些做法？', [
    {
      label: '先停下来问清情况',
      description: '确认对方需要什么，再判断自己能帮到哪一步。',
      signals: [signal('openness', 0.65, 0.6), signal('safety', 0.7, 0.65)],
    },
    {
      label: '找店员或附近的人一起处理',
      description: '你愿意帮忙，但希望有第三方在场，让双方都更安心。',
      signals: [signal('safety', 0.9, 0.8), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '保持距离，帮忙呼叫求助',
      description: '不一定亲自介入，但会确保对方得到专业或及时的帮助。',
      signals: [signal('safety', 0.8, 0.75), signal('openness', 0.4, 0.45)],
    },
  ]),
  createQuestion('society', 'street-friendly-details', 'society-street-friendly-details', '走在陌生街区，哪些细节会让你更愿意多停留？', [
    {
      label: '店员自然打招呼',
      description: '不强行推销，也不把你当闯入者，问路时愿意简单回应。',
      signals: [signal('openness', 0.8, 0.7), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '路口视线上通透',
      description: '行人不断，转弯处能提前看见对方，走起来更安心。',
      signals: [signal('safety', 0.9, 0.8), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '有长椅、树荫和空地',
      description: '走累了可以坐下，不必消费也能停一会儿。',
      signals: [signal('publicSpace', 0.9, 0.8), signal('green', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'night-walk-conditions', 'society-night-walk-conditions', '夜里独自步行回家，你会把哪些条件视为必需？', [
    {
      label: '路灯连续，转弯处没有暗角',
      description: '不只看主路，连回家的小段路也要保持清楚可见。',
      signals: [signal('safety', 0.95, 0.9), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '沿街店铺仍营业',
      description: '路上有人和灯，遇到问题时也容易走进店里求助。',
      signals: [signal('safety', 0.85, 0.75), signal('nightlife', 0.7, 0.6)],
    },
    {
      label: '公交站离家不超过五分钟',
      description: '下车后不用走太远，减少夜间最后一段独行距离。',
      signals: [signal('transit', 0.9, 0.8), signal('safety', 0.8, 0.75)],
    },
  ]),
  createQuestion('society', 'children-independent-range', 'society-children-independent-range', '让孩子在社区里独立活动，你能接受哪些范围？', [
    {
      label: '在楼下玩，家长能看到',
      description: '孩子可以在视线范围内活动，家长不必一直贴身跟着。',
      signals: [signal('safety', 0.9, 0.8), signal('familyFriendly', 0.85, 0.75)],
    },
    {
      label: '自己去十分钟内的活动点',
      description: '途中有人行道、路口和熟悉店铺，孩子能按固定路线往返。',
      signals: [signal('safety', 0.85, 0.8), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '和同伴坐公交去远一点',
      description: '孩子稍大后可以结伴坐车，你希望线路简单、换乘少。',
      signals: [signal('transit', 0.8, 0.7), signal('safety', 0.65, 0.6)],
    },
  ]),
  createQuestion('society', 'public-trust', 'society-public-trust', '对社区里的陌生人，你愿意保留多少日常信任？', [
    {
      label: '快递放门口也基本放心',
      description: '你相信楼里大多数人会守规矩，偶发问题可以按流程处理。',
      signals: [signal('safety', 0.9, 0.8), signal('communityLife', 0.75, 0.65)],
    },
    {
      label: '夜里有陌生人会提高警惕',
      description: '你愿意保持礼貌，但不会因为对方看起来友善就完全放松。',
      signals: [signal('safety', 0.55, 0.65), signal('openness', 0.35, 0.55)],
    },
    {
      label: '遇到新面孔先观察再判断',
      description: '不急着热情，也不预设恶意，靠具体行为建立印象。',
      signals: [signal('openness', 0.6, 0.55), signal('safety', 0.7, 0.65)],
    },
  ]),
  createQuestion('society', 'community-event-forms', 'society-community-event-forms', '社区组织活动时，哪些形式你愿意参加？', [
    {
      label: '每月一次的楼道聚餐',
      description: '大家各带一道菜，坐下来认识同楼的人。',
      signals: [signal('communityLife', 0.9, 0.8), signal('food', 0.8, 0.7)],
    },
    {
      label: '周末旧物交换或跳蚤市场',
      description: '把不用的东西拿出来，和邻居交换，也顺便聊天。',
      signals: [signal('communityLife', 0.75, 0.7), signal('marketCulture', 0.85, 0.75)],
    },
    {
      label: '主题讲座或读书会',
      description: '围绕一个具体话题见面，比单纯寒暄更容易开始交流。',
      signals: [signal('communityLife', 0.7, 0.6), signal('openness', 0.75, 0.65)],
    },
  ]),
  createQuestion('society', 'shared-open-space', 'society-shared-open-space', '楼下有一块公共空地，你希望它怎样使用？', [
    {
      label: '留作可预约的共享厨房',
      description: '邻居能一起做饭、办小型聚餐，也能按规则使用设备。',
      signals: [signal('communityLife', 0.85, 0.75), signal('food', 0.8, 0.7)],
    },
    {
      label: '设置儿童和老人共用的休息区',
      description: '两边都能坐，家长和照护者也能在同一个空间里互相看见。',
      signals: [signal('communityLife', 0.8, 0.7), signal('familyFriendly', 0.9, 0.8)],
    },
    {
      label: '保持开放草地，少设固定设施',
      description: '空间用途不必规定太细，散步、野餐或独处都可以发生。',
      signals: [signal('publicSpace', 0.85, 0.75), signal('green', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'neighbor-care-help', 'society-neighbor-care-help', '家里临时需要照应时，你会接受哪些邻里互助？', [
    {
      label: '请邻居帮收一次快递',
      description: '短时间的小事可以开口，不必马上找付费服务。',
      signals: [signal('communityLife', 0.8, 0.7), signal('safety', 0.75, 0.65)],
    },
    {
      label: '在社区群里找临时照护经验',
      description: '你愿意向附近的人询问可靠资源，也接受以后回报帮助。',
      signals: [signal('communityLife', 0.85, 0.75), signal('familyFriendly', 0.8, 0.7)],
    },
    {
      label: '尽量不麻烦邻居，优先找服务',
      description: '你更希望用付费方式换来明确边界和稳定质量。',
      signals: [signal('communityLife', 0.4, 0.5), signal('affordability', 0.7, 0.55)],
    },
  ]),
  createQuestion('society', 'neighbor-conflict', 'society-neighbor-conflict', '邻里因噪音或占用公共空间产生分歧时，你接受哪些处理方式？', [
    {
      label: '先私下沟通并留出改正时间',
      description: '尽量不把小事闹大，但会把具体影响说清楚。',
      signals: [signal('communityLife', 0.75, 0.65), signal('openness', 0.6, 0.55)],
    },
    {
      label: '请物业或社区工作人员介入',
      description: '当沟通无效时，让熟悉规则的人来协调。',
      signals: [signal('safety', 0.8, 0.7), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '通过共同约定解决问题',
      description: '把安静时段、公共空间使用方式写清楚，减少下一次争执。',
      signals: [signal('communityLife', 0.9, 0.8), signal('publicSpace', 0.7, 0.6)],
    },
  ]),
  createQuestion('society', 'social-dining', 'society-social-dining', '和不太熟的人一起吃饭，你会怎样选择座位和话题？', [
    {
      label: '坐在长桌边听大家聊',
      description: '不必成为中心，能跟着话题偶尔接几句就够了。',
      signals: [signal('openness', 0.75, 0.65), signal('food', 0.6, 0.5)],
    },
    {
      label: '和两三个人深入聊',
      description: '你更愿意在小范围里谈具体生活，不参加全场寒暄。',
      signals: [signal('openness', 0.5, 0.5), signal('quietness', 0.75, 0.65)],
    },
    {
      label: '主动介绍自己并询问对方',
      description: '你愿意先开口，让陌生人更快找到共同话题。',
      signals: [signal('openness', 0.9, 0.8), signal('diversity', 0.7, 0.6)],
    },
  ]),
  createQuestion('society', 'new-food-openness', 'society-new-food-openness', '社区里新开一家口味陌生的小店，你会怎样尝试？', [
    {
      label: '第一周就去试最陌生的菜',
      description: '你愿意承担不合口味的风险，把新鲜感放在前面。',
      signals: [signal('openness', 0.9, 0.8), signal('food', 0.8, 0.7)],
    },
    {
      label: '等邻居评价稳定后再去',
      description: '先听住得近的人怎么说，再决定是否专门安排一顿。',
      signals: [signal('openness', 0.55, 0.5), signal('communityLife', 0.6, 0.5)],
    },
    {
      label: '先点最保守的一款',
      description: '你愿意接触新店，但会从熟悉的口味开始判断是否再来。',
      signals: [signal('openness', 0.45, 0.45), signal('food', 0.7, 0.6)],
    },
  ]),
  createQuestion('society', 'different-lifestyle-neighbor', 'society-different-lifestyle-neighbor', '新搬来的人生活方式和你很不同时，你会怎样相处？', [
    {
      label: '先了解对方的作息和习惯',
      description: '把可能互相影响的事情说在前面，减少之后猜测。',
      signals: [signal('diversity', 0.9, 0.8), signal('openness', 0.8, 0.7)],
    },
    {
      label: '保持礼貌但不过度来往',
      description: '愿意点头和帮忙，但不把彼此变成必须频繁联系的关系。',
      signals: [signal('diversity', 0.55, 0.5), signal('quietness', 0.7, 0.6)],
    },
    {
      label: '邀请参加一次公共活动',
      description: '用共同做事代替查问背景，让陌生感自然降低。',
      signals: [signal('diversity', 0.85, 0.75), signal('communityLife', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'language-difference', 'society-language-difference', '在公共空间听到不熟悉的语言或口音，你会有哪些感受？', [
    {
      label: '觉得这是日常的一部分',
      description: '不会特别在意，也不会要求对方换成你熟悉的方式。',
      signals: [signal('diversity', 0.85, 0.75), signal('openness', 0.8, 0.7)],
    },
    {
      label: '有点好奇，但尊重对方',
      description: '你可能会想了解，但不会追问个人经历或模仿口音。',
      signals: [signal('diversity', 0.75, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '希望公共提示提供多种语言',
      description: '让不熟悉通用表达的人也能独立看懂规则和信息。',
      signals: [signal('diversity', 0.9, 0.8), signal('publicSpace', 0.7, 0.6)],
    },
  ]),
  createQuestion('society', 'social-boundary-friends', 'society-social-boundary-friends', '和工作伙伴或熟人相处，你希望哪些边界被尊重？', [
    {
      label: '下班后非紧急事情不联系',
      description: '工作和生活分开，消息可以第二天再回。',
      signals: [signal('quietness', 0.8, 0.7), signal('communityLife', 0.4, 0.45)],
    },
    {
      label: '周末可以一起吃饭',
      description: '愿意把关系延伸到工作之外，但不追问收入、婚恋或家庭细节。',
      signals: [signal('communityLife', 0.75, 0.65), signal('openness', 0.6, 0.55)],
    },
    {
      label: '愿意分享家庭近况',
      description: '你接受更近的关系，也愿意在对方需要时提供具体帮助。',
      signals: [signal('communityLife', 0.9, 0.8), signal('openness', 0.85, 0.75)],
    },
  ]),
  createQuestion('society', 'public-small-talk', 'society-public-small-talk', '在排队、候车或公园长椅上，你愿意和陌生人聊到什么程度？', [
    {
      label: '只聊天气或眼前的小事',
      description: '几句话就能结束，不必交换联系方式。',
      signals: [signal('openness', 0.55, 0.5), signal('publicSpace', 0.6, 0.5)],
    },
    {
      label: '对方主动时聊十几分钟',
      description: '你愿意顺着话题多说一会儿，但仍保持轻松的边界。',
      signals: [signal('openness', 0.75, 0.65), signal('communityLife', 0.65, 0.55)],
    },
    {
      label: '戴耳机，不开启对话',
      description: '公共空间对你首先是独处的地方，不想被随机打断。',
      signals: [signal('openness', 0.3, 0.55), signal('quietness', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'habit-differences', 'society-habit-differences', '邻居的作息、饮食或节日习惯不同，你更希望怎样处理？', [
    {
      label: '提前说明，不要求完全迁就',
      description: '把可能影响对方的事情讲清楚，也接受自己需要让一步。',
      signals: [signal('diversity', 0.85, 0.75), signal('communityLife', 0.8, 0.7)],
    },
    {
      label: '约定共同的安静时段',
      description: '不规定彼此怎么生活，但对休息时间形成清楚共识。',
      signals: [signal('quietness', 0.9, 0.8), signal('communityLife', 0.75, 0.65)],
    },
    {
      label: '尊重差异，保持礼貌距离',
      description: '你认可不同习惯，也愿意在需要时说明边界，平时各过各的。',
      signals: [signal('diversity', 0.6, 0.55), signal('quietness', 0.8, 0.7)],
    },
  ]),
  createQuestion('society', 'public-square-participation', 'society-public-square-participation', '公共广场有人跳舞、摆摊或表演时，你会怎样参与？', [
    {
      label: '停下来观看一会儿',
      description: '不一定要加入，但愿意感受现场的热闹。',
      signals: [signal('publicSpace', 0.8, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '加入活动一起做点事',
      description: '你愿意跟着跳一段、买件手作或帮忙搭台。',
      signals: [signal('communityLife', 0.85, 0.75), signal('diversity', 0.8, 0.7)],
    },
    {
      label: '绕开热闹区域',
      description: '你支持公共空间被使用，但自己更想保留安静路线。',
      signals: [signal('publicSpace', 0.45, 0.5), signal('quietness', 0.85, 0.75)],
    },
  ]),
  createQuestion('society', 'new-area-exploration', 'society-new-area-exploration', '搬到新住处后的第一个月，你会怎样熟悉周围？', [
    {
      label: '每天换一条路散步',
      description: '记下早餐店、药店和可以坐下来的地方，慢慢建立自己的路线。',
      signals: [signal('openness', 0.8, 0.7), signal('walkability', 0.85, 0.75)],
    },
    {
      label: '加入社区群直接问邻居',
      description: '用别人的日常经验减少试错，也顺便认识附近的人。',
      signals: [signal('communityLife', 0.8, 0.7), signal('openness', 0.75, 0.65)],
    },
    {
      label: '先按固定路线生活',
      description: '等基本生活稳定后，再慢慢探索周围的新地方。',
      signals: [signal('openness', 0.4, 0.45), signal('quietness', 0.7, 0.6)],
    },
  ]),
  createQuestion('society', 'stranger-request', 'society-stranger-request', '陌生人向你借手机或问路时，你会怎样做？', [
    {
      label: '停下来听完再决定',
      description: '先了解对方真正需要什么，再判断帮助的范围。',
      signals: [signal('openness', 0.7, 0.6), signal('safety', 0.65, 0.55)],
    },
    {
      label: '可以指路但不交出手机',
      description: '你愿意提供信息，同时保留清楚的物品和身体边界。',
      signals: [signal('safety', 0.85, 0.75), signal('openness', 0.45, 0.5)],
    },
    {
      label: '带到店铺或服务台处理',
      description: '把请求交给更合适的人和环境，也能保护双方。',
      signals: [signal('communityLife', 0.8, 0.7), signal('safety', 0.85, 0.75)],
    },
  ]),
  createQuestion('society', 'community-volunteer', 'society-community-volunteer', '社区需要志愿者时，你愿意投入哪些时间？', [
    {
      label: '每月整理一次公共书架',
      description: '用固定的一小段时间维护大家都能用的空间。',
      signals: [signal('communityLife', 0.9, 0.8), signal('green', 0.6, 0.5)],
    },
    {
      label: '临时帮忙看活动摊位',
      description: '活动缺人时搭把手，不必加入长期组织。',
      signals: [signal('communityLife', 0.8, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '只线上转发信息',
      description: '愿意帮活动被更多人看到，但不安排现场时间。',
      signals: [signal('communityLife', 0.45, 0.5), signal('openness', 0.5, 0.45)],
    },
  ]),
  createQuestion('society', 'new-community-activity', 'society-new-community-activity', '社区出现一种你没参加过的公共活动，你会怎样判断是否加入？', [
    {
      label: '先看规则和费用是否公开',
      description: '知道时间、地点、收费和退出方式后，再决定是否报名。',
      signals: [signal('openness', 0.6, 0.55), signal('safety', 0.8, 0.7)],
    },
    {
      label: '约一个熟人一起去',
      description: '有熟悉的人在场，你更愿意进入陌生群体。',
      signals: [signal('communityLife', 0.8, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '直接报名，到现场再适应',
      description: '你愿意先行动，通过实际参与了解活动是否适合自己。',
      signals: [signal('openness', 0.95, 0.85), signal('diversity', 0.75, 0.65)],
    },
  ]),
  createQuestion('society', 'neighbor-mutual-aid-night', 'society-neighbor-mutual-aid-night', '社区互助和夜间安全，你愿意接受哪些安排？', [
    {
      label: '我不需要邻里互助活动',
      description: '普通点头和门禁就够，夜间也不指望额外巡逻。',
      signals: [signal('communityLife', 0.25, 0.65), signal('safety', 0.25, 0.65)],
    },
    {
      label: '偶尔参加，夜间有基本照明就够',
      description: '邻居临时搭把手可以接受，但不需要固定聚会或频繁巡看。',
      signals: [signal('communityLife', 0.55, 0.7), signal('safety', 0.55, 0.7)],
    },
    {
      label: '愿意常参加互助，也希望夜间有人巡看',
      description: '把邻里互助当作日常支持，也愿意为更可靠的夜间秩序多走几步。',
      signals: [signal('communityLife', 0.85, 0.8), signal('safety', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'different-family-contact', 'society-different-family-contact', '邻居背景和家庭活动很不一样时，你愿意接触多少？', [
    {
      label: '宁可少和不同家庭来往',
      description: '各自过日子就好，不主动参加背景差异较大的家庭活动。',
      signals: [signal('diversity', 0.25, 0.65), signal('familyFriendly', 0.25, 0.65)],
    },
    {
      label: '偶尔和不同家庭参加一次活动',
      description: '有具体主题时愿意去一次，平时仍和熟悉的家庭来往更多。',
      signals: [signal('diversity', 0.55, 0.7), signal('familyFriendly', 0.55, 0.7)],
    },
    {
      label: '愿意主动认识并常参加家庭活动',
      description: '喜欢不同背景的人一起做事，也愿意把家人带进固定社区活动。',
      signals: [signal('diversity', 0.85, 0.8), signal('familyFriendly', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'community-market-effort', 'society-community-market-effort', '社区集市或旧物交换，你愿意投入多少时间？', [
    {
      label: '我不需要社区集市',
      description: '买东西去固定店铺就够，不想为摆摊、交换和收拾额外花时间。',
      signals: [signal('marketCulture', 0.25, 0.65), signal('communityLife', 0.25, 0.65)],
    },
    {
      label: '偶尔逛一次，和熟人打个招呼',
      description: '路过时看看摊位，遇到认识的人聊几句，但不固定参加。',
      signals: [signal('marketCulture', 0.55, 0.7), signal('communityLife', 0.55, 0.7)],
    },
    {
      label: '愿意固定摆摊或做志愿者',
      description: '把集市当作社区生活的一部分，愿意定期出摊、交换或帮忙收场。',
      signals: [signal('marketCulture', 0.85, 0.8), signal('communityLife', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'public-space-stranger-contact', 'society-public-space-stranger-contact', '社区公共空间里遇到陌生邻居，你愿意停留和互动吗？', [
    {
      label: '我不需要公共空间，也不想多聊',
      description: '路过就回家，不想在共享座位或空地上停留，也尽量不开启谈话。',
      signals: [signal('publicSpace', 0.25, 0.65), signal('openness', 0.25, 0.65)],
    },
    {
      label: '偶尔坐下，和熟悉的人聊几句',
      description: '有座位时愿意停一会儿，但主要和已经认识的人说话。',
      signals: [signal('publicSpace', 0.55, 0.7), signal('openness', 0.55, 0.7)],
    },
    {
      label: '愿意常去公共空间，也主动认识新邻居',
      description: '把共享空间当作日常会面地点，愿意和陌生人从具体话题开始聊天。',
      signals: [signal('publicSpace', 0.85, 0.8), signal('openness', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'community-meal-budget', 'society-community-meal-budget', '社区聚餐时，你更愿意怎样安排花费和菜式？', [
    {
      label: '愿意多付一些，吃什么不用讲究',
      description: '偶尔凑份子可以接受，但不想为菜式、摆盘或特色额外花心思。',
      signals: [signal('affordability', 0.25, 0.6), signal('food', 0.25, 0.65)],
    },
    {
      label: '按人头平摊普通家常菜',
      description: '大家各出一点，吃几道稳定、不难安排的菜就够。',
      signals: [signal('affordability', 0.55, 0.7), signal('food', 0.55, 0.7)],
    },
    {
      label: '愿意找价格低、菜式又丰富的方案',
      description: '既不想让聚餐变成负担，也希望每次能吃到不同做法。',
      signals: [signal('affordability', 0.85, 0.8), signal('food', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'community-green-night', 'society-community-green-night', '社区的绿地和夜间活动，你会投入多少时间？', [
    {
      label: '我不需要社区绿地，夜里也不参加活动',
      description: '白天忙完就回家，不想为散步或夜间聚会专门下楼。',
      signals: [signal('green', 0.25, 0.65), signal('nightlife', 0.25, 0.65)],
    },
    {
      label: '偶尔在绿地坐坐，夜间活动一年几次就够',
      description: '天气合适时出去一会儿，偶尔参加一次夜间市集或放映。',
      signals: [signal('green', 0.55, 0.7), signal('nightlife', 0.55, 0.7)],
    },
    {
      label: '愿意常去绿地和夜间活动',
      description: '把散步、夜间聚会和小型活动当作固定的社区生活。',
      signals: [signal('green', 0.85, 0.8), signal('nightlife', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'community-quiet-walk', 'society-community-quiet-walk', '社区里的安静角落和步行办事，你愿意保留多少？', [
    {
      label: '我不需要安静角落，也宁可少在附近走路',
      description: '宁愿坐车直达，不想为了散步或安静坐一会儿专门绕路。',
      signals: [signal('quietness', 0.25, 0.65), signal('walkability', 0.25, 0.65)],
    },
    {
      label: '偶尔在安静处坐坐，步行十分钟办点事',
      description: '需要时走一小段路，有树荫或空座位就停下来歇一会儿。',
      signals: [signal('quietness', 0.55, 0.7), signal('walkability', 0.55, 0.7)],
    },
    {
      label: '愿意为安静环境多走几步，也常步行办事',
      description: '会特意选择安静路线，把买菜、取快递和散步放在一次步行里。',
      signals: [signal('quietness', 0.85, 0.8), signal('walkability', 0.85, 0.8)],
    },
  ]),
  createQuestion('society', 'community-transit-link', 'society-community-transit-link', '从社区去日常办事地点，你更接受哪种公交安排？', [
    {
      label: '我不需要公交，每次都开车直达',
      description: '不愿等车或换乘，宁可自己开车找停车位。',
      signals: [signal('transit', 0.25, 0.65)],
    },
    {
      label: '偶尔坐两站公交',
      description: '天气不好或路程稍远时坐车，平时仍可以走路或骑车。',
      signals: [signal('transit', 0.55, 0.7)],
    },
    {
      label: '希望公交频繁，也愿意每天换乘',
      description: '把公共交通当作主要出行方式，接受换乘和固定班次。',
      signals: [signal('transit', 0.85, 0.8)],
    },
  ]),];