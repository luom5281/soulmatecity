import type { Answer, FeatureKey, Question, QuestionCategory, Signal } from '../types';

type Choice = Omit<Answer, 'id'>;

const signal = (feature: FeatureKey, target: number, weight: number): Signal => ({
  feature,
  target,
  weight,
});

function createQuestion(
  category: QuestionCategory,
  id: string,
  prompt: string,
  choices: [Choice, Choice, Choice],
): Question {
  return {
    id,
    type: 'choice',
    category,
    prompt,
    options: [
      { id: `${id}-a`, ...choices[0] },
      { id: `${id}-b`, ...choices[1] },
      { id: `${id}-c`, ...choices[2] },
      {
        id: `${id}-d`,
        label: '我不太确定',
        description: '这一题我暂时没有明显偏好',
        signals: [],
      },
    ],
  };
}

export const questions: Question[] = [
  createQuestion('climate', 'climate-winter-light', '冬天最冷的那几周，你希望窗外是什么光景？', [
    {
      label: '天暗得早，屋里有暖光',
      description: '下午四点天色就沉下来，你更愿意回家读书、做饭，把夜晚过得安静。',
      signals: [signal('seasonality', 0.85, 0.8), signal('warmth', 0.35, 0.55), signal('quietness', 0.75, 0.5)],
    },
    {
      label: '阳光照进屋，白天照常出门',
      description: '即使冷，也常有明亮天光，你愿意去公园散步，不必把日子缩回室内。',
      signals: [signal('sunshine', 0.9, 0.85), signal('warmth', 0.65, 0.65), signal('natureAccess', 0.7, 0.45)],
    },
    {
      label: '冷暖分明，四季各有边界',
      description: '你喜欢按季节换衣服、换菜单，也愿意接受严冬和酷暑带来的生活变化。',
      signals: [signal('seasonality', 0.95, 0.9), signal('food', 0.65, 0.4), signal('humidity', 0.45, 0.3)],
    },
  ]),
  createQuestion('climate', 'climate-rainy-walk', '下雨的傍晚，你更愿意怎样穿过街区？', [
    {
      label: '撑伞绕远，听雨落在屋檐',
      description: '雨不算阻碍，你愿意走过窄街和旧墙，顺便看看被雨洗亮的店铺。',
      signals: [signal('humidity', 0.8, 0.75), signal('walkability', 0.75, 0.55), signal('quietness', 0.65, 0.45)],
    },
    {
      label: '钻进地下，几站就到家',
      description: '你更在意雨天也稳定、准时的通行，愿意住在公共交通可靠的地方。',
      signals: [signal('transit', 0.9, 0.85), signal('humidity', 0.55, 0.35), signal('safety', 0.7, 0.4)],
    },
    {
      label: '等雨停，再沿水边走走',
      description: '雨后空气清透，你想到河岸或湖边散步，看水面重新安静下来。',
      signals: [signal('water', 0.85, 0.7), signal('humidity', 0.7, 0.5), signal('natureAccess', 0.65, 0.5)],
    },
  ]),
  createQuestion('climate', 'climate-summer-evenings', '盛夏入夜以后，你最想要哪一种晚间生活？', [
    {
      label: '河边摆桌，吃到很晚',
      description: '热气退下去，街边桌椅和锅气一起出现，你愿意在户外慢慢吃到深夜。',
      signals: [signal('food', 0.85, 0.8), signal('nightlife', 0.8, 0.7), signal('humidity', 0.65, 0.35)],
    },
    {
      label: '回家开窗，让晚风进屋',
      description: '你不追求热闹，更想要一段安静、凉爽的夜晚，让白天的燥热慢慢散去。',
      signals: [signal('quietness', 0.8, 0.75), signal('green', 0.7, 0.5), signal('warmth', 0.7, 0.55)],
    },
    {
      label: '天还亮着，去逛露天市集',
      description: '你享受长日和人群，喜欢在户外摊位间闲逛，和陌生人随口聊几句。',
      signals: [signal('sunshine', 0.85, 0.7), signal('openness', 0.8, 0.7), signal('food', 0.75, 0.5)],
    },
  ]),
  createQuestion('climate', 'climate-season-wardrobe', '如果衣橱只能适应一种气候节奏，你会选哪一种？', [
    {
      label: '厚衣与短袖都派得上用场',
      description: '你愿意为不同季节准备不同衣物，也喜欢生活跟着节气有明显变化。',
      signals: [signal('seasonality', 0.9, 0.9), signal('walkability', 0.55, 0.3), signal('food', 0.6, 0.35)],
    },
    {
      label: '大多数时候一件薄外套就够',
      description: '天气变化温和，你不想花太多精力应付寒潮和酷热。',
      signals: [signal('warmth', 0.85, 0.8), signal('seasonality', 0.25, 0.75), signal('natureAccess', 0.6, 0.45)],
    },
    {
      label: '干季清透，雨季有雨的样子',
      description: '你喜欢干湿交替的节奏，愿意看草木和街景随雨量改变。',
      signals: [signal('humidity', 0.85, 0.8), signal('seasonality', 0.5, 0.45), signal('green', 0.75, 0.55)],
    },
  ]),
  createQuestion('climate', 'climate-morning-air', '清晨推开窗，你希望先感到什么？', [
    {
      label: '潮润的空气，带着草木味',
      description: '晨雾还没散，树叶和泥土是湿的，你愿意慢慢走到附近的绿地。',
      signals: [signal('humidity', 0.8, 0.75), signal('green', 0.8, 0.7), signal('natureAccess', 0.75, 0.6)],
    },
    {
      label: '干爽的风，天空很清',
      description: '醒来就能看见清楚的蓝，你愿意把早餐和散步都安排到户外。',
      signals: [signal('humidity', 0.2, 0.7), signal('sunshine', 0.9, 0.8), signal('quietness', 0.55, 0.35)],
    },
    {
      label: '略带咸味的海风',
      description: '空气里有潮气和远方的感觉，你希望海洋成为日常背景的一部分。',
      signals: [signal('coastal', 0.9, 0.85), signal('humidity', 0.7, 0.5), signal('openness', 0.6, 0.4)],
    },
  ]),
  createQuestion('climate', 'climate-dry-laundry', '洗完床单以后，你最理想的是哪一种晾晒体验？', [
    {
      label: '半天就干，收进来有太阳味',
      description: '空气干燥、日光充足，家务不必因为天气拖上两三天。',
      signals: [signal('sunshine', 0.9, 0.8), signal('humidity', 0.2, 0.75), signal('safety', 0.55, 0.25)],
    },
    {
      label: '空气湿润，阳台总有绿意',
      description: '你愿意接受衣服慢一点干，换来更柔软的空气和旺盛的植物。',
      signals: [signal('humidity', 0.8, 0.8), signal('green', 0.8, 0.65), signal('slowPace', 0.55, 0.35)],
    },
    {
      label: '有风穿过阳台，晾晒很省心',
      description: '你希望住处常能开窗，让风把潮气和家务的小烦恼一起带走。',
      signals: [signal('coastal', 0.7, 0.55), signal('sunshine', 0.7, 0.5), signal('affordability', 0.55, 0.3)],
    },
  ]),
  createQuestion('climate', 'climate-heat-shelter', '热浪到来的下午，你会把时间放在哪里？', [
    {
      label: '树荫和老街的窄影里',
      description: '你愿意在遮阴的街巷慢慢走，热天也能保留一点步行的乐趣。',
      signals: [signal('green', 0.85, 0.75), signal('walkability', 0.8, 0.65), signal('heritage', 0.65, 0.5)],
    },
    {
      label: '有冷气的商场和车站',
      description: '你更看重稳定的室内空间和公共交通，让高温天也能轻松办事。',
      signals: [signal('transit', 0.85, 0.75), signal('urbanIntensity', 0.7, 0.55), signal('familyFriendly', 0.6, 0.45)],
    },
    {
      label: '水边、晚风，还有露天座位',
      description: '你愿意避开正午，把活动挪到傍晚，在水边把热天过得松弛一些。',
      signals: [signal('water', 0.8, 0.7), signal('nightlife', 0.65, 0.5), signal('slowPace', 0.65, 0.55)],
    },
  ]),
  createQuestion('climate', 'climate-cold-mornings', '寒冷的早晨，你更希望城市怎样接住你？', [
    {
      label: '冷得清醒，走路也利落',
      description: '你享受清冽空气和看得见的季节感，愿意多穿一点再出门。',
      signals: [signal('seasonality', 0.85, 0.75), signal('warmth', 0.25, 0.8), signal('walkability', 0.65, 0.45)],
    },
    {
      label: '冬天温和，户外依旧可待',
      description: '你希望寒冷不用成为生活主题，清晨仍能坐在户外看人来人往。',
      signals: [signal('warmth', 0.85, 0.85), signal('seasonality', 0.3, 0.6), signal('openness', 0.6, 0.4)],
    },
    {
      label: '室内暖，公共空间也暖',
      description: '你更在意室内外转换是否舒适，喜欢冬天也能方便地逛、坐、办事。',
      signals: [signal('transit', 0.8, 0.65), signal('safety', 0.7, 0.5), signal('familyFriendly', 0.7, 0.55)],
    },
  ]),
  createQuestion('climate', 'climate-sky-color', '如果抬头就能看见一种最常出现的天空，你想要哪一种？', [
    {
      label: '大块蓝天，云很少',
      description: '你偏爱明亮、干爽的日子，心情也容易跟着天空一起打开。',
      signals: [signal('sunshine', 0.9, 0.85), signal('humidity', 0.25, 0.7), signal('quietness', 0.5, 0.3)],
    },
    {
      label: '云层流动，雨来得有层次',
      description: '你喜欢天气有变化，雨后街角和植物都显得更有精神。',
      signals: [signal('humidity', 0.8, 0.75), signal('green', 0.75, 0.6), signal('creativity', 0.55, 0.35)],
    },
    {
      label: '黄昏很长，远处总是发亮',
      description: '傍晚的光线留得久，你愿意在水边或街上多走一会儿。',
      signals: [signal('coastal', 0.8, 0.6), signal('sunshine', 0.7, 0.55), signal('slowPace', 0.7, 0.55)],
    },
  ]),
  createQuestion('climate', 'climate-window-weather', '天气会怎样参与你的日常生活？', [
    {
      label: '孩子会趴在窗边数季节',
      description: '你希望家人能清楚感到春夏秋冬，窗外的树和街景都跟着变化。',
      signals: [signal('seasonality', 0.8, 0.75), signal('familyFriendly', 0.8, 0.75), signal('green', 0.6, 0.45)],
    },
    {
      label: '雨天适合把注意力收回室内',
      description: '你喜欢听雨、读书、做点手上的事，让坏天气成为专注的借口。',
      signals: [signal('humidity', 0.8, 0.7), signal('creativity', 0.7, 0.55), signal('quietness', 0.6, 0.5)],
    },
    {
      label: '希望窗外总有明亮天光',
      description: '你会因为阳光而更愿意出门，也希望日常始终有开阔、轻快的感觉。',
      signals: [signal('sunshine', 0.85, 0.8), signal('openness', 0.5, 0.4), signal('walkability', 0.45, 0.3)],
    },
  ]),
  createQuestion('climate', 'climate-sea-breeze', '海洋离你的日常应该有多远？', [
    {
      label: '最好走路就能闻到海风',
      description: '你想把海岸线当作日常散步路线，让潮汐和天气自然进入生活。',
      signals: [signal('coastal', 0.9, 0.9), signal('humidity', 0.7, 0.55), signal('openness', 0.6, 0.45)],
    },
    {
      label: '离海远些也没关系',
      description: '你更喜欢与海保持距离的生活，不把海洋当作择居时的重要条件。',
      signals: [signal('coastal', 0.15, 0.8), signal('humidity', 0.45, 0.35), signal('slowPace', 0.6, 0.45)],
    },
    {
      label: '有河湖就足够亲近水',
      description: '水不必是海，只要日常能沿河或绕湖行走，你就会觉得城市有呼吸。',
      signals: [signal('water', 0.9, 0.85), signal('walkability', 0.7, 0.55), signal('green', 0.65, 0.5)],
    },
  ]),
  createQuestion('climate', 'climate-sunset-time', '一天将暗未暗的时候，你想把脚步放在哪里？', [
    {
      label: '下班时天还亮，可以再走走',
      description: '长日照让你有更多户外时间，傍晚仍能办事、散步或约朋友。',
      signals: [signal('sunshine', 0.85, 0.75), signal('slowPace', 0.7, 0.55), signal('nightlife', 0.5, 0.35)],
    },
    {
      label: '日落早些，回家刚刚好',
      description: '你喜欢夜晚来得明确，愿意早点回到安静的住处，让一天自然收束。',
      signals: [signal('seasonality', 0.6, 0.5), signal('quietness', 0.8, 0.75), signal('familyFriendly', 0.6, 0.5)],
    },
    {
      label: '黄昏很长，街边可以坐很久',
      description: '你享受温和的暮色和户外座位，愿意让晚饭与聊天慢慢开始。',
      signals: [signal('warmth', 0.75, 0.65), signal('slowPace', 0.8, 0.75), signal('openness', 0.7, 0.55)],
    },
  ]),
  createQuestion('geography', 'geography-home-coast', '如果住处附近只能长期拥有一种自然景观，你会选什么？', [
    {
      label: '海就在不远处',
      description: '你希望周末和下班后都能走向海岸，让潮汐、风和开阔感成为日常。',
      signals: [signal('coastal', 0.9, 0.9), signal('natureAccess', 0.8, 0.7), signal('slowPace', 0.65, 0.5)],
    },
    {
      label: '抬头能看见山脊',
      description: '山不必很高，只要在城市边缘留下轮廓，你就会觉得生活有依靠。',
      signals: [signal('mountain', 0.9, 0.9), signal('natureAccess', 0.85, 0.75), signal('quietness', 0.6, 0.45)],
    },
    {
      label: '河岸或湖面穿过城市',
      description: '你喜欢沿水行走、看倒影和桥，也希望水系能把街区连成一条长路。',
      signals: [signal('water', 0.9, 0.85), signal('walkability', 0.75, 0.6), signal('green', 0.65, 0.5)],
    },
  ]),
  createQuestion('geography', 'geography-morning-hill', '早晨出门时，你更能接受哪一种地形？', [
    {
      label: '有坡有台阶，顺便当作锻炼',
      description: '你愿意每天多走一点起伏路，换来转角处的树影和更立体的城市视野。',
      signals: [signal('mountain', 0.8, 0.8), signal('walkability', 0.6, 0.5), signal('natureAccess', 0.7, 0.55)],
    },
    {
      label: '路面平坦，方向清楚',
      description: '你更喜欢宽阔、连续的街道，步行和公共交通都能高效运转。',
      signals: [signal('walkability', 0.9, 0.85), signal('transit', 0.75, 0.6), signal('urbanIntensity', 0.6, 0.45)],
    },
    {
      label: '沿水边走，路越平越长越好',
      description: '你希望有一条能一直走下去的河岸或湖岸，路面平缓、视线开阔。',
      signals: [signal('water', 0.85, 0.8), signal('walkability', 0.8, 0.7), signal('green', 0.6, 0.4)],
    },
  ]),
  createQuestion('geography', 'geography-river-bank', '河岸对你来说最像什么？', [
    {
      label: '旧街、桥洞和一段城墙',
      description: '你喜欢水边叠着年代感，散步时能读到城市留下的层叠痕迹。',
      signals: [signal('water', 0.8, 0.7), signal('heritage', 0.85, 0.8), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '一条宽绿道，适合全家出门',
      description: '你希望水岸有草地、步道和休息处，老人和小孩都能轻松待上半天。',
      signals: [signal('water', 0.8, 0.65), signal('green', 0.8, 0.75), signal('familyFriendly', 0.75, 0.65)],
    },
    {
      label: '夜里亮灯，沿路都是人',
      description: '你喜欢水边和城市灯光一起出现，晚饭后仍能散步、聊天、看夜景。',
      signals: [signal('water', 0.7, 0.55), signal('urbanIntensity', 0.8, 0.7), signal('nightlife', 0.75, 0.65)],
    },
  ]),
  createQuestion('geography', 'geography-weekend-out', '周末想离开住处半天，你会往哪里去？', [
    {
      label: '进山走一段完整步道',
      description: '你愿意为山林多花些路上时间，换一场出汗、看远景的短途出行。',
      signals: [signal('mountain', 0.9, 0.85), signal('natureAccess', 0.9, 0.85), signal('transit', 0.4, 0.35)],
    },
    {
      label: '坐车去湖边坐一下午',
      description: '你希望公共交通能把水边带到周末，不必自驾也能亲近自然。',
      signals: [signal('water', 0.85, 0.75), signal('natureAccess', 0.8, 0.7), signal('transit', 0.75, 0.65)],
    },
    {
      label: '留在城里的大公园',
      description: '你喜欢城市中的大片绿地，走几步就能从街景切换到树荫和草地。',
      signals: [signal('green', 0.8, 0.75), signal('walkability', 0.7, 0.6), signal('transit', 0.6, 0.45)],
    },
  ]),
  createQuestion('geography', 'geography-city-grid', '你更容易在哪种城市肌理里辨认方向？', [
    {
      label: '路口密集，街区像棋盘',
      description: '你享受连续的街角和清楚的方向感，也喜欢随时能找到商店和车站。',
      signals: [signal('urbanIntensity', 0.9, 0.8), signal('transit', 0.9, 0.8), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '低矮房屋之间，小路绕来绕去',
      description: '你愿意用熟路而不是直线来认识一座城，喜欢转角后忽然安静下来的感觉。',
      signals: [signal('slowPace', 0.8, 0.75), signal('walkability', 0.7, 0.55), signal('quietness', 0.65, 0.55)],
    },
    {
      label: '主干道清楚，绿地镶嵌其间',
      description: '你希望出行有力、有序，同时随时能拐进一片树荫或公园。',
      signals: [signal('transit', 0.75, 0.6), signal('urbanIntensity', 0.7, 0.55), signal('green', 0.65, 0.55)],
    },
  ]),
  createQuestion('geography', 'geography-view-window', '从家里的窗口望出去，你希望看到哪一层风景？', [
    {
      label: '山影在远处，云从山边经过',
      description: '即使不常进山，你也希望自然始终在地平线上提醒你放慢一点。',
      signals: [signal('mountain', 0.9, 0.8), signal('quietness', 0.7, 0.6), signal('natureAccess', 0.65, 0.5)],
    },
    {
      label: '水面反光，天气写在河上',
      description: '你喜欢看水色和天色一起变化，觉得窗口因此有了呼吸。',
      signals: [signal('water', 0.85, 0.8), signal('slowPace', 0.7, 0.5), signal('humidity', 0.55, 0.3)],
    },
    {
      label: '楼宇和灯火，城市一直在运转',
      description: '你从高处看见城市能量会觉得安心，也喜欢夜里仍有灯光和行人。',
      signals: [signal('urbanIntensity', 0.9, 0.85), signal('nightlife', 0.7, 0.6), signal('opportunity', 0.6, 0.45)],
    },
  ]),
  createQuestion('geography', 'geography-neighborhood-green', '你希望住处附近的绿意以什么方式出现？', [
    {
      label: '一个能坐下来的口袋公园',
      description: '地方不必大，只要有长椅、树荫和玩耍的孩子，就能成为日常停留点。',
      signals: [signal('green', 0.85, 0.8), signal('familyFriendly', 0.75, 0.65), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '整条街都有树，走起来很凉',
      description: '你偏爱绿意融进通勤和买菜的路，而不是集中在一个需要专程前往的公园。',
      signals: [signal('green', 0.8, 0.75), signal('quietness', 0.8, 0.65), signal('walkability', 0.75, 0.6)],
    },
    {
      label: '城边就是山坡和林地',
      description: '你希望真正的自然离住处不远，随时能离开楼房，走进更粗粝的地形。',
      signals: [signal('natureAccess', 0.9, 0.85), signal('mountain', 0.6, 0.55), signal('quietness', 0.65, 0.5)],
    },
  ]),
  createQuestion('geography', 'geography-water-after-rain', '一场大雨过后，你希望城市怎样恢复日常？', [
    {
      label: '河水涨起来，堤岸有人看水',
      description: '你愿意把水的力量当作城市生活的一部分，也接受天气偶尔打乱一点计划。',
      signals: [signal('water', 0.85, 0.75), signal('humidity', 0.7, 0.55), signal('openness', 0.55, 0.35)],
    },
    {
      label: '排水迅速，路面很快恢复',
      description: '你更看重基础设施可靠，雨停后能照常步行、乘车和办事。',
      signals: [signal('safety', 0.9, 0.8), signal('transit', 0.65, 0.55), signal('walkability', 0.7, 0.5)],
    },
    {
      label: '雨水被绿地接住，街区更清爽',
      description: '你喜欢雨水花园、树池和透水路面，让雨后城市反而显得更有生机。',
      signals: [signal('green', 0.85, 0.8), signal('water', 0.65, 0.5), signal('familyFriendly', 0.6, 0.45)],
    },
  ]),
  createQuestion('geography', 'geography-horizon', '长时间走路时，你最想看到哪一种地平线？', [
    {
      label: '海平面一直延伸到远处',
      description: '开阔的海面让你放松，也让你觉得城市之外还有很大的世界。',
      signals: [signal('coastal', 0.9, 0.85), signal('openness', 0.7, 0.6), signal('slowPace', 0.65, 0.5)],
    },
    {
      label: '山脊一层压着一层',
      description: '你喜欢有纵深的风景，觉得山把城市围住，也把日常的噪音挡在外面。',
      signals: [signal('mountain', 0.9, 0.85), signal('natureAccess', 0.8, 0.65), signal('quietness', 0.7, 0.55)],
    },
    {
      label: '高楼一直排到视线尽头',
      description: '你不怕密集，反而从楼群、灯光和人流里感到机会与活力。',
      signals: [signal('urbanIntensity', 0.9, 0.85), signal('opportunity', 0.7, 0.6), signal('nightlife', 0.6, 0.5)],
    },
  ]),
  createQuestion('geography', 'geography-old-lanes', '你更愿意把日常脚步放进哪一种街区？', [
    {
      label: '窄巷、旧铺面、转弯处的树',
      description: '你喜欢尺度小、层次多的街道，愿意为一段旧墙和树影绕一点路。',
      signals: [signal('heritage', 0.9, 0.8), signal('walkability', 0.8, 0.7), signal('quietness', 0.65, 0.5)],
    },
    {
      label: '宽人行道和新建筑排成一线',
      description: '你偏爱清楚、整洁的步行空间，也喜欢现代城市带来的效率感。',
      signals: [signal('walkability', 0.8, 0.7), signal('transit', 0.75, 0.65), signal('urbanIntensity', 0.65, 0.55)],
    },
    {
      label: '旧建筑里开着新店',
      description: '你喜欢老房子被重新使用，既保留细节，也有年轻人和新想法进进出出。',
      signals: [signal('heritage', 0.7, 0.6), signal('creativity', 0.75, 0.7), signal('walkability', 0.7, 0.55)],
    },
  ]),
  createQuestion('geography', 'geography-sunday-park', '周日下午，你最想走进哪一种公共绿地？', [
    {
      label: '有大草坪，孩子和狗都在跑',
      description: '你希望公园容得下家庭、运动和野餐，让不同年龄的人都能待得住。',
      signals: [signal('familyFriendly', 0.85, 0.8), signal('green', 0.8, 0.7), signal('natureAccess', 0.7, 0.55)],
    },
    {
      label: '植物园一样安静，路径细密',
      description: '你愿意在树和花草之间慢慢走，不喜欢太强的活动和音响。',
      signals: [signal('green', 0.9, 0.85), signal('quietness', 0.75, 0.7), signal('walkability', 0.65, 0.5)],
    },
    {
      label: '沿水铺开的长长步道',
      description: '你喜欢一边走一边看水面和桥，偶尔停下来吹风，不急着走到终点。',
      signals: [signal('water', 0.85, 0.75), signal('familyFriendly', 0.7, 0.55), signal('walkability', 0.75, 0.65)],
    },
  ]),
  createQuestion('geography', 'geography-arrival-view', '第一次抵达一座城市时，哪种第一眼最能让你安心？', [
    {
      label: '远处有山，街道慢慢升高',
      description: '你喜欢从地形里立刻读出城市的边界，也期待住进去后还有许多坡路可走。',
      signals: [signal('mountain', 0.8, 0.7), signal('natureAccess', 0.7, 0.55), signal('quietness', 0.6, 0.4)],
    },
    {
      label: '车站出来不远就是水边',
      description: '你希望城市把水放在容易抵达的位置，让人一到就能慢下来。',
      signals: [signal('water', 0.9, 0.8), signal('openness', 0.7, 0.55), signal('slowPace', 0.6, 0.5)],
    },
    {
      label: '站台、地铁口和高楼连成一片',
      description: '你从清晰的交通网络和高密度街区里感到方便，也相信这里机会更多。',
      signals: [signal('urbanIntensity', 0.9, 0.8), signal('transit', 0.9, 0.85), signal('opportunity', 0.65, 0.6)],
    },
  ]),
  createQuestion('pace', 'pace-start-morning', '工作日的第一个小时，你希望怎样开始？', [
    {
      label: '慢慢吃早餐，再出门',
      description: '你愿意早起一点，把咖啡、面包和窗边发呆留给一天的开头。',
      signals: [signal('slowPace', 0.85, 0.85), signal('food', 0.7, 0.55), signal('quietness', 0.6, 0.5)],
    },
    {
      label: '出门就接上快速通勤',
      description: '你喜欢路线清楚、衔接紧密，尽早进入工作状态，把效率留给白天。',
      signals: [signal('transit', 0.9, 0.85), signal('urbanIntensity', 0.8, 0.7), signal('opportunity', 0.6, 0.5)],
    },
    {
      label: '先去菜市场或街边摊转转',
      description: '你想在上班前经过有烟火气的街区，顺手买点水果或热食。',
      signals: [signal('walkability', 0.8, 0.7), signal('food', 0.8, 0.75), signal('slowPace', 0.7, 0.6)],
    },
  ]),
  createQuestion('pace', 'pace-commute-rhythm', '每天往返工作地点时，你最看重什么？', [
    {
      label: '可以步行或骑车完成',
      description: '你愿意住得近一些，让通勤变成穿过街区和绿荫的一段路。',
      signals: [signal('walkability', 0.9, 0.85), signal('transit', 0.4, 0.35), signal('green', 0.6, 0.45)],
    },
    {
      label: '公共交通密，换乘不费心',
      description: '你希望不依赖汽车，靠地铁、公交或城轨就能稳定抵达大多数地方。',
      signals: [signal('transit', 0.9, 0.9), signal('urbanIntensity', 0.7, 0.55), signal('opportunity', 0.6, 0.5)],
    },
    {
      label: '住得离工作近，走路十分钟',
      description: '你愿意牺牲一点居住面积，换取短通勤和更多属于自己的时间。',
      signals: [signal('walkability', 0.85, 0.75), signal('slowPace', 0.65, 0.6), signal('affordability', 0.5, 0.35)],
    },
  ]),
  createQuestion('pace', 'pace-lunch-break', '中午的一小时，你会怎样安排？', [
    {
      label: '找家小店，认真吃完再走',
      description: '你把午餐当作真正的休息，愿意坐下来，让吃饭和聊天都不赶时间。',
      signals: [signal('food', 0.85, 0.8), signal('slowPace', 0.8, 0.75), signal('openness', 0.5, 0.35)],
    },
    {
      label: '快速解决，继续处理手头的事',
      description: '你更重视连续的工作节奏，午餐只要方便可靠，不必占太多时间。',
      signals: [signal('opportunity', 0.8, 0.7), signal('urbanIntensity', 0.7, 0.55), signal('transit', 0.6, 0.45)],
    },
    {
      label: '去市场买点吃的，站着也行',
      description: '你喜欢在附近边走边选，用一顿简单便宜的热食给下午充电。',
      signals: [signal('walkability', 0.75, 0.65), signal('food', 0.8, 0.7), signal('affordability', 0.7, 0.6)],
    },
  ]),
  createQuestion('pace', 'pace-friday-night', '周五下班以后，你希望城市怎样进入夜晚？', [
    {
      label: '中心区亮起来，人群越来越多',
      description: '你喜欢餐馆、酒吧和演出连成一片，愿意把一周的疲惫交给热闹。',
      signals: [signal('nightlife', 0.9, 0.85), signal('urbanIntensity', 0.85, 0.8), signal('openness', 0.7, 0.6)],
    },
    {
      label: '找家小馆，和朋友坐久一点',
      description: '你不需要太响的场面，只要有好吃的、能聊天，就算过了一个完整的晚上。',
      signals: [signal('food', 0.75, 0.65), signal('nightlife', 0.65, 0.55), signal('openness', 0.6, 0.5)],
    },
    {
      label: '早点回家，把周末安静地打开',
      description: '你喜欢周五晚上留白，回家做饭、看片、睡觉，不急着参加社交。',
      signals: [signal('quietness', 0.85, 0.8), signal('slowPace', 0.75, 0.7), signal('safety', 0.6, 0.45)],
    },
  ]),
  createQuestion('pace', 'pace-weekend-calendar', '一个没有工作安排的周末，你更想怎样度过？', [
    {
      label: '不排计划，走到哪里算哪里',
      description: '你希望周末保留空白，可以睡到自然醒，也可以临时出门散步。',
      signals: [signal('slowPace', 0.9, 0.85), signal('quietness', 0.75, 0.65), signal('natureAccess', 0.6, 0.45)],
    },
    {
      label: '陪家人去公园和室内场馆',
      description: '你愿意把周末交给孩子的活动、家人的饭局和方便舒适的公共空间。',
      signals: [signal('familyFriendly', 0.85, 0.85), signal('green', 0.7, 0.55), signal('safety', 0.7, 0.55)],
    },
    {
      label: '逛市集、看展，顺便见朋友',
      description: '你喜欢城市在周末提供许多可去之处，让文化和社交自然地连在一起。',
      signals: [signal('creativity', 0.75, 0.65), signal('food', 0.7, 0.55), signal('openness', 0.7, 0.6)],
    },
  ]),
  createQuestion('pace', 'pace-errand-loop', '买菜、取快递、买药这些小事，你希望怎样完成？', [
    {
      label: '楼下走一圈，全部办完',
      description: '你喜欢生活服务分散在步行范围里，不必为每件小事专门坐车。',
      signals: [signal('walkability', 0.9, 0.85), signal('transit', 0.6, 0.45), signal('affordability', 0.6, 0.45)],
    },
    {
      label: '坐一趟车，集中处理完',
      description: '你更能接受功能集中的商业区，只要交通方便、一次办齐就好。',
      signals: [signal('transit', 0.9, 0.8), signal('urbanIntensity', 0.7, 0.6), signal('opportunity', 0.5, 0.35)],
    },
    {
      label: '去熟悉的市场，顺便和摊主聊聊',
      description: '你愿意多走几分钟，换来熟悉的店、有人情味的交易和更慢的节奏。',
      signals: [signal('slowPace', 0.8, 0.75), signal('walkability', 0.75, 0.65), signal('food', 0.65, 0.5)],
    },
  ]),
  createQuestion('pace', 'pace-city-noise', '城市声音很杂的时候，你最希望身边有什么？', [
    {
      label: '一条安静的侧街',
      description: '你希望在热闹不远处找到低噪音的角落，能听见脚步和树叶。',
      signals: [signal('quietness', 0.9, 0.9), signal('slowPace', 0.8, 0.7), signal('green', 0.6, 0.45)],
    },
    {
      label: '持续的人声和车流声',
      description: '你不怕城市的背景噪音，反而觉得它提醒你这里一直在运转。',
      signals: [signal('urbanIntensity', 0.8, 0.75), signal('opportunity', 0.7, 0.55), signal('nightlife', 0.7, 0.55)],
    },
    {
      label: '一片能隔开噪音的公园',
      description: '你希望绿地和树木成为缓冲区，走进几分钟就能把街道声音留在身后。',
      signals: [signal('green', 0.85, 0.8), signal('quietness', 0.7, 0.65), signal('familyFriendly', 0.6, 0.45)],
    },
  ]),
  createQuestion('pace', 'pace-work-deadline', '面对一段忙碌的工作期，你希望生活节奏如何配合？', [
    {
      label: '城市够晚，熬夜也有去处',
      description: '你希望交通、餐饮和工作空间都延长到夜里，忙起来不必被城市时钟限制。',
      signals: [signal('opportunity', 0.9, 0.85), signal('transit', 0.8, 0.7), signal('nightlife', 0.7, 0.6)],
    },
    {
      label: '下班时间稳定，生活有边界',
      description: '你更看重可预期的作息，希望忙完就能回家，不在工作之外继续消耗。',
      signals: [signal('slowPace', 0.75, 0.7), signal('safety', 0.7, 0.55), signal('familyFriendly', 0.7, 0.6)],
    },
    {
      label: '可以远程或灵活安排地点',
      description: '你希望工作不必完全绑在办公室，能在安静住处或附近共享空间完成。',
      signals: [signal('quietness', 0.75, 0.65), signal('affordability', 0.7, 0.55), signal('transit', 0.5, 0.35)],
    },
  ]),
  createQuestion('pace', 'pace-sunday-market', '周日上午，哪种采购方式最让你舒服？', [
    {
      label: '去老街市场，边买边吃',
      description: '你喜欢摊位的叫卖、现做的小吃和旧街的尺度，采购本身就是出门的理由。',
      signals: [signal('heritage', 0.8, 0.65), signal('food', 0.8, 0.75), signal('slowPace', 0.7, 0.6)],
    },
    {
      label: '去大型超市，一次买齐',
      description: '你更看重品类齐全和价格稳定，希望家务采买清楚、省时。',
      signals: [signal('affordability', 0.8, 0.65), signal('food', 0.65, 0.45), signal('walkability', 0.7, 0.5)],
    },
    {
      label: '找家咖啡馆，顺手逛小店',
      description: '你愿意把上午交给咖啡、书店和设计小店，让采购只是顺便完成的事。',
      signals: [signal('creativity', 0.75, 0.6), signal('food', 0.7, 0.5), signal('slowPace', 0.8, 0.7)],
    },
  ]),
  createQuestion('pace', 'pace-evening-home', '晚上从车站走回家的十几分钟，你希望看见什么？', [
    {
      label: '安静住宅区，窗户陆续亮灯',
      description: '你喜欢明确的回家感，路上人不多，但灯光和秩序让人心里踏实。',
      signals: [signal('quietness', 0.85, 0.8), signal('safety', 0.9, 0.8), signal('familyFriendly', 0.7, 0.55)],
    },
    {
      label: '店铺还开着，街上有人吃饭',
      description: '你希望夜晚有生活气，回家前还能买点吃的，或和熟人打个招呼。',
      signals: [signal('nightlife', 0.8, 0.75), signal('openness', 0.75, 0.6), signal('safety', 0.6, 0.4)],
    },
    {
      label: '出站就上车，回家很快',
      description: '你更在意夜间的交通衔接，希望少走夜路、少等一会儿。',
      signals: [signal('transit', 0.85, 0.8), signal('urbanIntensity', 0.7, 0.55), signal('opportunity', 0.55, 0.4)],
    },
  ]),
  createQuestion('pace', 'pace-cross-town', '需要横穿城市办一件事时，你希望哪种方式更可行？', [
    {
      label: '地铁频密，换乘清楚',
      description: '你不怕距离远，只要公共交通足够可靠，跨区办事也能控制时间。',
      signals: [signal('transit', 0.9, 0.9), signal('urbanIntensity', 0.75, 0.6), signal('opportunity', 0.6, 0.5)],
    },
    {
      label: '骑车穿过去，顺路看看街景',
      description: '你希望城市有适合骑行的道路和尺度，让长距离移动也有自己的节奏。',
      signals: [signal('walkability', 0.9, 0.75), signal('green', 0.65, 0.5), signal('slowPace', 0.7, 0.55)],
    },
    {
      label: '能少出门就少出门，事情就近解决',
      description: '你偏爱紧凑的生活半径，希望大多数事务在住处附近就能完成。',
      signals: [signal('slowPace', 0.8, 0.7), signal('affordability', 0.6, 0.5), signal('quietness', 0.65, 0.55)],
    },
  ]),
  createQuestion('pace', 'pace-season-change', '季节变化会不会改变你的日程？', [
    {
      label: '会，吃什么、去哪里都跟着换',
      description: '你把节气当作生活提示，期待不同月份有不同的食物、街道和活动。',
      signals: [signal('seasonality', 0.85, 0.8), signal('food', 0.7, 0.55), signal('heritage', 0.55, 0.4)],
    },
    {
      label: '天气稳定，户外安排随时能成行',
      description: '你喜欢不用反复看季节和预报，周末想出门就能出门。',
      signals: [signal('warmth', 0.75, 0.6), signal('natureAccess', 0.75, 0.65), signal('slowPace', 0.65, 0.5)],
    },
    {
      label: '不太受影响，更多看城里有什么活动',
      description: '你的周末由展览、店铺和朋友决定，季节只是换了衣服。',
      signals: [signal('seasonality', 0.45, 0.45), signal('creativity', 0.7, 0.6), signal('transit', 0.65, 0.5)],
    },
  ]),
  createQuestion('culture', 'culture-bookstore-corner', '一间让你愿意常去的书店，最该有什么？', [
    {
      label: '独立选书和一张靠窗小桌',
      description: '你希望店主有自己的判断，也能让你坐下来翻很久，不被催促。',
      signals: [signal('creativity', 0.85, 0.8), signal('quietness', 0.75, 0.65), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '老建筑里的公共阅览空间',
      description: '你喜欢有年代感的书架、长桌和安静读者，让阅读自然地连接城市记忆。',
      signals: [signal('heritage', 0.8, 0.7), signal('quietness', 0.85, 0.75), signal('transit', 0.6, 0.45)],
    },
    {
      label: '杂志、海报和小型分享会',
      description: '你更想遇到新出版、新设计和正在做事的人，书店不必完全安静。',
      signals: [signal('creativity', 0.8, 0.75), signal('openness', 0.75, 0.65), signal('urbanIntensity', 0.6, 0.45)],
    },
  ]),
  createQuestion('culture', 'culture-museum-afternoon', '一个有空的下午，你更想走进哪类文化空间？', [
    {
      label: '讲清城市来路的博物馆',
      description: '你愿意看旧地图、器物和地方故事，用历史理解眼前街区的样子。',
      signals: [signal('heritage', 0.9, 0.85), signal('transit', 0.65, 0.5), signal('safety', 0.55, 0.35)],
    },
    {
      label: '正在展新作品的当代美术馆',
      description: '你喜欢陌生材料和新鲜表达，也愿意让展览改变自己看城市的方式。',
      signals: [signal('creativity', 0.9, 0.85), signal('diversity', 0.7, 0.6), signal('urbanIntensity', 0.65, 0.5)],
    },
    {
      label: '社区里的小型陈列室',
      description: '你偏爱规模不大、离生活很近的展览，能遇到本地人的照片、手作和讲述。',
      signals: [signal('heritage', 0.7, 0.6), signal('openness', 0.7, 0.6), signal('walkability', 0.65, 0.55)],
    },
  ]),
  createQuestion('culture', 'culture-night-market', '夜市最吸引你的部分是什么？', [
    {
      label: '一口锅接一口锅的香味',
      description: '你愿意边走边吃，让摊主的手艺和临时桌椅成为夜晚的中心。',
      signals: [signal('food', 0.9, 0.9), signal('nightlife', 0.8, 0.75), signal('openness', 0.7, 0.55)],
    },
    {
      label: '现场音乐和临时舞台',
      description: '你喜欢城市夜里出现表演，陌生人可以因为一首歌站在一起。',
      signals: [signal('nightlife', 0.85, 0.8), signal('creativity', 0.8, 0.7), signal('diversity', 0.6, 0.5)],
    },
    {
      label: '散场后还能安静坐一会儿',
      description: '你享受夜里的余温，但更愿意在不太吵的地方喝点东西、把话说完。',
      signals: [signal('nightlife', 0.55, 0.45), signal('quietness', 0.75, 0.65), signal('food', 0.6, 0.45)],
    },
  ]),
  createQuestion('culture', 'culture-old-walls', '面对一片老建筑，你更希望它被怎样使用？', [
    {
      label: '尽量保留原样，让人慢慢看',
      description: '你认为旧墙、门窗和街巷本身就是内容，不必每处都变成热闹商业。',
      signals: [signal('heritage', 0.95, 0.9), signal('walkability', 0.8, 0.65), signal('quietness', 0.6, 0.5)],
    },
    {
      label: '修好以后开书店、工作室和小店',
      description: '你喜欢老空间继续被日常使用，在旧结构里看到新的生活和工作方式。',
      signals: [signal('heritage', 0.75, 0.7), signal('creativity', 0.8, 0.75), signal('urbanIntensity', 0.65, 0.5)],
    },
    {
      label: '改造成展览、演出和夜间活动区',
      description: '你更看重空间重新聚人，希望旧建筑成为城市文化活动的中心。',
      signals: [signal('creativity', 0.85, 0.75), signal('urbanIntensity', 0.7, 0.6), signal('nightlife', 0.65, 0.55)],
    },
  ]),
  createQuestion('culture', 'culture-new-gallery', '新开的街区里，哪种空间会让你停下来？', [
    {
      label: '实验性的小画廊',
      description: '你愿意走进不太确定内容的空间，看看年轻创作者正在尝试什么。',
      signals: [signal('creativity', 0.9, 0.85), signal('diversity', 0.75, 0.65), signal('urbanIntensity', 0.6, 0.5)],
    },
    {
      label: '周末手作市集',
      description: '你喜欢摸得到、买得起的作品，也愿意和做东西的人聊几句。',
      signals: [signal('creativity', 0.7, 0.6), signal('food', 0.65, 0.45), signal('openness', 0.7, 0.6)],
    },
    {
      label: '宽阔的公共广场',
      description: '你希望新街区不只属于消费，还能让人随便坐、聊天、带孩子活动。',
      signals: [signal('openness', 0.8, 0.75), signal('diversity', 0.75, 0.65), signal('safety', 0.6, 0.5)],
    },
  ]),
  createQuestion('culture', 'culture-cinema-rain', '下雨的周末，你更想怎样看电影？', [
    {
      label: '去小影院看一部冷门片',
      description: '你喜欢不大的银幕、有选择的片单，以及散场后还能讨论一会儿的氛围。',
      signals: [signal('creativity', 0.85, 0.75), signal('quietness', 0.7, 0.55), signal('walkability', 0.65, 0.5)],
    },
    {
      label: '去交通方便的大影城',
      description: '你更看重场次多、设备稳定，和家人朋友一起看什么都不难安排。',
      signals: [signal('transit', 0.8, 0.7), signal('familyFriendly', 0.7, 0.6), signal('urbanIntensity', 0.65, 0.5)],
    },
    {
      label: '待在家，点一份热食慢慢看',
      description: '你不愿为天气折腾，觉得舒服的沙发、食物和一部旧片已经足够。',
      signals: [signal('food', 0.7, 0.55), signal('quietness', 0.8, 0.7), signal('affordability', 0.6, 0.5)],
    },
  ]),
  createQuestion('culture', 'culture-weekend-table', '朋友来住一阵子，你最想带对方体验什么饮食场面？', [
    {
      label: '一桌人慢慢吃、慢慢聊',
      description: '你喜欢菜一道一道上，话题从傍晚拖到夜里，吃饭不只是填饱肚子。',
      signals: [signal('food', 0.85, 0.8), signal('openness', 0.8, 0.7), signal('slowPace', 0.7, 0.6)],
    },
    {
      label: '便宜热闹的街边小店',
      description: '你更愿意带人钻进日常铺子，用一顿简单饭钱认识城市的真正常态。',
      signals: [signal('food', 0.75, 0.65), signal('affordability', 0.8, 0.7), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '一起买菜，回家做一顿饭',
      description: '你喜欢从市场开始安排一顿饭，让朋友也参与挑选和准备。',
      signals: [signal('food', 0.8, 0.7), signal('affordability', 0.7, 0.55), signal('familyFriendly', 0.65, 0.5)],
    },
  ]),
  createQuestion('culture', 'culture-local-festival', '城市举办节庆时，你更愿意参与哪一种？', [
    {
      label: '有老规矩和传统食物的节日',
      description: '你喜欢看仪式、手作和应季吃食，让一年中的某些日子与平常不同。',
      signals: [signal('heritage', 0.9, 0.85), signal('food', 0.8, 0.7), signal('openness', 0.75, 0.6)],
    },
    {
      label: '街头艺术、音乐和工作坊',
      description: '你更愿意遇到新作品和新面孔，让公共空间短时间变成开放的舞台。',
      signals: [signal('creativity', 0.9, 0.8), signal('diversity', 0.75, 0.65), signal('nightlife', 0.7, 0.55)],
    },
    {
      label: '邻里自己组织的家庭日',
      description: '你喜欢规模不大、孩子和老人都能参加的活动，重点是熟人之间的照应。',
      signals: [signal('familyFriendly', 0.8, 0.75), signal('openness', 0.7, 0.55), signal('food', 0.65, 0.5)],
    },
  ]),
  createQuestion('culture', 'culture-record-shop', '如果只能在一家小店消磨一小时，你会选哪一家？', [
    {
      label: '唱片店，试听几张没听过的专辑',
      description: '你喜欢被陌生声音吸引，也愿意和店主讨论一张封面的来历。',
      signals: [signal('creativity', 0.85, 0.75), signal('diversity', 0.7, 0.6), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '旧书店，翻到一本绝版书',
      description: '你享受纸张、灰尘和旧注释，希望城市里还有不急着更新的角落。',
      signals: [signal('heritage', 0.8, 0.7), signal('quietness', 0.7, 0.6), signal('walkability', 0.65, 0.5)],
    },
    {
      label: '小剧场，看一场临时演出',
      description: '你更想遇见正在发生的表演，愿意为一场不知道会不会喜欢的演出出门。',
      signals: [signal('nightlife', 0.85, 0.75), signal('creativity', 0.8, 0.7), signal('openness', 0.7, 0.55)],
    },
  ]),
  createQuestion('culture', 'culture-architecture-detail', '走路时，最让你想停下来的建筑细节是什么？', [
    {
      label: '旧立面的窗框、砖缝和阳台',
      description: '你喜欢从细小磨损里辨认年代，觉得老建筑让街道有可读性。',
      signals: [signal('heritage', 0.9, 0.85), signal('walkability', 0.8, 0.65), signal('quietness', 0.6, 0.45)],
    },
    {
      label: '新建筑干净的线条和材料',
      description: '你会被清楚的结构、玻璃和金属吸引，喜欢城市持续更新带来的锋利感。',
      signals: [signal('creativity', 0.85, 0.75), signal('urbanIntensity', 0.75, 0.65), signal('walkability', 0.65, 0.5)],
    },
    {
      label: '新旧混在一起，没有统一答案',
      description: '你喜欢一栋楼旁边忽然出现另一种年代，觉得杂乱本身也是城市生命。',
      signals: [signal('heritage', 0.7, 0.6), signal('diversity', 0.7, 0.55), signal('walkability', 0.75, 0.6)],
    },
  ]),
  createQuestion('culture', 'culture-library-silence', '需要专心读一下午时，你会去哪里？', [
    {
      label: '藏书中等的公共图书馆',
      description: '你希望空间安静、座位充足，坐公共交通就能稳定抵达。',
      signals: [signal('quietness', 0.9, 0.85), signal('transit', 0.7, 0.6), signal('safety', 0.65, 0.5)],
    },
    {
      label: '街区里的小型阅读室',
      description: '你喜欢离家近、人不多的地方，走几分钟就能进入自己的世界。',
      signals: [signal('quietness', 0.85, 0.75), signal('walkability', 0.7, 0.6), signal('affordability', 0.6, 0.45)],
    },
    {
      label: '能讨论、能工作的文化中心',
      description: '你不要求绝对安静，更希望有人来来往往，随时可以加入一场分享。',
      signals: [signal('openness', 0.75, 0.65), signal('familyFriendly', 0.7, 0.55), signal('creativity', 0.65, 0.55)],
    },
  ]),
  createQuestion('culture', 'culture-late-conversation', '夜里十一点，一场舒服的聊天通常发生在哪里？', [
    {
      label: '还没打烊的小馆子里',
      description: '桌上还有菜，店里人声渐低，你们可以把一个话题反复聊透。',
      signals: [signal('openness', 0.85, 0.75), signal('nightlife', 0.8, 0.7), signal('food', 0.7, 0.55)],
    },
    {
      label: '不同朋友聚在一起的客厅',
      description: '你喜欢听不同职业、口音和经历的人交换看法，聊天没有中心人物。',
      signals: [signal('diversity', 0.85, 0.8), signal('openness', 0.8, 0.7), signal('creativity', 0.7, 0.55)],
    },
    {
      label: '安静走回家的路上',
      description: '你更享受和一两个人边走边说，街灯、树影和夜风让话自然慢下来。',
      signals: [signal('quietness', 0.8, 0.7), signal('safety', 0.8, 0.7), signal('walkability', 0.65, 0.55)],
    },
  ]),
  createQuestion('social', 'social-first-weekend', '刚搬到一座新地方，第一个周末你会怎么过？', [
    {
      label: '去附近餐馆，和邻桌聊几句',
      description: '你愿意从一顿饭开始认识街区，觉得食物和闲聊是最自然的入口。',
      signals: [signal('food', 0.8, 0.65), signal('openness', 0.85, 0.8), signal('diversity', 0.6, 0.5)],
    },
    {
      label: '报名一个兴趣活动',
      description: '你喜欢通过共同爱好认识人，哪怕一开始只是围着同一张桌子做事。',
      signals: [signal('openness', 0.8, 0.7), signal('creativity', 0.7, 0.6), signal('urbanIntensity', 0.6, 0.45)],
    },
    {
      label: '先一个人走走，熟悉街区',
      description: '你需要自己的节奏，更愿意先观察路线、店铺和人群，再决定靠近谁。',
      signals: [signal('quietness', 0.8, 0.7), signal('walkability', 0.7, 0.6), signal('safety', 0.6, 0.5)],
    },
  ]),
  createQuestion('social', 'social-neighbor-greeting', '你理想中的邻里关系是什么样？', [
    {
      label: '见面会打招呼，偶尔互相帮忙',
      description: '你希望认识同一栋楼的人，借把工具、收个快递都不必太客气。',
      signals: [signal('openness', 0.85, 0.8), signal('safety', 0.8, 0.7), signal('familyFriendly', 0.7, 0.6)],
    },
    {
      label: '礼貌但保持距离',
      description: '你更看重互不打扰，点头微笑即可，不必把私生活交给邻居。',
      signals: [signal('openness', 0.5, 0.55), signal('safety', 0.7, 0.55), signal('quietness', 0.75, 0.7)],
    },
    {
      label: '有一群能一起照应的人',
      description: '你理想中的社区会组织活动，孩子、老人和独居者都能被看见。',
      signals: [signal('familyFriendly', 0.85, 0.8), signal('openness', 0.8, 0.7), signal('heritage', 0.6, 0.4)],
    },
  ]),
  createQuestion('social', 'social-group-dinner', '和一群人吃饭时，你最喜欢哪种气氛？', [
    {
      label: '桌子很挤，话题和菜一起转',
      description: '你享受热闹、临时拼桌和多线程聊天，不必每句话都听清。',
      signals: [signal('food', 0.9, 0.8), signal('openness', 0.9, 0.8), signal('nightlife', 0.6, 0.45)],
    },
    {
      label: '小型家宴，大家轮流下厨',
      description: '你喜欢人不多、可以慢慢说话的聚会，也愿意参与做饭和收拾。',
      signals: [signal('openness', 0.75, 0.65), signal('food', 0.7, 0.6), signal('quietness', 0.55, 0.4)],
    },
    {
      label: '各自点想吃的，轻松吃完就散',
      description: '你更看重方便和低成本，不必为了一顿饭投入太多时间与精力。',
      signals: [signal('affordability', 0.75, 0.65), signal('food', 0.7, 0.55), signal('transit', 0.6, 0.45)],
    },
  ]),
  createQuestion('social', 'social-solitude-crowd', '想一个人待着时，你希望身边有多少人？', [
    {
      label: '待在热闹人群里，但不认识谁',
      description: '你喜欢城市的匿名感，周围有人会让独处更自在，而不是更孤单。',
      signals: [signal('urbanIntensity', 0.9, 0.8), signal('diversity', 0.8, 0.65), signal('quietness', 0.3, 0.55)],
    },
    {
      label: '找一个很安静的角落',
      description: '你需要真正低噪音的空间，最好周围没人，能完全按自己的节奏呼吸。',
      signals: [signal('quietness', 0.9, 0.85), signal('slowPace', 0.7, 0.6), signal('safety', 0.65, 0.45)],
    },
    {
      label: '去公园，和人群保持一点距离',
      description: '你喜欢看见别人生活，却不必参与，树木和草地会让距离变得舒服。',
      signals: [signal('green', 0.75, 0.6), signal('openness', 0.65, 0.5), signal('urbanIntensity', 0.55, 0.35)],
    },
  ]),
  createQuestion('social', 'social-new-friend-route', '认识新朋友最自然的方式，对你来说是什么？', [
    {
      label: '走路或坐车时随口聊起来',
      description: '你喜欢城市里低门槛的偶遇，公共空间让人不需要正式邀约也能接近。',
      signals: [signal('transit', 0.85, 0.7), signal('walkability', 0.75, 0.65), signal('openness', 0.7, 0.6)],
    },
    {
      label: '在咖啡馆或书店慢慢熟起来',
      description: '你更愿意先共享一段安静时间，再通过书、音乐或工作打开话题。',
      signals: [signal('slowPace', 0.75, 0.65), signal('openness', 0.65, 0.55), signal('creativity', 0.6, 0.5)],
    },
    {
      label: '参加音乐、运动或夜间活动',
      description: '你喜欢在明确的事件里认识人，有共同情境就不必费力找话。',
      signals: [signal('nightlife', 0.85, 0.75), signal('openness', 0.8, 0.7), signal('urbanIntensity', 0.7, 0.55)],
    },
  ]),
  createQuestion('social', 'social-language-mix', '在日常里听到许多不同口音，你会有什么感觉？', [
    {
      label: '很自然，城市本来就这样',
      description: '你习惯和不同背景的人共处，也愿意在交流里放慢一点、解释多一点。',
      signals: [signal('diversity', 0.9, 0.85), signal('openness', 0.8, 0.7), signal('transit', 0.6, 0.45)],
    },
    {
      label: '更喜欢熟人社会，交流简单些',
      description: '你希望周围的人有相对稳定的生活方式，彼此更容易理解照应。',
      signals: [signal('openness', 0.65, 0.55), signal('slowPace', 0.75, 0.65), signal('safety', 0.7, 0.55)],
    },
    {
      label: '只要都有好奇心就好',
      description: '你在意的是不同职业、兴趣和经历能否相遇，而不只是出身背景。',
      signals: [signal('diversity', 0.8, 0.75), signal('creativity', 0.8, 0.7), signal('urbanIntensity', 0.7, 0.55)],
    },
  ]),
  createQuestion('social', 'social-weekend-plan', '临时多出半天时间，你会优先约谁、去哪里？', [
    {
      label: '家人和孩子，去公园或室内馆',
      description: '你希望活动对每个年龄都友好，路线短、设施全，大家都能轻松参加。',
      signals: [signal('familyFriendly', 0.9, 0.85), signal('green', 0.75, 0.65), signal('safety', 0.75, 0.65)],
    },
    {
      label: '朋友，去城边看水或走山',
      description: '你愿意临时出发，把半天交给自然，也希望路上有好吃的地方。',
      signals: [signal('natureAccess', 0.8, 0.7), signal('openness', 0.7, 0.6), signal('food', 0.65, 0.5)],
    },
    {
      label: '谁有空就约谁，在城里乱逛',
      description: '你喜欢不预设目的地，靠街区、店铺和临时活动决定下一站。',
      signals: [signal('urbanIntensity', 0.8, 0.7), signal('nightlife', 0.7, 0.55), signal('creativity', 0.7, 0.6)],
    },
  ]),
  createQuestion('social', 'social-evening-safety', '晚上独自回家时，什么最能让你放松？', [
    {
      label: '路灯亮，车站和街道有人',
      description: '你从清楚的照明、秩序和频繁交通里获得安全感，愿意晚一点回家。',
      signals: [signal('safety', 0.9, 0.85), signal('transit', 0.8, 0.7), signal('walkability', 0.75, 0.6)],
    },
    {
      label: '街边店还开着，熟人会打招呼',
      description: '你喜欢夜间仍有生活气，熟悉的面孔和营业灯光让回家路不那么空。',
      signals: [signal('nightlife', 0.8, 0.7), signal('openness', 0.75, 0.65), signal('safety', 0.6, 0.5)],
    },
    {
      label: '住宅区安静，回家路很短',
      description: '你希望夜里尽快回到熟悉、低噪音的环境，不必穿过热闹区域。',
      signals: [signal('quietness', 0.85, 0.8), signal('safety', 0.8, 0.7), signal('familyFriendly', 0.65, 0.5)],
    },
  ]),
  createQuestion('social', 'social-small-talk', '在楼下或街角闲聊几句，对你意味着什么？', [
    {
      label: '是日常里很舒服的连接',
      description: '你愿意和店主、邻居交换几句近况，小事也能让人觉得自己属于这里。',
      signals: [signal('openness', 0.85, 0.8), signal('slowPace', 0.75, 0.65), signal('safety', 0.7, 0.55)],
    },
    {
      label: '礼貌应对就好，不必太深入',
      description: '你不排斥寒暄，但更珍惜边界，希望点头之后各自继续生活。',
      signals: [signal('openness', 0.5, 0.55), signal('quietness', 0.8, 0.7), signal('safety', 0.7, 0.55)],
    },
    {
      label: '会因为共同兴趣聊很久',
      description: '你更喜欢从书、音乐、运动或社区活动自然展开，而不是空泛寒暄。',
      signals: [signal('openness', 0.75, 0.65), signal('creativity', 0.65, 0.55), signal('diversity', 0.6, 0.5)],
    },
  ]),
  createQuestion('social', 'social-community-event', '哪种社区活动最可能让你下楼参加？', [
    {
      label: '邻里市集和家庭日',
      description: '你希望孩子、老人和年轻人都能出现，活动不专业也没关系，热闹就好。',
      signals: [signal('openness', 0.8, 0.7), signal('familyFriendly', 0.85, 0.8), signal('heritage', 0.7, 0.55)],
    },
    {
      label: '志愿服务和互助小组',
      description: '你愿意为社区做具体的事，也在共同劳动里认识可靠的人。',
      signals: [signal('openness', 0.7, 0.6), signal('familyFriendly', 0.7, 0.6), signal('safety', 0.75, 0.65)],
    },
    {
      label: '小型演出和创意分享',
      description: '你会被新鲜作品和有趣的人吸引，希望活动能让不同背景的人碰面。',
      signals: [signal('creativity', 0.8, 0.7), signal('openness', 0.75, 0.65), signal('diversity', 0.65, 0.55)],
    },
  ]),
  createQuestion('social', 'social-different-lives', '你希望日常接触的人和你有多不同？', [
    {
      label: '越不一样越好，街区才有意思',
      description: '你喜欢混杂的生活方式和背景，觉得陌生感能让城市保持开放。',
      signals: [signal('diversity', 0.9, 0.85), signal('openness', 0.75, 0.65), signal('walkability', 0.65, 0.5)],
    },
    {
      label: '有一点不同，但需要共同语言',
      description: '你希望人群有差异，也有足够多公共活动和兴趣让人容易建立联系。',
      signals: [signal('diversity', 0.8, 0.7), signal('creativity', 0.85, 0.7), signal('urbanIntensity', 0.75, 0.6)],
    },
    {
      label: '相似的人聚在一起更安心',
      description: '你偏爱节奏接近、彼此熟悉的社区，日常交往简单而稳定。',
      signals: [signal('safety', 0.8, 0.7), signal('quietness', 0.7, 0.6), signal('familyFriendly', 0.7, 0.6)],
    },
  ]),
  createQuestion('social', 'social-sunday-alone', '一个人的周日，你最想去哪里消磨时间？', [
    {
      label: '街角咖啡馆，带一本书',
      description: '你想要有人气但不被打扰的空间，随时可以抬头看窗外，也可以继续读。',
      signals: [signal('walkability', 0.8, 0.65), signal('quietness', 0.75, 0.65), signal('food', 0.65, 0.5)],
    },
    {
      label: '公园长椅，晒太阳或看树',
      description: '你喜欢让自然替自己调低速度，不需要安排，也不需要和谁说话。',
      signals: [signal('natureAccess', 0.8, 0.7), signal('green', 0.75, 0.65), signal('quietness', 0.65, 0.55)],
    },
    {
      label: '去市场边走边吃',
      description: '你喜欢在摊位、熟食和人群之间游荡，让一顿顿小吃填满下午。',
      signals: [signal('food', 0.8, 0.7), signal('affordability', 0.7, 0.6), signal('openness', 0.6, 0.45)],
    },
  ]),
  createQuestion('life', 'life-rent-room', '在预算有限时，你愿意怎样选择住处？', [
    {
      label: '住得小一点，但靠近中心',
      description: '你更看重步行、交通和日常便利，愿意用面积交换更短的通勤。',
      signals: [signal('walkability', 0.9, 0.8), signal('transit', 0.85, 0.75), signal('affordability', 0.4, 0.55)],
    },
    {
      label: '住远一点，换更大的空间',
      description: '你愿意接受较长通勤，希望房租更轻松，住处附近也有绿地和安静。',
      signals: [signal('affordability', 0.85, 0.8), signal('natureAccess', 0.6, 0.5), signal('transit', 0.55, 0.45)],
    },
    {
      label: '合住旧公寓，地点要方便',
      description: '你不介意房子老一些，只要街区成熟、走路能办事，生活成本可控。',
      signals: [signal('heritage', 0.6, 0.45), signal('affordability', 0.8, 0.7), signal('walkability', 0.7, 0.6)],
    },
  ]),
  createQuestion('life', 'life-grocery-run', '日常买菜这件事，你希望有多方便？', [
    {
      label: '走几分钟就有菜市场',
      description: '你喜欢新鲜食材、熟悉摊主和每天都能顺手采购的生活。',
      signals: [signal('food', 0.8, 0.7), signal('walkability', 0.9, 0.8), signal('affordability', 0.7, 0.6)],
    },
    {
      label: '坐车去大超市，一次买一周',
      description: '你更重视品类齐全和价格稳定，愿意用一趟交通换省心。',
      signals: [signal('transit', 0.8, 0.7), signal('affordability', 0.75, 0.65), signal('familyFriendly', 0.65, 0.5)],
    },
    {
      label: '楼下便利店能解决大多数临时需求',
      description: '你希望夜里和临时缺东西时也有地方可去，城市服务足够细密。',
      signals: [signal('safety', 0.75, 0.6), signal('urbanIntensity', 0.7, 0.55), signal('walkability', 0.75, 0.65)],
    },
  ]),
  createQuestion('life', 'life-doctor-nearby', '家人突然需要看医生时，你最希望哪种条件成立？', [
    {
      label: '步行范围内有可靠诊所',
      description: '你希望小病和复诊不用折腾，家门口就能得到及时、熟悉的照应。',
      signals: [signal('walkability', 0.85, 0.75), signal('safety', 0.8, 0.7), signal('familyFriendly', 0.7, 0.65)],
    },
    {
      label: '公共交通能快速到大医院',
      description: '你更看重医疗资源的等级和可达性，愿意为复杂情况保留一条可靠路线。',
      signals: [signal('transit', 0.85, 0.8), signal('safety', 0.9, 0.75), signal('affordability', 0.5, 0.35)],
    },
    {
      label: '住处安静，附近也有基层服务',
      description: '你希望康复和日常照护不被噪音打扰，同时不必为普通问题跑很远。',
      signals: [signal('quietness', 0.8, 0.7), signal('familyFriendly', 0.75, 0.65), signal('affordability', 0.65, 0.5)],
    },
  ]),
  createQuestion('life', 'life-package-door', '快递放在门口时，什么最让你安心？', [
    {
      label: '有门禁和监控的楼栋',
      description: '你相信清楚的秩序和技术手段，希望公共空间能稳定保护私人财物。',
      signals: [signal('safety', 0.9, 0.85), signal('familyFriendly', 0.7, 0.55), signal('urbanIntensity', 0.6, 0.45)],
    },
    {
      label: '邻居会顺手帮忙收一下',
      description: '你希望人与人之间有基本信任，小事不必每次都靠系统和规则解决。',
      signals: [signal('openness', 0.8, 0.7), signal('safety', 0.75, 0.65), signal('familyFriendly', 0.7, 0.6)],
    },
    {
      label: '有方便的集中取件点',
      description: '你更看重流程清楚、位置好找，取件不必依赖别人，也不必走太远。',
      signals: [signal('transit', 0.75, 0.6), signal('affordability', 0.65, 0.55), signal('safety', 0.65, 0.5)],
    },
  ]),
  createQuestion('life', 'life-home-office', '如果每周有几天在家工作，你需要什么样的环境？', [
    {
      label: '安静房间，窗外有树',
      description: '你希望工作时不受打扰，累了抬头能看见绿意，让注意力重新回来。',
      signals: [signal('quietness', 0.9, 0.85), signal('green', 0.65, 0.55), signal('affordability', 0.7, 0.6)],
    },
    {
      label: '附近咖啡馆，随时能换场景',
      description: '你喜欢带电脑出门工作，在有人但不吵的空间里维持节奏。',
      signals: [signal('walkability', 0.8, 0.7), signal('creativity', 0.7, 0.6), signal('food', 0.6, 0.45)],
    },
    {
      label: '共享办公空间，交通要方便',
      description: '你更愿意把工作和生活分开，也看重同行、会议和临时协作的机会。',
      signals: [signal('transit', 0.8, 0.7), signal('opportunity', 0.8, 0.75), signal('urbanIntensity', 0.7, 0.6)],
    },
  ]),
  createQuestion('life', 'life-school-route', '孩子每天上学的那段路，你希望是什么样？', [
    {
      label: '走路就能到，路上安全',
      description: '你希望孩子和接送的人不用挤车，街区有清楚的过街和慢行环境。',
      signals: [signal('walkability', 0.9, 0.85), signal('safety', 0.85, 0.8), signal('familyFriendly', 0.9, 0.85)],
    },
    {
      label: '校车或公共交通省心可靠',
      description: '你愿意住得稍远，只要每天接送稳定、路线清楚，家长不必全程陪同。',
      signals: [signal('transit', 0.8, 0.75), signal('safety', 0.75, 0.65), signal('familyFriendly', 0.75, 0.7)],
    },
    {
      label: '社区熟人多，孩子可以结伴',
      description: '你看重邻里信任和稳定的同伴关系，希望上学路也是社区生活的一部分。',
      signals: [signal('openness', 0.7, 0.6), signal('safety', 0.8, 0.7), signal('familyFriendly', 0.8, 0.75)],
    },
  ]),
  createQuestion('life', 'life-late-return', '加班到很晚时，你最希望回家路具备什么？', [
    {
      label: '公共交通还在运行',
      description: '你希望末班车不过早结束，换乘清楚，深夜也能稳定回到住处。',
      signals: [signal('transit', 0.9, 0.85), signal('safety', 0.85, 0.75), signal('nightlife', 0.6, 0.45)],
    },
    {
      label: '街上仍有餐馆和行人',
      description: '你喜欢夜间有生活气，走路回家不会太荒，也能顺手买点热食。',
      signals: [signal('nightlife', 0.85, 0.75), signal('openness', 0.7, 0.6), signal('safety', 0.7, 0.6)],
    },
    {
      label: '下车后走几步就到家',
      description: '你更在意短距离和熟悉环境，希望夜里少穿行、少等待。',
      signals: [signal('walkability', 0.85, 0.75), signal('quietness', 0.7, 0.6), signal('safety', 0.8, 0.7)],
    },
  ]),
  createQuestion('life', 'life-weekend-budget', '周末预算不多时，你希望城市提供什么？', [
    {
      label: '免费公园和自然步道',
      description: '你愿意用走路、野餐和看风景填满周末，不必花钱也能过得好。',
      signals: [signal('natureAccess', 0.8, 0.7), signal('green', 0.75, 0.65), signal('affordability', 0.8, 0.75)],
    },
    {
      label: '便宜好吃的小店和市场',
      description: '你觉得一顿热饭、几样小吃就能构成周末，价格不必成为负担。',
      signals: [signal('food', 0.8, 0.7), signal('affordability', 0.85, 0.8), signal('walkability', 0.7, 0.55)],
    },
    {
      label: '偶尔有低价展览和演出',
      description: '你希望文化活动不必昂贵，也愿意为一场展览或演出留出预算。',
      signals: [signal('creativity', 0.7, 0.6), signal('nightlife', 0.65, 0.5), signal('opportunity', 0.55, 0.4)],
    },
  ]),
  createQuestion('life', 'life-sunday-routine', '没有特别安排的周日，你更想保留哪一套日常？', [
    {
      label: '去市场，回家做饭',
      description: '你喜欢从挑选食材开始安排一顿饭，让厨房和餐桌成为周末的中心。',
      signals: [signal('food', 0.8, 0.7), signal('slowPace', 0.8, 0.75), signal('affordability', 0.65, 0.5)],
    },
    {
      label: '去公园走很久',
      description: '你愿意把时间交给树荫、步道和天气，回家时身体累一点，心却松下来。',
      signals: [signal('green', 0.8, 0.7), signal('walkability', 0.75, 0.65), signal('quietness', 0.65, 0.55)],
    },
    {
      label: '去咖啡馆看书，再逛小店',
      description: '你喜欢城市里可随意停留的角落，让阅读、吃喝和闲逛自然连在一起。',
      signals: [signal('creativity', 0.7, 0.6), signal('slowPace', 0.75, 0.65), signal('quietness', 0.65, 0.55)],
    },
  ]),
  createQuestion('life', 'life-moving-light', '搬进新家时，你希望自己带的东西有多少？', [
    {
      label: '一个行李箱就够',
      description: '你偏好轻装和灵活，希望住处不必积累太多物品，换地方也容易。',
      signals: [signal('transit', 0.8, 0.65), signal('walkability', 0.7, 0.6), signal('urbanIntensity', 0.7, 0.55)],
    },
    {
      label: '锅碗、植物和舒服的椅子',
      description: '你愿意慢慢把住处变成家，希望空间够用、价格可控，也能养点绿植。',
      signals: [signal('familyFriendly', 0.75, 0.65), signal('affordability', 0.7, 0.6), signal('quietness', 0.6, 0.5)],
    },
    {
      label: '工作需要什么就带什么',
      description: '你更看重住处能否支持工作、学习和新机会，搬家时也愿意以事业为先。',
      signals: [signal('opportunity', 0.85, 0.8), signal('urbanIntensity', 0.8, 0.7), signal('transit', 0.7, 0.6)],
    },
  ]),
  createQuestion('life', 'life-neighborhood-care', '你理想中的社区照顾是什么样？', [
    {
      label: '见面认识，遇事有人搭把手',
      description: '你希望邻里之间有具体联系，老人、小孩和临时困难都能被看见。',
      signals: [signal('openness', 0.8, 0.7), signal('safety', 0.85, 0.75), signal('familyFriendly', 0.75, 0.7)],
    },
    {
      label: '彼此尊重边界，公共秩序可靠',
      description: '你更相信清楚的规则和稳定服务，不必靠熟人关系也能安心生活。',
      signals: [signal('quietness', 0.85, 0.75), signal('safety', 0.75, 0.7), signal('familyFriendly', 0.6, 0.5)],
    },
    {
      label: '有共享空间，大家自然来往',
      description: '你喜欢花园、活动室或公共厨房，让不同家庭在不勉强的日常里相遇。',
      signals: [signal('openness', 0.75, 0.65), signal('familyFriendly', 0.8, 0.75), signal('green', 0.65, 0.5)],
    },
  ]),
  createQuestion('life', 'life-future-five-years', '考虑未来五年，你更愿意把生活重心放在什么上？', [
    {
      label: '稳定、可负担，把日子过扎实',
      description: '你希望房租和日常开销可控，生活安全，家人能在这里慢慢安顿下来。',
      signals: [signal('affordability', 0.85, 0.8), signal('safety', 0.75, 0.65), signal('familyFriendly', 0.75, 0.7)],
    },
    {
      label: '事业和机会，让自己继续向上',
      description: '你愿意接受更快的节奏和更高的密度，换取工作、合作与成长空间。',
      signals: [signal('opportunity', 0.9, 0.85), signal('urbanIntensity', 0.8, 0.75), signal('transit', 0.7, 0.6)],
    },
    {
      label: '自然和平衡，给生活留出呼吸',
      description: '你更在意日常能否接触山水、保持慢节奏，也愿意为这种平衡调整职业选择。',
      signals: [signal('natureAccess', 0.8, 0.75), signal('slowPace', 0.75, 0.7), signal('familyFriendly', 0.65, 0.55)],
    },
  ]),
];
