import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const geographyQuestions: Question[] = [
  createQuestion('geography', 'coast-walk', 'geography-coast-walk', '从住处去海边，你希望需要多长时间？', [
    {
      label: '步行十五分钟能到',
      description: '晚饭后可以随时去岸边散步，海风和水面是日常路线的一部分。',
      signals: [signal('coastal', 0.9, 0.9), signal('waterfrontLife', 0.82, 0.8)],
    },
    {
      label: '一小时车程内可去',
      description: '不必住在岸边，但周末或空闲时能方便地安排一次海边半日行。',
      signals: [signal('coastal', 0.55, 0.75), signal('natureAccess', 0.72, 0.7)],
    },
    {
      label: '有河湖就足够',
      description: '更愿意住处靠近河流或湖泊，海岸距离远近并不重要。',
      signals: [signal('coastal', 0.12, 0.65), signal('water', 0.85, 0.8)],
    },
  ]),
  createQuestion('geography', 'coast-activity', 'geography-coast-activity', '到了海边，你最常想做什么？', [
    {
      label: '下水游泳或玩水上运动',
      description: '会关注水温、浪况和下水条件，希望海岸能支持频繁的亲水活动。',
      signals: [signal('coastal', 0.9, 0.85), signal('waterfrontLife', 0.88, 0.85)],
    },
    {
      label: '沿岸散步或骑车',
      description: '更喜欢连续的海岸步道和骑行道，不必下水也能常去。',
      signals: [signal('coastal', 0.78, 0.75), signal('cyclingCulture', 0.72, 0.7)],
    },
    {
      label: '在树荫下坐着看水',
      description: '更在意岸边绿化和座椅，海岸是安静休息的地方而不是运动场。',
      signals: [signal('coastal', 0.55, 0.6), signal('green', 0.82, 0.8)],
    },
  ]),
  createQuestion('geography', 'sea-air', 'geography-sea-air', '你更愿意住处面对哪种自然边界？', [
    {
      label: '开阔海面和持续海风',
      description: '窗外没有遮挡，能看到远处水面，空气里有明显的潮湿海风。',
      signals: [signal('coastal', 0.92, 0.85), signal('openness', 0.78, 0.7)],
    },
    {
      label: '风浪较小的海湾',
      description: '水面较稳，岸边适合散步和停船，强风不会每天影响生活。',
      signals: [signal('coastal', 0.75, 0.7), signal('waterfrontLife', 0.8, 0.75)],
    },
    {
      label: '湖岸或河岸',
      description: '更喜欢淡水边的日常，海的风浪和盐分并非必需。',
      signals: [signal('coastal', 0.15, 0.6), signal('lake', 0.7, 0.7)],
    },
  ]),
  createQuestion('geography', 'hillside-home', 'geography-hillside-home', '住处建在坡地上，你能接受到什么程度？', [
    {
      label: '每天爬台阶也愿意',
      description: '回家要经过连续坡道或台阶，但窗外有层层屋顶和山体。',
      signals: [signal('hillTown', 0.95, 0.9), signal('mountain', 0.82, 0.8)],
    },
    {
      label: '短坡可以，长坡不必',
      description: '愿意接受街巷有高差，但日常买菜和推车不应一直爬长坡。',
      signals: [signal('hillTown', 0.65, 0.7), signal('mountain', 0.58, 0.6)],
    },
    {
      label: '住平地、远看山就够',
      description: '日常步行希望平坦，但周末能看到山脊或去山脚活动。',
      signals: [signal('hillTown', 0.15, 0.6), signal('mountain', 0.55, 0.65)],
    },
  ]),
  createQuestion('geography', 'mountain-trail', 'geography-mountain-trail', '从家出发去一条登山步道，你希望多久能到？', [
    {
      label: '二十分钟内到入口',
      description: '工作日清晨也能短爬一段，山径像附近公园一样容易使用。',
      signals: [signal('mountain', 0.88, 0.85), signal('natureAccess', 0.9, 0.9)],
    },
    {
      label: '周末一小时车程',
      description: '不必住在山脚，只要能在周末方便地安排半日徒步。',
      signals: [signal('mountain', 0.65, 0.7), signal('natureAccess', 0.7, 0.75)],
    },
    {
      label: '偶尔远行一次',
      description: '平时更多使用城市公园，山地徒步只在假期专门安排。',
      signals: [signal('mountain', 0.45, 0.55), signal('natureAccess', 0.55, 0.6)],
    },
  ]),
  createQuestion('geography', 'mountain-view', 'geography-mountain-view', '日常抬头时，你希望看到怎样的地形轮廓？', [
    {
      label: '山脊就在窗外',
      description: '建筑与山体距离很近，能看清山坡植被和天气变化。',
      signals: [signal('mountain', 0.9, 0.85), signal('hillTown', 0.58, 0.6)],
    },
    {
      label: '街道尽头有山',
      description: '日常空间仍较平坦，但主要道路或远处天际线能看到山。',
      signals: [signal('mountain', 0.65, 0.7), signal('natureAccess', 0.62, 0.65)],
    },
    {
      label: '开阔地面没有近山',
      description: '更愿意看到大范围天空和远处地平线，不被山体围住。',
      signals: [signal('mountain', 0.15, 0.6), signal('hillTown', 0.2, 0.6), signal('openness', 0.78, 0.7)],
    },
  ]),
  createQuestion('geography', 'river-commute', 'geography-river-commute', '如果住处附近有河，你希望它怎样进入日常？', [
    {
      label: '沿河步行或骑车通勤',
      description: '上下班路线能贴着河岸走，水面和绿道成为每天的固定风景。',
      signals: [signal('water', 0.9, 0.85), signal('waterfrontLife', 0.85, 0.85)],
    },
    {
      label: '每天需要过桥',
      description: '河流把住处和工作区分开，过桥是日常路线的一部分。',
      signals: [signal('water', 0.82, 0.75), signal('riverDelta', 0.6, 0.6)],
    },
    {
      label: '不一定要住在河边',
      description: '河流可以远一些，更在意附近有树木和小公园。',
      signals: [signal('water', 0.18, 0.55), signal('green', 0.7, 0.7)],
    },
  ]),
  createQuestion('geography', 'lake-weekend', 'geography-lake-weekend', '周末去湖边，你更常选择哪种安排？', [
    {
      label: '野餐并下水玩',
      description: '希望湖边有可进入的草地和水面，能待上大半天。',
      signals: [signal('lake', 0.9, 0.85), signal('waterfrontLife', 0.8, 0.8)],
    },
    {
      label: '沿湖骑车一圈',
      description: '更在意连续湖岸路和坡度，运动是到湖边的主要目的。',
      signals: [signal('lake', 0.8, 0.75), signal('cyclingCulture', 0.78, 0.8)],
    },
    {
      label: '偶尔看景走走',
      description: '不需要经常到水边，只希望有空时能看到开阔湖面。',
      signals: [signal('lake', 0.5, 0.6), signal('natureAccess', 0.68, 0.7)],
    },
  ]),
  createQuestion('geography', 'delta-bridges', 'geography-delta-bridges', '你更能适应怎样的水系分布？', [
    {
      label: '河道分叉、桥很多',
      description: '水网把城市切成多个片区，日常出行经常经过短桥和支流。',
      signals: [signal('riverDelta', 0.95, 0.9), signal('water', 0.85, 0.8)],
    },
    {
      label: '一条大河贯穿',
      description: '河面较宽但支流不多，城市主要沿河两岸展开。',
      signals: [signal('riverDelta', 0.5, 0.65), signal('water', 0.8, 0.75)],
    },
    {
      label: '街巷里少见到水',
      description: '水景不是日常必需，更愿意用公园和行道树补足自然空间。',
      signals: [signal('riverDelta', 0.1, 0.55), signal('green', 0.78, 0.7)],
    },
  ]),
  createQuestion('geography', 'island-daily', 'geography-island-daily', '你希望岛屿以什么方式进入生活？', [
    {
      label: '住在岛上每天通勤',
      description: '接受轮渡或跨海桥成为固定路线，岛内生活自成一圈。',
      signals: [signal('island', 0.92, 0.9), signal('waterfrontLife', 0.8, 0.75)],
    },
    {
      label: '周末上岛放松',
      description: '城市生活仍在主要生活区，岛屿适合定期短住、徒步或骑车。',
      signals: [signal('island', 0.65, 0.7), signal('natureAccess', 0.72, 0.7)],
    },
    {
      label: '海边半岛就很好',
      description: '不一定要完全被水包围，只要有一段方便到达的海岸线。',
      signals: [signal('island', 0.2, 0.55), signal('coastal', 0.75, 0.75)],
    },
  ]),
  createQuestion('geography', 'island-size', 'geography-island-size', '如果常去一座岛，你更看重它的哪种尺度？', [
    {
      label: '骑车能绕完的小岛',
      description: '岛不大，一天内可以从住处到海边、集市和另一侧村落。',
      signals: [signal('island', 0.85, 0.8), signal('cyclingCulture', 0.7, 0.7)],
    },
    {
      label: '有多个片区的大岛',
      description: '岛内也有不同方向和生活中心，需要公交或开车长距离移动。',
      signals: [signal('island', 0.72, 0.75), signal('transportHub', 0.62, 0.6)],
    },
    {
      label: '当天往返的小岛',
      description: '不需要在岛上长住，更在意短途船程和半天就能走完的范围。',
      signals: [signal('island', 0.5, 0.65), signal('natureAccess', 0.72, 0.7)],
    },
  ]),
  createQuestion('geography', 'plateau-height', 'geography-plateau-height', '你愿意长期生活在怎样的海拔和地形上？', [
    {
      label: '高海拔、天空开阔',
      description: '愿意适应较低气压和更强阳光，也喜欢远处群山和宽大的天空。',
      signals: [signal('plateau', 0.95, 0.9), signal('sunshine', 0.8, 0.7)],
    },
    {
      label: '中等海拔、起伏地形',
      description: '有一定高度但生活负担不大，街巷和郊外有明显高低变化。',
      signals: [signal('plateau', 0.65, 0.7), signal('hillTown', 0.58, 0.6)],
    },
    {
      label: '低海拔、地势平缓',
      description: '更希望日常步行轻松，水网和绿地比高海拔景观重要。',
      signals: [signal('plateau', 0.12, 0.65), signal('water', 0.7, 0.65)],
    },
  ]),
  createQuestion('geography', 'plateau-adaptation', 'geography-plateau-adaptation', '面对高海拔环境，你更接受哪种生活状态？', [
    {
      label: '长期住并慢慢适应',
      description: '愿意把高海拔当作日常，接受更强的紫外线和更干燥的空气。',
      signals: [signal('plateau', 0.95, 0.85), signal('natureAccess', 0.75, 0.7)],
    },
    {
      label: '短住几周就好',
      description: '喜欢高原风景，但更愿意把高海拔留给假期而不是长期居住。',
      signals: [signal('plateau', 0.55, 0.65), signal('natureAccess', 0.7, 0.7)],
    },
    {
      label: '更愿意留在低处',
      description: '不希望日常需要适应高海拔，倾向低地、河流以及平缓街区。',
      signals: [signal('plateau', 0.05, 0.7), signal('water', 0.75, 0.7)],
    },
  ]),
  createQuestion('geography', 'arid-landscape', 'geography-arid-landscape', '你更喜欢哪种自然底色出现在城市周边？', [
    {
      label: '干燥岩石和沙地',
      description: '降水少、天空大，周边能看到裸露岩层和稀疏植被。',
      signals: [signal('desert', 0.95, 0.9), signal('humidity', 0.15, 0.7)],
    },
    {
      label: '半干旱草地',
      description: '有明显干季，但也有草本和低矮灌木覆盖的开阔地。',
      signals: [signal('desert', 0.6, 0.7), signal('green', 0.55, 0.6)],
    },
    {
      label: '湿润树林和草地',
      description: '周边植被浓密、雨水较多，更少见到裸露沙土。',
      signals: [signal('desert', 0.05, 0.65), signal('humidity', 0.85, 0.8)],
    },
  ]),
  createQuestion('geography', 'arid-daily', 'geography-arid-daily', '在偏干的气候里，你更接受哪种日常安排？', [
    {
      label: '长期强阳光、衣物快干',
      description: '白天太阳强，空气干爽，出门更常需要防晒和补水。',
      signals: [signal('desert', 0.82, 0.8), signal('sunshine', 0.9, 0.85)],
    },
    {
      label: '少雨但绿地靠灌溉',
      description: '自然降雨不多，不过街区、公园和农田有稳定的灌溉系统。',
      signals: [signal('desert', 0.55, 0.65), signal('green', 0.75, 0.7)],
    },
    {
      label: '雨水频繁、植被自然茂密',
      description: '一年中湿润天气较多，植物主要依靠自然降水生长。',
      signals: [signal('desert', 0.05, 0.7), signal('humidity', 0.9, 0.85)],
    },
  ]),
  createQuestion('geography', 'oasis-water', 'geography-oasis-water', '在干燥景观中，水应该以什么形式出现？', [
    {
      label: '穿过旱地的河渠',
      description: '水渠和河岸像绿色带子穿过城市，沿水有树荫和连续步道。',
      signals: [signal('desert', 0.75, 0.7), signal('water', 0.82, 0.8)],
    },
    {
      label: '季节性溪流',
      description: '平时水量不大，雨季会明显涨水，河床和桥是地形的一部分。',
      signals: [signal('desert', 0.58, 0.6), signal('water', 0.5, 0.6)],
    },
    {
      label: '宽阔湖泊或大河',
      description: '更希望有稳定的大水面，可以散步、骑车和安排水上活动。',
      signals: [signal('desert', 0.12, 0.55), signal('lake', 0.82, 0.8)],
    },
  ]),
  createQuestion('geography', 'nature-nearby', 'geography-nature-nearby', '日常接触自然时，你希望自然空间离住处多近？', [
    {
      label: '步行十分钟内有公园',
      description: '每天都能去绿地坐一会儿，带孩子或遛狗不需要专门安排交通。',
      signals: [signal('natureAccess', 0.9, 0.9), signal('publicSpace', 0.78, 0.75)],
    },
    {
      label: '骑车二十分钟到绿道',
      description: '愿意用自行车连接住处和河边、林带或大型公园。',
      signals: [signal('natureAccess', 0.75, 0.75), signal('cyclingCulture', 0.72, 0.7)],
    },
    {
      label: '周末去郊外就够',
      description: '平日接受较少自然空间，周末再用一小时交通进入山野。',
      signals: [signal('natureAccess', 0.55, 0.6), signal('mountain', 0.62, 0.6)],
    },
  ]),
  createQuestion('geography', 'waterfront-daily', 'geography-waterfront-daily', '你希望滨水空间在一天中承担什么角色？', [
    {
      label: '早餐和散步都在水边',
      description: '住处附近有连续岸线，早上买早餐、晚上散步都能顺路到水边。',
      signals: [signal('waterfrontLife', 0.9, 0.85), signal('water', 0.82, 0.75)],
    },
    {
      label: '沿水岸通勤',
      description: '上下班路线经过河岸或湖岸，滨水步道和骑行道是交通的一部分。',
      signals: [signal('waterfrontLife', 0.85, 0.8), signal('walkability', 0.72, 0.7)],
    },
    {
      label: '偶尔去坐一坐',
      description: '不必每天到水边，只要周末有一处岸线可以休闲。',
      signals: [signal('waterfrontLife', 0.45, 0.55), signal('natureAccess', 0.65, 0.65)],
    },
  ]),
  createQuestion('geography', 'water-level', 'geography-water-level', '你更能接受哪种水体变化？', [
    {
      label: '季节性涨落和湿地',
      description: '雨季水面扩大，平时露出滩地，城市需要适应水位变化。',
      signals: [signal('water', 0.85, 0.75), signal('riverDelta', 0.75, 0.7)],
    },
    {
      label: '水位稳定的湖泊',
      description: '水面变化小，岸边设施和日常路线不容易被淹。',
      signals: [signal('lake', 0.85, 0.8), signal('water', 0.75, 0.7)],
    },
    {
      label: '不必靠近水面',
      description: '希望住得离水远一些，更重视树木、公园和干燥地面。',
      signals: [signal('lake', 0.08, 0.65), signal('waterfrontLife', 0.12, 0.65)],
    },
  ]),
  createQuestion('geography', 'green-cover', 'geography-green-cover', '你希望日常街道有多少绿量？', [
    {
      label: '行道树连成树荫',
      description: '主要街道步行时有连续遮阴，夏天不必一直暴露在阳光下。',
      signals: [signal('green', 0.9, 0.85), signal('walkability', 0.72, 0.65)],
    },
    {
      label: '住宅和街区里常见花园',
      description: '楼下、院子和街角有花草和草坪，绿色分散在生活空间里。',
      signals: [signal('green', 0.75, 0.75), signal('natureAccess', 0.68, 0.65)],
    },
    {
      label: '植被稀疏、视野开阔',
      description: '更喜欢干燥、裸露的地面和远距离视线，不希望树木遮住街景。',
      signals: [signal('green', 0.2, 0.7), signal('desert', 0.65, 0.65)],
    },
  ]),
  createQuestion('geography', 'horizon-view', 'geography-horizon-view', '你希望日常视线最终落在哪种边界？', [
    {
      label: '海平面',
      description: '视线越过城市后能看到开阔水面，天气变化会从远处海面显现。',
      signals: [signal('coastal', 0.9, 0.85), signal('openness', 0.75, 0.7)],
    },
    {
      label: '近处山脊',
      description: '街道和建筑背后是可见山坡，城市空间有明显围合感。',
      signals: [signal('mountain', 0.9, 0.85), signal('hillTown', 0.55, 0.55)],
    },
    {
      label: '大范围天空和远处地面',
      description: '没有近山或海面遮挡，更愿意看到开阔天空和长距离地平线。',
      signals: [signal('plateau', 0.62, 0.6), signal('openness', 0.85, 0.8)],
    },
  ]),
  createQuestion('geography', 'outdoor-terrain', 'geography-outdoor-terrain', '周末出门活动时，你更喜欢哪种地面条件？', [
    {
      label: '平坦的滨水骑行道',
      description: '路线长、坡度小，可以连续骑行或慢跑，途中一直有水景。',
      signals: [signal('waterfrontLife', 0.8, 0.75), signal('cyclingCulture', 0.8, 0.8)],
    },
    {
      label: '有坡度的山间小径',
      description: '路线会上下起伏，能看到树林、山石和不同高度的视野。',
      signals: [signal('mountain', 0.82, 0.8), signal('hillTown', 0.65, 0.6)],
    },
    {
      label: '穿过湿地的木栈道',
      description: '在浅水、芦苇和湿地之间步行，路线平缓但贴近自然水系。',
      signals: [signal('water', 0.78, 0.7), signal('natureAccess', 0.8, 0.8)],
    },
  ]),
  createQuestion('geography', 'nature-day-trip', 'geography-nature-day-trip', '只有一个半天空闲时，你最想去哪类自然空间？', [
    {
      label: '海边',
      description: '愿意花时间到岸边吹风、吃饭或沿沙滩走动。',
      signals: [signal('coastal', 0.88, 0.85), signal('natureAccess', 0.8, 0.75)],
    },
    {
      label: '湖边或河边',
      description: '更喜欢有树荫、水面和草地的地方，可以坐着休息或骑车。',
      signals: [signal('water', 0.85, 0.8), signal('lake', 0.7, 0.7)],
    },
    {
      label: '山地森林',
      description: '愿意走一段上坡路，用徒步和树林替换城市街景。',
      signals: [signal('mountain', 0.85, 0.85), signal('green', 0.8, 0.75)],
    },
  ]),
  createQuestion('geography', 'varied-landforms', 'geography-varied-landforms', '在同一座城市生活，你希望周边地形有多大变化？', [
    {
      label: '一小时内有海也有山',
      description: '同一个周末可以先去岸边再进山，自然景观切换明显。',
      signals: [signal('coastal', 0.8, 0.75), signal('mountain', 0.82, 0.8)],
    },
    {
      label: '河湖交织、地势平缓',
      description: '水系多、步行轻松，主要变化来自水面、桥梁和湖岸。',
      signals: [signal('lake', 0.8, 0.75), signal('riverDelta', 0.72, 0.7)],
    },
    {
      label: '平坦城市外缘有绿带',
      description: '日常地面平坦，城市边缘有森林、农田或连续公园可以进入。',
      signals: [signal('green', 0.85, 0.8), signal('natureAccess', 0.72, 0.7)],
    },
  ]),
  createQuestion('geography', 'view-enclosure', 'geography-view-enclosure', '如果窗外视野不理想，你能接受到什么程度？', [
    {
      label: '对面就是楼也可以',
      description: '只要室内有自然光，不要求看到树、天空或远处地景。',
      signals: [signal('openness', 0.2, 0.8), signal('natureAccess', 0.2, 0.72)],
    },
    {
      label: '看到街树和一小段天空就够',
      description: '不追求远景，但希望窗外有树冠、屋顶或可辨认的天气变化。',
      signals: [signal('openness', 0.5, 0.65), signal('natureAccess', 0.5, 0.62)],
    },
    {
      label: '希望远山、水面或大片天空',
      description: '愿意住在视野更开的地方，窗外要有足够远的自然轮廓。',
      signals: [signal('openness', 0.9, 0.82), signal('natureAccess', 0.85, 0.8)],
    },
  ]),];
