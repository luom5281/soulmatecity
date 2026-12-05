import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 县级单位专项题：聚焦同省、同地级市内部仍可能明显不同的生活场景。
export const localDistinctionQuestions: Question[] = [
  // 地理与空间肌理：坡地、水岸、田地和对外联系
  createQuestion('geography', 'local-slope-errand', 'local-geo-slope-errand', '每天从住处去中心街区买菜，你更能接受哪种路线？', [
    {
      label: '沿坡道和石阶上下',
      description: '出门就要走高差明显的台阶或斜坡，买菜推车不太轻松。',
      signals: [signal('hillTown', 0.9, 0.85), signal('mountain', 0.76, 0.7)],
    },
    {
      label: '沿河边的平地直走',
      description: '路线基本平坦，经过桥头和沿河店铺，再进入中心街区。',
      signals: [signal('hillTown', 0.16, 0.75), signal('waterfrontLife', 0.72, 0.65)],
    },
    {
      label: '穿过菜地和村口再进街',
      description: '住处靠近田地，最后一段才是连续店铺和农贸市场。',
      signals: [signal('hillTown', 0.34, 0.6), signal('agricultureEconomy', 0.82, 0.72)],
    },
  ]),

  createQuestion('geography', 'local-water-edge', 'local-geo-water-edge', '住处离最近水面只有十分钟，你希望那段水岸是什么样子？', [
    {
      label: '可以下到水边的缓坡石岸',
      description: '岸边有洗菜、洗衣和坐一会儿的地方，水面离日常很近。',
      signals: [signal('waterfrontLife', 0.9, 0.85), signal('water', 0.78, 0.72)],
    },
    {
      label: '有栏杆和步道的防洪堤',
      description: '岸线整齐、亲水但保持距离，雨天和涨水时也更安心。',
      signals: [signal('waterfrontLife', 0.62, 0.7), signal('water', 0.78, 0.72), signal('planningCulture', 0.64, 0.6)],
    },
    {
      label: '芦苇、浅滩和季节性水洼',
      description: '岸边不全铺硬地，水涨水落会改变散步路线和可见的鸟虫。',
      signals: [signal('lake', 0.72, 0.68), signal('natureAccess', 0.82, 0.76), signal('water', 0.76, 0.7)],
    },
  ]),

  createQuestion('geography', 'local-evening-wind', 'local-geo-evening-wind', '夏季傍晚，你希望风从哪个方向进入住处？', [
    {
      label: '带着盐味的风从水面吹来',
      description: '空气略有黏感，衣服晾在室外不容易完全干透。',
      signals: [signal('coastal', 0.92, 0.85), signal('humidity', 0.76, 0.7)],
    },
    {
      label: '穿过河面或湖面的凉风',
      description: '风里有水汽，晚饭后沿桥和岸线走一圈就能感到降温。',
      signals: [signal('waterfrontLife', 0.82, 0.78), signal('lake', 0.66, 0.65)],
    },
    {
      label: '从山坡和林地下来的干爽风',
      description: '风感明显，夜里温度下降较快，窗外能看见近处坡地。',
      signals: [signal('mountain', 0.74, 0.72), signal('humidity', 0.3, 0.72), signal('hillTown', 0.66, 0.64)],
    },
  ]),

  createQuestion('geography', 'local-window-landform', 'local-geo-window-landform', '清晨从住处窗口望出去，你更愿意先看到什么？', [
    {
      label: '贴着山坡的屋顶和树冠',
      description: '房屋顺着地势排列，近处有坡面、台阶和层层屋顶。',
      signals: [signal('hillTown', 0.88, 0.82), signal('mountain', 0.74, 0.72)],
    },
    {
      label: '平整的田地和远处天际线',
      description: '近处是菜地、果园或水田，远处没有明显的山体遮挡。',
      signals: [signal('agricultureEconomy', 0.7, 0.66), signal('openness', 0.8, 0.76), signal('mountain', 0.16, 0.66)],
    },
    {
      label: '水面、岸线和一座桥',
      description: '天气变化先反映在水色和风浪上，日常路线常沿水岸展开。',
      signals: [signal('waterfrontLife', 0.86, 0.8), signal('water', 0.78, 0.72)],
    },
  ]),

  createQuestion('geography', 'local-wet-season-home', 'local-geo-wet-season-home', '雨季连续下几天后，你更愿意住在哪种地形附近？', [
    {
      label: '地势较高的坡地',
      description: '回家要上下坡，但雨后积水退得快，能看见更远的水面。',
      signals: [signal('hillTown', 0.82, 0.78), signal('safety', 0.7, 0.65), signal('water', 0.28, 0.62)],
    },
    {
      label: '河谷旁的平坦街区',
      description: '日常出门省力，雨季要关注水位和低洼路段是否封闭。',
      signals: [signal('water', 0.8, 0.74), signal('riverDelta', 0.72, 0.68), signal('hillTown', 0.2, 0.68)],
    },
    {
      label: '离海不远、受潮位影响',
      description: '风大时能闻到海气，暴雨和涨潮会让部分岸边路线暂停使用。',
      signals: [signal('coastal', 0.84, 0.8), signal('humidity', 0.72, 0.66), signal('waterfrontLife', 0.68, 0.64)],
    },
  ]),

  createQuestion('geography', 'local-edge-land-use', 'local-geo-edge-land-use', '周末沿着县城外缘走，你更愿意经过哪种地方？', [
    {
      label: '连片大棚和果园',
      description: '路边能看到农具、采摘筐和临时摆出的当季农产品。',
      signals: [signal('agricultureEconomy', 0.9, 0.84), signal('green', 0.58, 0.6)],
    },
    {
      label: '厂房、货站和仓库',
      description: '卡车进出频繁，围墙上能看到企业招牌和招工信息。',
      signals: [signal('manufacturingEconomy', 0.84, 0.8), signal('transportHub', 0.7, 0.68)],
    },
    {
      label: '林带、湿地和少人走的小路',
      description: '建筑逐渐变少，路边有鸟叫、野草和通向水边的小径。',
      signals: [signal('natureAccess', 0.86, 0.8), signal('green', 0.8, 0.76)],
    },
  ]),

  createQuestion('geography', 'local-stream-use', 'local-geo-stream-use', '一条穿过县城的小河，你希望它承担什么日常用途？', [
    {
      label: '沿岸洗菜、聊天和纳凉',
      description: '河岸与居民生活贴得很近，傍晚有人搬凳子坐到水边。',
      signals: [signal('waterfrontLife', 0.9, 0.84), signal('communityLife', 0.74, 0.7)],
    },
    {
      label: '两岸做跑步和骑行路线',
      description: '河岸铺连续步道，早晚有人锻炼，桥上桥下都能通行。',
      signals: [signal('waterfrontLife', 0.82, 0.78), signal('cyclingCulture', 0.78, 0.74)],
    },
    {
      label: '尽量保留自然河岸',
      description: '少做硬化，允许草滩和浅水区存在，散步时更接近野外。',
      signals: [signal('natureAccess', 0.86, 0.8), signal('green', 0.76, 0.72)],
    },
  ]),

  // 微气候与季节感
  createQuestion('climate', 'local-hot-night-cooling', 'local-climate-hot-night-cooling', '盛夏夜里，你更愿意靠什么让房间凉下来？', [
    {
      label: '开窗后穿堂风不断',
      description: '夜里仍有些闷，但风能穿过房间，不必整夜关窗开空调。',
      signals: [signal('humidity', 0.56, 0.66), signal('warmth', 0.72, 0.72), signal('hillTown', 0.56, 0.58)],
    },
    {
      label: '山谷夜里明显降温',
      description: '白天热，入夜后要盖薄被，清晨开窗会觉得凉。',
      signals: [signal('hillTown', 0.78, 0.74), signal('seasonality', 0.68, 0.68), signal('warmth', 0.46, 0.68)],
    },
    {
      label: '空调几乎整夜不停',
      description: '湿热持续时间长，关掉空调后很快又闷热，电费和隔热很重要。',
      signals: [signal('humidity', 0.86, 0.8), signal('warmth', 0.9, 0.84)],
    },
  ]),

  createQuestion('climate', 'local-winter-cold-kind', 'local-climate-winter-cold-kind', '冬天起床时，你更能接受哪种冷？', [
    {
      label: '湿冷，衣服不容易干',
      description: '屋外不算极冷，但潮气重，室内也要穿厚衣，晾衣常要几天。',
      signals: [signal('humidity', 0.9, 0.84), signal('warmth', 0.46, 0.7), signal('seasonality', 0.72, 0.68)],
    },
    {
      label: '干冷，脸和手容易裂',
      description: '空气干、晴天多，室内外温差明显，润肤和加湿是常备品。',
      signals: [signal('humidity', 0.2, 0.78), signal('warmth', 0.28, 0.76), signal('seasonality', 0.86, 0.8)],
    },
    {
      label: '很少结冰，屋里屋外都温和',
      description: '冬天以薄外套为主，早晚稍凉，但不会长期阴冷。',
      signals: [signal('warmth', 0.88, 0.82), signal('seasonality', 0.24, 0.76)],
    },
  ]),

  createQuestion('climate', 'local-spring-week', 'local-climate-spring-week', '春天连续一周的天气，你更希望是哪一种？', [
    {
      label: '细雨绵绵，窗台常潮',
      description: '雨不大却持续很久，衣服难干，墙角和水汽需要经常处理。',
      signals: [signal('humidity', 0.9, 0.84), signal('sunshine', 0.34, 0.72), signal('seasonality', 0.64, 0.64)],
    },
    {
      label: '风大干燥，常能晒衣服',
      description: '阳光多、空气干，容易起尘，但出门很少被雨困住。',
      signals: [signal('humidity', 0.24, 0.76), signal('sunshine', 0.82, 0.78), signal('seasonality', 0.7, 0.68)],
    },
    {
      label: '早晚雾重，中午很快放晴',
      description: '清晨能见度低，太阳出来后雾气散开，午后适合户外活动。',
      signals: [signal('humidity', 0.72, 0.7), signal('sunshine', 0.66, 0.68), signal('hillTown', 0.52, 0.56)],
    },
  ]),

  createQuestion('climate', 'local-seasonal-landscape', 'local-climate-seasonal-landscape', '一年里，你更希望街景和周边田野有明显换季吗？', [
    {
      label: '春播秋收，田里颜色变化清楚',
      description: '不同月份能看到播种、生长、收割和晾晒，乡镇节奏随农时变化。',
      signals: [signal('agricultureEconomy', 0.8, 0.74), signal('seasonality', 0.88, 0.84)],
    },
    {
      label: '四季常绿，变化主要来自雨水',
      description: '植被大多常绿，雨季和少雨季的差别比冷热变化更明显。',
      signals: [signal('seasonality', 0.34, 0.72), signal('humidity', 0.8, 0.74), signal('green', 0.76, 0.72)],
    },
    {
      label: '少雨时空气干，景色变灰',
      description: '旱季草木和地面颜色变化明显，水源和遮阴会变得重要。',
      signals: [signal('seasonality', 0.58, 0.66), signal('desert', 0.7, 0.7), signal('humidity', 0.22, 0.72)],
    },
  ]),

  createQuestion('climate', 'local-summer-downpour', 'local-climate-summer-downpour', '夏天傍晚突然下起短时暴雨，你更希望住处附近怎样应对？', [
    {
      label: '雨很快排走，十分钟后还能出门',
      description: '路面只短暂积水，商铺和公交很快恢复，雨后还能继续散步。',
      signals: [signal('humidity', 0.76, 0.7), signal('water', 0.66, 0.64), signal('planningCulture', 0.58, 0.6)],
    },
    {
      label: '雨势不大但会下一整晚',
      description: '空气一直潮湿，衣服和鞋不容易干，夜里能听见连续雨声。',
      signals: [signal('humidity', 0.86, 0.8), signal('seasonality', 0.56, 0.6)],
    },
    {
      label: '几乎不下雨，只是风沙和降温',
      description: '傍晚常起风，雨少但温差明显，出门要注意尘土和保暖。',
      signals: [signal('humidity', 0.2, 0.78), signal('desert', 0.74, 0.72), signal('seasonality', 0.66, 0.64)],
    },
  ]),

  createQuestion('climate', 'local-indoor-winter-air', 'local-climate-indoor-winter-air', '冬天在室内待一整天，你更能接受哪种感受？', [
    {
      label: '需要常开加湿器，否则喉咙干',
      description: '屋子里暖但空气干，木家具和皮肤都能感到缺水。',
      signals: [signal('humidity', 0.2, 0.78), signal('warmth', 0.3, 0.72)],
    },
    {
      label: '墙角返潮，除湿机常开着',
      description: '室内不冷到结冰，但湿气重，柜子和墙角需要经常通风。',
      signals: [signal('humidity', 0.9, 0.84), signal('warmth', 0.56, 0.66)],
    },
    {
      label: '阳光照进来暖，早晚温差大',
      description: '午后室内明亮舒适，清早和夜里要另加衣服或取暖。',
      signals: [signal('sunshine', 0.82, 0.76), signal('seasonality', 0.82, 0.78), signal('warmth', 0.54, 0.64)],
    },
  ]),  // 县城、乡镇与新旧片区的空间差异
  createQuestion('urbanForm', 'local-central-crossroads', 'local-urban-central-crossroads', '周日上午去县城最热闹的办事区域，你希望街道是什么样？', [
    {
      label: '几条旧街在十字口汇合，店铺挤得很近',
      description: '道路不宽，早餐店、五金铺和办事窗口混在连续街面上。',
      signals: [signal('oldTownFabric', 0.84, 0.8), signal('organicStreet', 0.78, 0.74), signal('compactUrban', 0.82, 0.78)],
    },
    {
      label: '一条宽直主路，两边是机关和商场',
      description: '方向清楚、车辆较多，过街要走较远，街区尺度更大。',
      signals: [signal('gridStreet', 0.76, 0.72), signal('modernDistrict', 0.66, 0.66), signal('urbanIntensity', 0.72, 0.7)],
    },
    {
      label: '分散成几个小片区，各有菜店和诊所',
      description: '不必都挤到一个中心，走十分钟就能办完大部分日常小事。',
      signals: [signal('compactUrban', 0.74, 0.72), signal('communityLife', 0.78, 0.74), signal('walkability', 0.76, 0.72)],
    },
  ]),

  createQuestion('urbanForm', 'local-home-old-new', 'local-urban-home-old-new', '同样的通勤距离，你会把家选在哪里？', [
    {
      label: '旧城巷子里，楼下就是早餐摊和修鞋铺',
      description: '房子旧一些、路窄一些，但日常服务都在步行范围内。',
      signals: [signal('oldTownFabric', 0.86, 0.82), signal('walkability', 0.82, 0.78), signal('marketCulture', 0.66, 0.64)],
    },
    {
      label: '新片区的电梯房，店都在综合体里',
      description: '道路宽、住宅新，买菜和吃饭需要进入统一商业空间。',
      signals: [signal('modernDistrict', 0.9, 0.84), signal('compactUrban', 0.28, 0.72), signal('walkability', 0.46, 0.68)],
    },
    {
      label: '靠近镇上的自建房，院子大但去县城要坐车',
      description: '住处安静，有院子和菜地，日常办事依赖班车或电动车。',
      signals: [signal('agricultureEconomy', 0.7, 0.68), signal('quietness', 0.8, 0.76), signal('transit', 0.24, 0.7)],
    },
  ]),

  createQuestion('urbanForm', 'local-market-day', 'local-urban-market-day', '去乡镇赶集那天，你更喜欢怎样逛？', [
    {
      label: '沿一条主街摆满摊，边走边买',
      description: '摊位连续、叫卖声不断，走完整条街就把东西买齐。',
      signals: [signal('marketCulture', 0.9, 0.84), signal('urbanIntensity', 0.62, 0.64), signal('organicStreet', 0.54, 0.58)],
    },
    {
      label: '围绕一个广场分区摆摊，中间能坐下吃东西',
      description: '卖菜、卖衣服和熟食各有位置，逛累了有地方歇脚。',
      signals: [signal('marketCulture', 0.82, 0.78), signal('publicSpace', 0.78, 0.74), signal('gridStreet', 0.48, 0.56)],
    },
    {
      label: '摊子散在几条巷子里，拐弯才发现新东西',
      description: '路线不完全固定，边逛边找，熟悉的摊主藏在不同角落。',
      signals: [signal('organicStreet', 0.86, 0.8), signal('marketCulture', 0.72, 0.72), signal('walkability', 0.68, 0.66)],
    },
  ]),

  createQuestion('urbanForm', 'local-intercity-errand', 'local-urban-intercity-errand', '从住处去邻近大一点的城市办事，你更愿意怎么走？', [
    {
      label: '到县城汽车站坐直达班车',
      description: '候车和换乘集中在一个站里，路上时间固定但班次不算密集。',
      signals: [signal('transportHub', 0.78, 0.74), signal('transit', 0.68, 0.68)],
    },
    {
      label: '先坐公交到铁路站，再换乘火车',
      description: '需要换乘一次，但铁路速度快、班次更稳定。',
      signals: [signal('transit', 0.9, 0.84), signal('transportHub', 0.82, 0.78)],
    },
    {
      label: '骑车或开车到镇上换乘点，再拼车出发',
      description: '先走一段较灵活的路，再和陌生人合乘，时间取决于路况。',
      signals: [signal('transit', 0.46, 0.66), signal('transportHub', 0.36, 0.64), signal('cyclingCulture', 0.56, 0.6)],
    },
  ]),

  createQuestion('urbanForm', 'local-evening-public-space', 'local-urban-evening-public-space', '傍晚想在住处附近活动，你更希望那里是什么空间？', [
    {
      label: '老树下的硬地小广场，能跳舞、下棋和摆摊',
      description: '空间不大，但晚上很快聚起不同年龄的人，声音也比较多。',
      signals: [signal('publicSpace', 0.82, 0.78), signal('communityLife', 0.9, 0.84), signal('urbanIntensity', 0.6, 0.62)],
    },
    {
      label: '有跑道、球场和儿童设施的体育公园',
      description: '活动按功能分开，适合跑步、打球和带孩子消耗体力。',
      signals: [signal('publicSpace', 0.78, 0.74), signal('sportsCulture', 0.82, 0.78), signal('familyFriendly', 0.72, 0.7)],
    },
    {
      label: '沿河或湖边的连续绿道',
      description: '路线长、视野开，适合散步和骑车，也能一直走到城边。',
      signals: [signal('waterfrontLife', 0.82, 0.78), signal('cyclingCulture', 0.75, 0.72), signal('green', 0.78, 0.74)],
    },
  ]),

  createQuestion('urbanForm', 'local-edge-growth-form', 'local-urban-edge-growth-form', '县城向外扩展时，你更愿意看到哪种新空间？', [
    {
      label: '在旧街空隙里补小铺和住房',
      description: '不新开大马路，尽量把闲置地块填满，让原有街道继续有生活。',
      signals: [signal('compactUrban', 0.88, 0.82), signal('oldTownFabric', 0.66, 0.64), signal('walkability', 0.72, 0.7)],
    },
    {
      label: '成片新住宅和宽阔道路',
      description: '街区整齐、房子较新，但店铺分散，出门更依赖车辆。',
      signals: [signal('modernDistrict', 0.9, 0.84), signal('gridStreet', 0.76, 0.72), signal('walkability', 0.3, 0.72)],
    },
    {
      label: '保留菜地和水塘，只在边缘少量修建',
      description: '县城外缘仍能看见农业生产，新的建筑不把原有田地全部盖住。',
      signals: [signal('agricultureEconomy', 0.84, 0.8), signal('green', 0.78, 0.74), signal('compactUrban', 0.22, 0.7)],
    },
  ]),

  // 地方材料、旧建筑与产业景观
  createQuestion('architecture', 'local-house-wall', 'local-arch-house-wall', '走在居民区里，你更愿意看到哪种外墙？', [
    {
      label: '青灰砖、木门和小窗',
      description: '墙面有砖缝和旧门框，街巷尺度不大，材料颜色比较沉稳。',
      signals: [signal('traditionalArchitecture', 0.86, 0.8), signal('oldTownFabric', 0.72, 0.7)],
    },
    {
      label: '浅色瓷砖，阳台外装防盗网',
      description: '住宅较新，外墙颜色明亮，楼下常停着电动车和小汽车。',
      signals: [signal('modernDistrict', 0.68, 0.68), signal('urbanIntensity', 0.62, 0.6)],
    },
    {
      label: '夯土、石块或旧木板，修补痕迹明显',
      description: '墙体材料直接暴露，颜色不完全统一，能看出不同年份的修补。',
      signals: [signal('traditionalArchitecture', 0.78, 0.76), signal('preservationPolicy', 0.72, 0.68)],
    },
  ]),

  createQuestion('architecture', 'local-shopfront-opening', 'local-arch-shopfront-opening', '旧街上一排临街商铺，你更希望门面怎样打开？', [
    {
      label: '可拆木门板，早上逐块打开',
      description: '店门宽、货物直接露到街边，开关门本身就是早市的一部分。',
      signals: [signal('traditionalArchitecture', 0.82, 0.76), signal('marketCulture', 0.68, 0.66)],
    },
    {
      label: '卷帘门和统一样式招牌',
      description: '店面整齐、关上后墙面干净，街道看起来更有管理秩序。',
      signals: [signal('modernDistrict', 0.56, 0.62), signal('planningCulture', 0.62, 0.62)],
    },
    {
      label: '保留旧墙，换成大玻璃窗和咖啡座',
      description: '老建筑的轮廓还在，但室内外视线更通透，门口能坐人。',
      signals: [signal('adaptiveReuse', 0.82, 0.78), signal('cafeCulture', 0.78, 0.74)],
    },
  ]),

  createQuestion('architecture', 'local-industrial-memory', 'local-arch-industrial-memory', '路过一片停产的老厂区，你更愿意它保留什么？', [
    {
      label: '高烟囱、水塔和旧车间外壳',
      description: '建筑尺度大，能看出生产线曾经如何组织，适合做展览或公园。',
      signals: [signal('industrialHeritage', 0.9, 0.84), signal('manufacturingEconomy', 0.72, 0.68)],
    },
    {
      label: '矿车、井架和运输廊道',
      description: '设施直接指向地下开采，重型构件和坡度让场地很难完全平整。',
      signals: [signal('industrialHeritage', 0.82, 0.78), signal('resourceEconomy', 0.85, 0.8)],
    },
    {
      label: '仓库、码头和旧吊机',
      description: '空间靠近水边，保留装卸痕迹后可以改成市场或滨水公共空间。',
      signals: [signal('industrialHeritage', 0.75, 0.72), signal('portEconomy', 0.72, 0.68), signal('adaptiveReuse', 0.78, 0.74)],
    },
  ]),

  createQuestion('architecture', 'local-sacred-place', 'local-arch-sacred-place', '住处附近有一处老宗教场所，你更愿意它以什么方式存在？', [
    {
      label: '香火不断的院落，节庆时很热闹',
      description: '日常有人上香、聊天，节庆时会摆摊、唱戏和招待来客。',
      signals: [signal('religiousHeritage', 0.88, 0.84), signal('festivalCulture', 0.78, 0.74), signal('communityLife', 0.7, 0.68)],
    },
    {
      label: '安静的小礼拜堂，只在固定时间开放',
      description: '建筑体量不大，平日少有人停留，周边更需要安静和秩序。',
      signals: [signal('religiousHeritage', 0.78, 0.74), signal('quietness', 0.72, 0.68)],
    },
    {
      label: '改成民俗展示馆，保留建筑和旧物件',
      description: '原本的仪式空间转为日常参观，能看到旧匾、器物和修缮痕迹。',
      signals: [signal('religiousHeritage', 0.66, 0.66), signal('adaptiveReuse', 0.72, 0.7), signal('museumScene', 0.68, 0.66)],
    },
  ]),

  createQuestion('architecture', 'local-water-building', 'local-arch-water-building', '河岸或湖边建房，你更喜欢哪种形态？', [
    {
      label: '底层架空，房屋挑向水面',
      description: '潮气从下方散走，窗边能直接看到水面和岸线。',
      signals: [signal('waterfrontLife', 0.86, 0.8), signal('traditionalArchitecture', 0.66, 0.64)],
    },
    {
      label: '厚石墙和防洪门，窗户开得较高',
      description: '房子更封闭，雨季更安心，墙上能看到水痕和修补层。',
      signals: [signal('waterfrontLife', 0.72, 0.7), signal('preservationPolicy', 0.66, 0.64), signal('safety', 0.56, 0.58)],
    },
    {
      label: '连续骑楼或外廊，雨天也能沿街走',
      description: '一层退让出有顶通道，店铺和行人可以避开日晒和阵雨。',
      signals: [signal('arcadeArchitecture', 0.88, 0.84), signal('walkability', 0.78, 0.74)],
    },
  ]),

  createQuestion('architecture', 'local-roof-courtyard', 'local-arch-roof-courtyard', '从高处看一片居住区，你更喜欢怎样的屋顶和院落？', [
    {
      label: '坡屋顶层层叠叠，天井藏在里面',
      description: '屋檐高低不一，巷子从屋顶之间穿过，院落不容易从外面看见。',
      signals: [signal('traditionalArchitecture', 0.85, 0.8), signal('hillTown', 0.62, 0.62), signal('organicStreet', 0.6, 0.6)],
    },
    {
      label: '平屋顶连成平台，晾晒和加建都方便',
      description: '屋顶空间被日常使用，楼与楼之间距离更规则，视野较开。',
      signals: [signal('modernDistrict', 0.72, 0.68), signal('urbanIntensity', 0.66, 0.64)],
    },
    {
      label: '院落之间种着树，墙体高低不一',
      description: '绿意从院内冒出来，街道边界不齐，能看出不同年代的扩建。',
      signals: [signal('oldTownFabric', 0.72, 0.7), signal('green', 0.72, 0.7), signal('traditionalArchitecture', 0.64, 0.62)],
    },
  ]),  // 历史层次、宗教遗产与集体记忆
  createQuestion('history', 'local-origin-route', 'local-history-origin-route', '想了解这个县的来历，你更愿意从哪种空间开始走？', [
    {
      label: '旧城门、十字街以及县衙旧址',
      description: '从防御边界走到行政中心，街巷和公共建筑能连成一条线。',
      signals: [signal('heritage', 0.82, 0.78), signal('oldTownFabric', 0.78, 0.74), signal('gridStreet', 0.54, 0.58)],
    },
    {
      label: '河边码头、仓库和商帮旧宅',
      description: '货物怎样上岸、店铺怎样沿河生长，能看出水路贸易留下的秩序。',
      signals: [signal('heritage', 0.8, 0.76), signal('waterfrontLife', 0.72, 0.7), signal('portEconomy', 0.62, 0.62)],
    },
    {
      label: '矿井、铁路支线和工人宿舍',
      description: '矿产开采、运输和工人生活连成一片，是另一种城市形成方式。',
      signals: [signal('heritage', 0.72, 0.7), signal('industrialHeritage', 0.88, 0.82), signal('resourceEconomy', 0.7, 0.66)],
    },
  ]),

  createQuestion('history', 'local-hall-reuse', 'local-history-hall-reuse', '一处旧祠堂或会馆闲置后，你希望它怎样继续使用？', [
    {
      label: '保留戏台，节庆时唱戏和摆席',
      description: '建筑继续承载聚会和仪式，平时也能作为街坊活动场所。',
      signals: [signal('religiousHeritage', 0.72, 0.68), signal('performingArts', 0.78, 0.74), signal('festivalCulture', 0.82, 0.78)],
    },
    {
      label: '做社区图书室和老人活动室',
      description: '不追求游客量，让附近居民每天都能进来读书、下棋和聊天。',
      signals: [signal('adaptiveReuse', 0.78, 0.74), signal('communityLife', 0.86, 0.8)],
    },
    {
      label: '做地方史展馆，平日安静开放',
      description: '用旧建筑讲清本地人物、行业和街道变化，日常人流较少。',
      signals: [signal('museumScene', 0.78, 0.74), signal('heritage', 0.82, 0.78)],
    },
  ]),

  createQuestion('history', 'local-waterfront-layers', 'local-history-waterfront-layers', '县城河边同时有旧码头和新住宅，你更愿意怎样处理？', [
    {
      label: '修步道，保留吊机和仓库轮廓',
      description: '新旧并置，散步时还能认出过去装卸货物的位置。',
      signals: [signal('industrialHeritage', 0.78, 0.74), signal('waterfrontLife', 0.82, 0.78), signal('adaptiveReuse', 0.72, 0.7)],
    },
    {
      label: '拆掉旧设施，做整齐的亲水平台',
      description: '岸线更统一、视野更开，旧工业痕迹只留少量说明牌。',
      signals: [signal('modernDistrict', 0.76, 0.72), signal('waterfrontLife', 0.62, 0.64), signal('planningCulture', 0.68, 0.66)],
    },
    {
      label: '保留低矮旧屋和小码头，继续做菜市和茶摊',
      description: '岸边仍以居民日常为主，游客和居民共享同一段水岸。',
      signals: [signal('oldTownFabric', 0.78, 0.74), signal('marketCulture', 0.8, 0.76), signal('waterfrontLife', 0.72, 0.7)],
    },
  ]),

  createQuestion('history', 'local-memory-story', 'local-history-memory-story', '县里的公共展馆要讲一段本地往事，你更愿意先看哪类故事？', [
    {
      label: '几代人治水、修路和抗灾',
      description: '通过堤坝、桥、旧地图和居民口述，理解日常生活如何被水系改变。',
      signals: [signal('water', 0.76, 0.7), signal('communityLife', 0.78, 0.74), signal('strongIdentity', 0.7, 0.68)],
    },
    {
      label: '工厂投产、采矿和第一代工人的生活',
      description: '从招工、宿舍、食堂和通勤，看到产业怎样塑造一个聚落。',
      signals: [signal('industrialHeritage', 0.86, 0.8), signal('manufacturingEconomy', 0.74, 0.7), signal('strongIdentity', 0.7, 0.68)],
    },
    {
      label: '移民迁徙、方言和不同村落如何相处',
      description: '通过家谱、口音、饮食和节庆，理解人口混合形成的社区。',
      signals: [signal('diversity', 0.84, 0.78), signal('openness', 0.78, 0.74), signal('strongIdentity', 0.68, 0.66)],
    },
  ]),

  createQuestion('history', 'local-defense-trace', 'local-history-defense-trace', '散步时遇到一段旧城墙、寨门或地道，你更希望它怎样被说明？', [
    {
      label: '讲清防守范围和街巷如何长出来',
      description: '把墙体、道路和旧入口连起来看，理解聚落为何停在这里。',
      signals: [signal('heritage', 0.82, 0.78), signal('oldTownFabric', 0.72, 0.7)],
    },
    {
      label: '保留触摸得到的砖石、台阶和暗门',
      description: '少做包装，让人能靠近观察材料、厚度和修补痕迹。',
      signals: [signal('heritage', 0.78, 0.74), signal('preservationPolicy', 0.8, 0.76)],
    },
    {
      label: '做成夜游路线，配合灯光和讲解',
      description: '晚上沿旧边界走一圈，通过投影、讲解和临时演出理解历史。',
      signals: [signal('heritage', 0.66, 0.64), signal('tourismEconomy', 0.72, 0.68), signal('nightlife', 0.66, 0.64)],
    },
  ]),

  createQuestion('history', 'local-sacred-route', 'local-history-sacred-route', '半天时间看本地宗教遗存，你更愿意怎样安排？', [
    {
      label: '沿旧街看小庙、老宅和香火铺',
      description: '宗教空间和日常商业挨在一起，走路就能串起几处小院落。',
      signals: [signal('religiousHeritage', 0.85, 0.8), signal('oldTownFabric', 0.7, 0.68)],
    },
    {
      label: '去山脚或坡上的一组院落，顺便走山路',
      description: '建筑分散在地形中，路上能看到树、石阶和不同高度的视野。',
      signals: [signal('religiousHeritage', 0.75, 0.72), signal('mountain', 0.68, 0.66), signal('natureAccess', 0.66, 0.64)],
    },
    {
      label: '看一座仍在使用的礼拜场所，了解日常仪式',
      description: '重点不是建筑年代，而是固定时间的聚会、音乐和社区关系。',
      signals: [signal('religiousHeritage', 0.8, 0.76), signal('communityLife', 0.7, 0.68), signal('diversity', 0.66, 0.64)],
    },
  ]),

  // 节庆、表演、展馆与地方文化表达
  createQuestion('culture', 'local-festival-scene', 'local-culture-festival-scene', '一年一次的本地节庆，你更愿意参加哪种场面？', [
    {
      label: '沿河放灯、看船和吃路边摊',
      description: '人群集中在桥头和水岸，晚上有灯光、摊档和临时表演。',
      signals: [signal('festivalCulture', 0.82, 0.78), signal('water', 0.72, 0.68), signal('nightMarketCulture', 0.72, 0.7)],
    },
    {
      label: '上山赶会，庙前看戏和吃席',
      description: '节庆与山路、宗教空间连在一起，许多家庭会走亲访友。',
      signals: [signal('festivalCulture', 0.86, 0.8), signal('religiousHeritage', 0.68, 0.66), signal('mountain', 0.62, 0.62)],
    },
    {
      label: '秋收后摆出谷物和瓜果，做市集评比',
      description: '节庆围绕农时和物产展开，周边农户会把当季收成带到县城。',
      signals: [signal('festivalCulture', 0.78, 0.74), signal('agricultureEconomy', 0.82, 0.78), signal('marketCulture', 0.75, 0.72)],
    },
  ]),

  createQuestion('culture', 'local-stage-ticket', 'local-culture-stage-ticket', '县城文化馆晚上有演出，你更愿意买哪种票？', [
    {
      label: '地方戏、木偶或说唱专场',
      description: '唱腔和方言占主导，观众里有不少熟面孔和老年戏迷。',
      signals: [signal('performingArts', 0.86, 0.8), signal('heritage', 0.66, 0.64)],
    },
    {
      label: '本地乐队、合唱和青年舞蹈',
      description: '演员以本地年轻人为主，节目混合原创作品和流行改编。',
      signals: [signal('performingArts', 0.78, 0.74), signal('indieCulture', 0.72, 0.7)],
    },
    {
      label: '露天电影和社区文艺汇演',
      description: '场地在广场或院子里，节目不售票，邻里可以随意进出。',
      signals: [signal('communityLife', 0.82, 0.78), signal('performingArts', 0.62, 0.62), signal('publicSpace', 0.7, 0.68)],
    },
  ]),

  createQuestion('culture', 'local-small-museum', 'local-culture-small-museum', '县里要建一座小展馆，你更愿意常去哪种？', [
    {
      label: '讲本地河流、山地和物种',
      description: '用标本、地图和模型解释水从哪里来、山上有什么、四季怎样变化。',
      signals: [signal('museumScene', 0.72, 0.7), signal('natureAccess', 0.75, 0.72), signal('water', 0.62, 0.62)],
    },
    {
      label: '讲工厂、手艺和产品怎么做出来',
      description: '展出旧机器、工序、劳保用品和本地工人用过的东西。',
      signals: [signal('museumScene', 0.72, 0.7), signal('industrialHeritage', 0.82, 0.78), signal('manufacturingEconomy', 0.68, 0.66)],
    },
    {
      label: '讲移民、方言和节庆器物',
      description: '通过录音、家谱、服饰和节庆用品，呈现不同人群怎样一起生活。',
      signals: [signal('museumScene', 0.75, 0.72), signal('diversity', 0.72, 0.7), signal('festivalCulture', 0.66, 0.64)],
    },
  ]),

  createQuestion('culture', 'local-old-depot-reuse', 'local-culture-old-depot-reuse', '旧粮站或供销社空下来后，你希望它变成什么？', [
    {
      label: '手工作坊、旧书摊和小剧场',
      description: '空间被分成小单元，周末有展览、手作课和演出。',
      signals: [signal('creativity', 0.82, 0.78), signal('adaptiveReuse', 0.8, 0.76), signal('indieCulture', 0.75, 0.72)],
    },
    {
      label: '本地菜市场和小吃档',
      description: '继续服务日常吃饭和买菜，保留旧建筑的宽屋顶和大空间。',
      signals: [signal('marketCulture', 0.85, 0.8), signal('food', 0.78, 0.74), signal('communityLife', 0.7, 0.68)],
    },
    {
      label: '青年共享工作间和咖啡店',
      description: '给远程工作、小团队和返乡青年提供座位，楼下可以会面和吃饭。',
      signals: [signal('cafeCulture', 0.82, 0.78), signal('techEconomy', 0.62, 0.62), signal('creativity', 0.72, 0.7)],
    },
  ]),

  createQuestion('culture', 'local-evening-seat', 'local-culture-evening-seat', '工作日晚上八点，你更愿意去哪里坐一会儿？', [
    {
      label: '老茶馆听人聊天、听说书',
      description: '茶水便宜、座位固定，熟客多，时间过得很慢。',
      signals: [signal('teaCulture', 0.9, 0.84), signal('slowPace', 0.78, 0.74)],
    },
    {
      label: '广场看露天电影或社区演出',
      description: '不需要买票，带上椅子就能加入，孩子和老人都在场。',
      signals: [signal('publicSpace', 0.75, 0.72), signal('communityLife', 0.82, 0.78), signal('nightlife', 0.62, 0.62)],
    },
    {
      label: '小酒馆或音乐现场看演出',
      description: '声音更响、结束更晚，观众以年轻人和外地来客为主。',
      signals: [signal('nightlife', 0.86, 0.8), signal('indieCulture', 0.8, 0.76)],
    },
  ]),

  createQuestion('culture', 'local-food-street-mix', 'local-culture-food-street-mix', '县城新开一条吃饭的街，你更愿意看到什么组合？', [
    {
      label: '几家做了很多年的本地小吃',
      description: '菜品稳定、做法固定，老板和常客彼此认识。',
      signals: [signal('food', 0.86, 0.8), signal('strongIdentity', 0.68, 0.66)],
    },
    {
      label: '外地人带来的面馆、烧烤和香料店',
      description: '口味明显不同，晚上更热闹，也能听到多种口音。',
      signals: [signal('diversity', 0.82, 0.78), signal('food', 0.75, 0.72), signal('openness', 0.7, 0.68)],
    },
    {
      label: '返乡青年做的融合菜和咖啡',
      description: '把本地食材放进新做法，店面更小，营业时间更灵活。',
      signals: [signal('creativity', 0.78, 0.74), signal('cafeCulture', 0.72, 0.7), signal('diversity', 0.65, 0.64)],
    },
  ]),  // 工业园区、矿区、农业、码头、旅游与大学城
  createQuestion('economy', 'local-morning-rhythm', 'local-economy-morning-rhythm', '早上七点半，你更希望住处附近是什么声音？', [
    {
      label: '工厂班车和换班人群',
      description: '路口有人等车、买早餐，固定时段的上班人流很明显。',
      signals: [signal('manufacturingEconomy', 0.9, 0.84), signal('opportunity', 0.72, 0.7)],
    },
    {
      label: '早餐摊、送孩子和开店门',
      description: '街面以生活服务为主，熟人打招呼，节奏不急。',
      signals: [signal('marketCulture', 0.72, 0.68), signal('communityLife', 0.8, 0.76), signal('familyFriendly', 0.68, 0.66)],
    },
    {
      label: '货车进出物流园或批发市场',
      description: '大型车辆频繁，装卸和交易从清早开始，周边道路更繁忙。',
      signals: [signal('transportHub', 0.82, 0.78), signal('marketCulture', 0.7, 0.68), signal('manufacturingEconomy', 0.6, 0.62)],
    },
  ]),

  createQuestion('economy', 'local-resource-landscape', 'local-economy-resource-landscape', '县城外有一处采矿或能源产业，你更愿意它呈现哪种状态？', [
    {
      label: '仍在生产，路上常有重型车辆',
      description: '产业提供稳定工作，但扬尘、噪音和道路磨损也更明显。',
      signals: [signal('resourceEconomy', 0.92, 0.86), signal('manufacturingEconomy', 0.68, 0.66)],
    },
    {
      label: '停产改造，留下井架和工业展馆',
      description: '生产功能退出，重型设备被保留下来讲述过去的劳动生活。',
      signals: [signal('resourceEconomy', 0.68, 0.66), signal('industrialHeritage', 0.86, 0.8)],
    },
    {
      label: '复绿成公园，但保留少量设备作提示',
      description: '坡面和植被逐步恢复，散步时还能认出原来的产业痕迹。',
      signals: [signal('resourceEconomy', 0.5, 0.6), signal('greenGovernance', 0.82, 0.76), signal('natureAccess', 0.72, 0.7)],
    },
  ]),

  createQuestion('economy', 'local-market-produce', 'local-economy-market-produce', '清晨去菜市场，你更愿意看到哪些货从附近地里来？', [
    {
      label: '当季蔬菜、鸡蛋和豆腐',
      description: '摊位按季节换菜，很多货来自附近村庄和小作坊。',
      signals: [signal('agricultureEconomy', 0.86, 0.8), signal('marketCulture', 0.78, 0.74)],
    },
    {
      label: '水果、茶叶或药材成筐摆开',
      description: '交易带有明显产地特征，摊主会讲采摘、晾晒和保存方法。',
      signals: [signal('agricultureEconomy', 0.82, 0.78), signal('marketCulture', 0.72, 0.7), signal('teaCulture', 0.6, 0.62)],
    },
    {
      label: '水产、河鲜和冰鲜摊',
      description: '清晨最热闹的是水产区，地面湿滑，餐馆会来批量采购。',
      signals: [signal('water', 0.72, 0.68), signal('agricultureEconomy', 0.58, 0.62), signal('food', 0.75, 0.72)],
    },
  ]),

  createQuestion('economy', 'local-docks-work', 'local-economy-docks-work', '靠水的县城有一片码头和仓储区，你更希望它怎样运转？', [
    {
      label: '渔船早出晚归，岸边有鱼市',
      description: '交易和餐饮贴着岸线，清晨最忙，午后逐渐安静。',
      signals: [signal('portEconomy', 0.88, 0.82), signal('waterfrontLife', 0.82, 0.78), signal('marketCulture', 0.7, 0.68)],
    },
    {
      label: '货船和卡车昼夜装卸',
      description: '仓储、加工和运输岗位集中，道路和岸线都服务大宗货物。',
      signals: [signal('portEconomy', 0.9, 0.84), signal('transportHub', 0.78, 0.74), signal('manufacturingEconomy', 0.66, 0.64)],
    },
    {
      label: '旧码头改成游船和滨水商业',
      description: '观光、餐饮和散步取代部分装卸，岸边更整洁但游客更多。',
      signals: [signal('portEconomy', 0.66, 0.64), signal('tourismEconomy', 0.75, 0.72), signal('adaptiveReuse', 0.7, 0.68)],
    },
  ]),

  createQuestion('economy', 'local-tourist-season', 'local-economy-tourist-season', '旅游旺季到来时，你更能接受哪种日常变化？', [
    {
      label: '旧街住满游客，晚上也热闹',
      description: '餐饮和住宿把营业时间拉长，居民与游客共享同一条街。',
      signals: [signal('tourismEconomy', 0.9, 0.84), signal('nightlife', 0.72, 0.7), signal('urbanIntensity', 0.75, 0.72)],
    },
    {
      label: '景区外停车和排队变多，居民照常生活',
      description: '游客集中在少数入口，本地人的买菜、上学和通勤路线基本不变。',
      signals: [signal('tourismEconomy', 0.72, 0.7), signal('urbanIntensity', 0.65, 0.64), signal('planningCulture', 0.6, 0.62)],
    },
    {
      label: '人流分散到周边村落，本地市场也多做生意',
      description: '民宿、农家餐和土特产摊点增加，收益分散到更多家庭。',
      signals: [signal('tourismEconomy', 0.76, 0.72), signal('agricultureEconomy', 0.6, 0.62), signal('marketCulture', 0.7, 0.68)],
    },
  ]),

  createQuestion('economy', 'local-university-edge', 'local-economy-university-edge', '大学城就在县城边上，你更希望它带来什么？', [
    {
      label: '学生街、便宜餐馆和书店',
      description: '消费不高、店铺密集，晚上和周末有明显的年轻人活动。',
      signals: [signal('universityCity', 0.9, 0.84), signal('cafeCulture', 0.68, 0.66), signal('marketCulture', 0.65, 0.64)],
    },
    {
      label: '实验室、创业园和年轻技术公司',
      description: '校园与企业联系紧密，毕业生更容易在本地找到专业工作。',
      signals: [signal('universityCity', 0.82, 0.78), signal('techEconomy', 0.86, 0.8), signal('opportunity', 0.72, 0.7)],
    },
    {
      label: '校园球场、讲座和周末公开活动',
      description: '学校设施部分向居民开放，社区能使用场地和参加公共课程。',
      signals: [signal('universityCity', 0.86, 0.8), signal('publicSpace', 0.72, 0.7), signal('sportsCulture', 0.66, 0.64)],
    },
  ]),

  createQuestion('economy', 'local-industrial-edge', 'local-economy-industrial-edge', '去县城边缘办事，你更愿意经过哪种产业区？', [
    {
      label: '批发市场、仓库和进出货车',
      description: '交易、装卸和配送集中，街边能看到大量商品和搬运工。',
      signals: [signal('marketCulture', 0.82, 0.78), signal('transportHub', 0.8, 0.76)],
    },
    {
      label: '连片厂房和产业园门口',
      description: '企业招牌、招工栏和员工班车形成固定的上班景观。',
      signals: [signal('manufacturingEconomy', 0.88, 0.82), signal('opportunity', 0.7, 0.68)],
    },
    {
      label: '果园、养殖场和农机修理铺',
      description: '生产与土地直接相连，路上有运输农产品的车辆和临时收购点。',
      signals: [signal('agricultureEconomy', 0.86, 0.8), signal('marketCulture', 0.6, 0.62)],
    },
  ]),

  // 早餐、市场、夜生活与日常出行
  createQuestion('dailyLife', 'local-breakfast-standing', 'local-daily-breakfast-standing', '工作日早上赶时间，你更愿意怎么吃早餐？', [
    {
      label: '在路边摊位站着吃一碗热食',
      description: '店门口摆几张矮桌，熟客来得快、吃完就走。',
      signals: [signal('breakfastCulture', 0.9, 0.84), signal('food', 0.72, 0.7), signal('marketCulture', 0.65, 0.64)],
    },
    {
      label: '买了包子、饼或豆浆边走边吃',
      description: '早餐可以拿在手里，沿路解决，不必专门坐下。',
      signals: [signal('breakfastCulture', 0.82, 0.78), signal('walkability', 0.7, 0.68), signal('marketCulture', 0.62, 0.62)],
    },
    {
      label: '在咖啡店坐下吃面包和蛋',
      description: '店内安静、有座位和插座，早餐时间也会顺便处理消息。',
      signals: [signal('cafeCulture', 0.85, 0.8), signal('breakfastCulture', 0.55, 0.62), signal('slowPace', 0.68, 0.66)],
    },
  ]),

  createQuestion('dailyLife', 'local-market-time', 'local-daily-market-time', '家里当天要买菜做饭，你更愿意什么时候出门？', [
    {
      label: '清早去菜市场，挑最新鲜的',
      description: '市场刚开门，摊主在摆货，早餐摊和卖菜摊挨在一起。',
      signals: [signal('marketCulture', 0.88, 0.82), signal('breakfastCulture', 0.55, 0.6), signal('food', 0.72, 0.7)],
    },
    {
      label: '傍晚下班顺路买，顺便吃夜宵',
      description: '菜场和夜市接上，买完菜还能吃点东西再回家。',
      signals: [signal('marketCulture', 0.75, 0.72), signal('nightMarketCulture', 0.82, 0.78)],
    },
    {
      label: '周末一次买齐，平时靠超市和团购',
      description: '平时按清单补货，只有周末才专门去大市场挑选。',
      signals: [signal('marketCulture', 0.4, 0.66), signal('urbanIntensity', 0.55, 0.6)],
    },
  ]),

  createQuestion('dailyLife', 'local-afternoon-tea', 'local-daily-afternoon-tea', '工作日下午有点空，你会怎样消磨两小时？', [
    {
      label: '去茶馆坐着续水聊天',
      description: '不赶时间，几个人围着一壶茶，边聊边看街上的人。',
      signals: [signal('teaCulture', 0.9, 0.84), signal('slowPace', 0.82, 0.78)],
    },
    {
      label: '沿街逛店铺和菜市场',
      description: '没有明确目的地，看到什么买什么，顺便和摊主说几句话。',
      signals: [signal('marketCulture', 0.75, 0.72), signal('urbanIntensity', 0.65, 0.64)],
    },
    {
      label: '去公园、河边或山脚走一段',
      description: '想离开店铺和马路，在树荫、水边或坡道上走一圈。',
      signals: [signal('natureAccess', 0.82, 0.78), signal('walkability', 0.7, 0.68)],
    },
  ]),

  createQuestion('dailyLife', 'local-nearby-trip', 'local-daily-nearby-trip', '周末只想去附近转转，你更愿意怎么出行？', [
    {
      label: '骑电动车穿过几个街区',
      description: '路线灵活，能随时停下买东西，雨天和远距离不太方便。',
      signals: [signal('cyclingCulture', 0.78, 0.74), signal('compactUrban', 0.68, 0.66)],
    },
    {
      label: '坐公交去县城另一头',
      description: '不必认路，班次固定，但等车和绕行会占掉一些时间。',
      signals: [signal('transit', 0.78, 0.74), signal('urbanIntensity', 0.55, 0.6)],
    },
    {
      label: '走路把附近巷子和市场逛完',
      description: '距离不远，边走边看，遇到想进的店就转一圈。',
      signals: [signal('walkability', 0.88, 0.82), signal('marketCulture', 0.68, 0.66)],
    },
  ]),

  createQuestion('dailyLife', 'local-family-sunday', 'local-daily-family-sunday', '周日下午和家人一起出门，你更愿意去哪里？', [
    {
      label: '亲戚家或村里院子，吃饭聊天',
      description: '路程可能稍远，但空间宽松，孩子能在院子里活动。',
      signals: [signal('communityLife', 0.82, 0.78), signal('agricultureEconomy', 0.58, 0.6), signal('slowPace', 0.72, 0.7)],
    },
    {
      label: '商场、电影院和儿童游乐场',
      description: '活动集中在室内，吃饭、购物和娱乐可以一次完成。',
      signals: [signal('urbanIntensity', 0.82, 0.78), signal('familyFriendly', 0.78, 0.74)],
    },
    {
      label: '河边、湖边或山脚的步道',
      description: '主要时间在户外，带水和零食，走累了找阴凉处坐。',
      signals: [signal('natureAccess', 0.85, 0.8), signal('waterfrontLife', 0.65, 0.64)],
    },
  ]),

  createQuestion('dailyLife', 'local-shared-meal', 'local-daily-shared-meal', '和一群熟人吃饭，你更习惯哪种场面？', [
    {
      label: '圆桌点菜，大家从同一盘里夹',
      description: '菜放在中间，边吃边添，聊天和敬酒会让一顿饭持续较久。',
      signals: [signal('food', 0.85, 0.8), signal('communityLife', 0.75, 0.72)],
    },
    {
      label: '一人一份，吃完各自有安排',
      description: '点餐和结账更简单，吃饭时间短，之后可以各自行动。',
      signals: [signal('food', 0.55, 0.62), signal('openness', 0.65, 0.64), signal('slowPace', 0.34, 0.62)],
    },
    {
      label: '沿街买几样小吃，边走边吃',
      description: '不固定座位，边逛边尝，遇到想吃的就停下来。',
      signals: [signal('food', 0.75, 0.72), signal('marketCulture', 0.8, 0.76), signal('nightMarketCulture', 0.7, 0.68)],
    },
  ]),  // 方言、移民、邻里与公共生活
  createQuestion('society', 'local-dialect-market', 'local-society-dialect-market', '在县城菜市场问价，你更希望听到怎样的语言环境？', [
    {
      label: '本地话为主，听不懂也能比划',
      description: '摊主和顾客多用方言，口音和地方称呼构成很明显的日常边界。',
      signals: [signal('diversity', 0.34, 0.68), signal('strongIdentity', 0.78, 0.74), signal('communityLife', 0.72, 0.7)],
    },
    {
      label: '普通话和本地话混着说',
      description: '摊主会看人切换语言，外地来的顾客也能顺利交流。',
      signals: [signal('diversity', 0.65, 0.68), signal('openness', 0.72, 0.7)],
    },
    {
      label: '南来北往的口音很多',
      description: '市场里能听到多种方言，商品和吃法也来自不同地方。',
      signals: [signal('diversity', 0.9, 0.84), signal('openness', 0.85, 0.8)],
    },
  ]),

  createQuestion('society', 'local-newcomer-neighbor', 'local-society-newcomer-neighbor', '新搬来时，邻居通常怎么对待你，会让你更舒服？', [
    {
      label: '直接招呼你吃饭、借工具',
      description: '很快知道附近哪里买菜、哪里修东西，私人空间也会被主动关心。',
      signals: [signal('communityLife', 0.9, 0.84), signal('openness', 0.78, 0.74)],
    },
    {
      label: '见面点头，平时互不打扰',
      description: '邻里礼貌但保持距离，遇到问题再具体沟通。',
      signals: [signal('communityLife', 0.45, 0.68), signal('quietness', 0.72, 0.7)],
    },
    {
      label: '社区组织一次介绍活动',
      description: '通过公开活动认识人，既有人情味，也不会直接进入彼此家门。',
      signals: [signal('communityLife', 0.82, 0.78), signal('openness', 0.75, 0.72)],
    },
  ]),

  createQuestion('society', 'local-religious-neighbor', 'local-society-religious-neighbor', '邻居家要办传统仪式或宗教节庆，你更希望社区怎样相处？', [
    {
      label: '一起去帮忙、吃席和看热闹',
      description: '仪式与社区互助结合，街坊会参与准备、接待和收拾。',
      signals: [signal('communityLife', 0.85, 0.8), signal('religiousHeritage', 0.75, 0.72), signal('festivalCulture', 0.8, 0.76)],
    },
    {
      label: '送一份心意，按自己的节奏参与',
      description: '知道仪式的重要性，但更希望生活边界清楚、互不打扰。',
      signals: [signal('diversity', 0.72, 0.7), signal('quietness', 0.68, 0.66)],
    },
    {
      label: '社区提前说明流程，避免误会',
      description: '通过公告、志愿者或邻里沟通，让参与者与非参与者都清楚安排。',
      signals: [signal('diversity', 0.8, 0.76), signal('openness', 0.75, 0.72), signal('communityLife', 0.65, 0.66)],
    },
  ]),

  createQuestion('society', 'local-migrant-dorm', 'local-society-migrant-dorm', '工业园区附近住着不少外来务工者，你更愿意看到怎样的社区？', [
    {
      label: '工厂宿舍、夜宵摊和同乡店集中',
      description: '下班后街面很热闹，能吃到不同地方的口味，人员流动也较快。',
      signals: [signal('diversity', 0.75, 0.72), signal('nightMarketCulture', 0.78, 0.74), signal('manufacturingEconomy', 0.7, 0.68)],
    },
    {
      label: '本地人和外来家庭混住，孩子一起上学',
      description: '学校、市场和公交对所有人共享，社区需要更多融合服务。',
      signals: [signal('diversity', 0.88, 0.82), signal('familyFriendly', 0.72, 0.7), signal('openness', 0.8, 0.76)],
    },
    {
      label: '分开住，但公共市场和服务共享',
      description: '居住区边界清楚，减少日常摩擦，但公共服务仍能共用。',
      signals: [signal('diversity', 0.55, 0.66), signal('marketCulture', 0.65, 0.64)],
    },
  ]),

  createQuestion('society', 'local-square-night', 'local-society-square-night', '晚上经过公共广场，你更希望看到什么？', [
    {
      label: '音响、广场舞和围观的人',
      description: '音乐和人群占据中心，很多居民把这里当作固定社交场所。',
      signals: [signal('communityLife', 0.9, 0.84), signal('publicSpace', 0.8, 0.76), signal('nightlife', 0.7, 0.68)],
    },
    {
      label: '有人下棋、散步和带孩子',
      description: '活动分散、声音不大，长椅和树荫比舞台更重要。',
      signals: [signal('communityLife', 0.75, 0.72), signal('familyFriendly', 0.78, 0.74), signal('quietness', 0.55, 0.62)],
    },
    {
      label: '摊贩、表演和临时集市',
      description: '晚上出现小吃、玩具和临时演出，广场像一条露天商业街。',
      signals: [signal('marketCulture', 0.82, 0.78), signal('nightMarketCulture', 0.85, 0.8), signal('publicSpace', 0.7, 0.68)],
    },
  ]),

  createQuestion('society', 'local-night-route', 'local-society-night-route', '夜里从车站走回住处，你更希望路上具备什么？', [
    {
      label: '沿街店铺还开着，有人走动',
      description: '街上不空，路灯下有吃饭和买东西的人，回来不会太冷清。',
      signals: [signal('safety', 0.72, 0.7), signal('urbanIntensity', 0.65, 0.64), signal('nightlife', 0.62, 0.62)],
    },
    {
      label: '路灯亮、路直、能看见门卫',
      description: '路线短而清楚，照明和值守让人更容易判断安全。',
      signals: [signal('safety', 0.86, 0.8), signal('walkability', 0.7, 0.68)],
    },
    {
      label: '路不长，熟人会顺路带你一段',
      description: '靠邻里和熟人网络减少独自走夜路的距离。',
      signals: [signal('communityLife', 0.8, 0.76), signal('safety', 0.65, 0.66), signal('slowPace', 0.55, 0.6)],
    },
  ]),

  // 旧街更新、防洪、摊贩与公共服务
  createQuestion('governance', 'local-old-district-order', 'local-governance-old-district-order', '旧街区要改善排水和住房，你更支持哪种顺序？', [
    {
      label: '先修地下管网和路面，再谈开发',
      description: '先解决积水、污水和通行问题，商业和住宅更新往后放。',
      signals: [signal('planningCulture', 0.86, 0.8), signal('preservationPolicy', 0.65, 0.64), signal('greenGovernance', 0.62, 0.62)],
    },
    {
      label: '保留街巷尺度，逐步修屋顶和立面',
      description: '不整体搬迁，按房屋实际损坏程度逐户修缮。',
      signals: [signal('preservationPolicy', 0.9, 0.84), signal('oldTownFabric', 0.75, 0.72)],
    },
    {
      label: '整体搬到新片区，旧地重新规划',
      description: '通过搬迁一次解决基础设施和住房，但原有邻里关系会改变。',
      signals: [signal('modernDistrict', 0.82, 0.78), signal('planningCulture', 0.7, 0.68), signal('oldTownFabric', 0.2, 0.68)],
    },
  ]),

  createQuestion('governance', 'local-flood-control', 'local-governance-flood-control', '河边一段经常积水，你更支持哪种治理？', [
    {
      label: '加高堤坝，保证水快速排走',
      description: '优先保护现有建筑和道路，让洪水尽快离开居民区。',
      signals: [signal('water', 0.78, 0.72), signal('planningCulture', 0.78, 0.74), signal('safety', 0.65, 0.64)],
    },
    {
      label: '退出一段岸线做湿地和蓄水区',
      description: '让水有地方停，平时是公园，暴雨时承担蓄水和净化功能。',
      signals: [signal('greenGovernance', 0.9, 0.84), signal('water', 0.82, 0.78), signal('natureAccess', 0.75, 0.72)],
    },
    {
      label: '保留河道弯曲，修可淹的公园和步道',
      description: '允许部分设施在涨水时被淹，降低硬质堤岸对河道的束缚。',
      signals: [signal('greenGovernance', 0.78, 0.74), signal('waterfrontLife', 0.72, 0.7), signal('planningCulture', 0.68, 0.66)],
    },
  ]),

  createQuestion('governance', 'local-street-vendors', 'local-governance-street-vendors', '县城主街摊贩和车辆经常混在一起，你更支持怎么管？', [
    {
      label: '划固定时段和街区，让摊贩集中经营',
      description: '允许早市或夜市存在，但把摊位、车辆和行人分开。',
      signals: [signal('marketCulture', 0.85, 0.8), signal('planningCulture', 0.75, 0.72), signal('communityLife', 0.62, 0.62)],
    },
    {
      label: '严格清空主街，把摊贩迁进市场',
      description: '优先保证车辆和行人通行，把交易集中到室内或专门场地。',
      signals: [signal('planningCulture', 0.82, 0.78), signal('marketCulture', 0.55, 0.62), signal('gridStreet', 0.45, 0.58)],
    },
    {
      label: '允许沿街店把桌椅和货架摆到门前，但留出通道',
      description: '保留街面商业的灵活性，同时给行人和推车留出固定宽度。',
      signals: [signal('marketCulture', 0.78, 0.74), signal('walkability', 0.68, 0.66), signal('communityLife', 0.7, 0.68)],
    },
  ]),

  createQuestion('governance', 'local-outskirts-land', 'local-governance-outskirts-land', '县城周边还有菜地和空地，你更支持怎样利用？', [
    {
      label: '保留农田，只做少量修补和公共设施',
      description: '优先保住生产和生态空间，新增设施沿已有道路布置。',
      signals: [signal('agricultureEconomy', 0.9, 0.84), signal('greenGovernance', 0.75, 0.72), signal('compactUrban', 0.25, 0.68)],
    },
    {
      label: '成片建产业园和道路，吸引企业',
      description: '用土地和交通条件换取投资、就业和人口增长。',
      signals: [signal('manufacturingEconomy', 0.88, 0.82), signal('opportunity', 0.78, 0.74), signal('planningCulture', 0.6, 0.62)],
    },
    {
      label: '在现有街区内加密住房和店铺',
      description: '少占外围土地，优先把闲置地块和低层建筑利用起来。',
      signals: [signal('compactUrban', 0.88, 0.82), signal('planningCulture', 0.72, 0.7), signal('walkability', 0.7, 0.68)],
    },
  ]),

  createQuestion('governance', 'local-service-layout', 'local-governance-service-layout', '县里要安排医院、学校和文化馆，你更支持哪种布局？', [
    {
      label: '集中到县城核心，做一个服务区',
      description: '设施集中、换乘方便，但周边交通和停车压力更大。',
      signals: [signal('regionalHub', 0.85, 0.8), signal('urbanIntensity', 0.72, 0.7), signal('transit', 0.62, 0.62)],
    },
    {
      label: '在几个片区各设小中心，走路能到',
      description: '服务分散但距离近，居民不用每次都穿过整个县城。',
      signals: [signal('communityLife', 0.82, 0.78), signal('walkability', 0.78, 0.74), signal('familyFriendly', 0.72, 0.7)],
    },
    {
      label: '把部分服务放到乡镇，保留通县城班车',
      description: '让乡镇有基本服务，复杂事项再集中到县城解决。',
      signals: [signal('transit', 0.78, 0.74), signal('regionalHub', 0.62, 0.64), signal('communityLife', 0.7, 0.68)],
    },
  ]),

  // 辨识度、年度活动与地方记忆符号
  createQuestion('symbols', 'local-leaving-details', 'local-symbols-leaving-details', '离开这里后向朋友描述它，你更愿意用哪组细节？', [
    {
      label: '清晨菜市场的固定吃法和方言',
      description: '不用提地标，只靠早餐、叫卖和口音就能让人想起这里。',
      signals: [signal('food', 0.8, 0.76), signal('breakfastCulture', 0.78, 0.74), signal('strongIdentity', 0.8, 0.78)],
    },
    {
      label: '下班时的工厂人流和旧铁路',
      description: '固定班次、工装、宿舍和铁路支线构成最鲜明的日常画面。',
      signals: [signal('industrialHeritage', 0.82, 0.78), signal('manufacturingEconomy', 0.72, 0.7), signal('strongIdentity', 0.76, 0.74)],
    },
    {
      label: '城门外的山水和每天的天气',
      description: '地形、水面和云雨比建筑更容易成为记忆的底色。',
      signals: [signal('mountain', 0.72, 0.7), signal('water', 0.7, 0.68), signal('strongIdentity', 0.8, 0.76)],
    },
  ]),

  createQuestion('symbols', 'local-annual-event', 'local-symbols-annual-event', '如果只能保留一个每年举办的公共活动，你更愿意保留哪个？', [
    {
      label: '庙会、巡游或宗教节庆',
      description: '活动与旧街、仪式和社区互助结合，参与者的年龄跨度很大。',
      signals: [signal('festivalCulture', 0.88, 0.82), signal('religiousHeritage', 0.72, 0.7), signal('communityLife', 0.75, 0.72)],
    },
    {
      label: '县运动会、龙舟或长跑比赛',
      description: '参赛者来自不同乡镇，观众沿路线或水岸聚集，形成固定赛事传统。',
      signals: [signal('sportsCulture', 0.85, 0.8), signal('waterfrontLife', 0.58, 0.62), signal('communityLife', 0.68, 0.68)],
    },
    {
      label: '丰收市集和农产品节',
      description: '活动围绕当季物产展开，农户、餐馆和居民在同一场地交易。',
      signals: [signal('agricultureEconomy', 0.82, 0.78), signal('marketCulture', 0.8, 0.76), signal('festivalCulture', 0.72, 0.7)],
    },
  ]),

  createQuestion('symbols', 'local-arrival-landmark', 'local-symbols-arrival-landmark', '从外地回县城，第一眼看到什么会让你觉得到家了？', [
    {
      label: '路口的老树、牌坊和旧店招',
      description: '熟悉的街口和店名比大型建筑更能确认自己回到了哪里。',
      signals: [signal('strongIdentity', 0.85, 0.8), signal('oldTownFabric', 0.72, 0.7), signal('communityLife', 0.68, 0.66)],
    },
    {
      label: '厂区烟囱、水塔或采矿入口',
      description: '产业设施构成天际线，也提醒人们这里靠什么工作和生活。',
      signals: [signal('strongIdentity', 0.82, 0.78), signal('industrialHeritage', 0.78, 0.74), signal('resourceEconomy', 0.65, 0.64)],
    },
    {
      label: '河桥、湖岸或山坡上的成片房子',
      description: '地形和水面先出现，建筑顺着岸线或坡面展开。',
      signals: [signal('strongIdentity', 0.82, 0.78), signal('waterfrontLife', 0.72, 0.7), signal('hillTown', 0.72, 0.7)],
    },
  ]),

  createQuestion('symbols', 'local-souvenir-clue', 'local-symbols-souvenir-clue', '县里要为外地来访者挑一件小纪念品，你更愿意选哪种？', [
    {
      label: '本地食物或早餐配方做成的小包装',
      description: '带得走、吃得到，能把市场里的日常味道带回家。',
      signals: [signal('food', 0.82, 0.78), signal('strongIdentity', 0.78, 0.74)],
    },
    {
      label: '工厂旧零件、矿灯或木工工具改成的摆件',
      description: '用旧工具和材料讲产业记忆，每件物品都有使用痕迹。',
      signals: [signal('industrialHeritage', 0.82, 0.78), signal('creativity', 0.7, 0.68), signal('strongIdentity', 0.72, 0.7)],
    },
    {
      label: '用本地植物、石头或水面纹理做的图案',
      description: '把山地、水域和四季颜色变成可携带的视觉符号。',
      signals: [signal('natureAccess', 0.75, 0.72), signal('strongIdentity', 0.72, 0.7), signal('creativity', 0.68, 0.66)],
    },
  ]),  // 与邻近城市、铁路、货运与跨城生活的连接
  createQuestion('networks', 'local-prefecture-frequency', 'local-networks-prefecture-frequency', '去地级市办事，你更能接受哪种频率？', [
    {
      label: '经常当天往返，班车和铁路很方便',
      description: '车站和班次足够密，工作、看病和购物都可以当天完成。',
      signals: [signal('transit', 0.88, 0.82), signal('regionalHub', 0.72, 0.7), signal('transportHub', 0.78, 0.74)],
    },
    {
      label: '只在看病、考试等少数时候去',
      description: '本地日常服务够用，远一点的城市只承担专门功能。',
      signals: [signal('regionalHub', 0.3, 0.68), signal('transit', 0.45, 0.66), signal('communityLife', 0.65, 0.64)],
    },
    {
      label: '本地服务足够，几个月才去一次',
      description: '多数事情在县内解决，和更大的城市联系不构成日常。',
      signals: [signal('regionalHub', 0.15, 0.7), signal('communityLife', 0.78, 0.74), signal('slowPace', 0.7, 0.68)],
    },
  ]),

  createQuestion('networks', 'local-rail-station', 'local-networks-rail-station', '县城要设一座铁路站，你更希望它在哪里？', [
    {
      label: '就在旧街区边上，出站能步行办事',
      description: '下车后不用再换乘，拖着行李也能走到旅馆和旧街。',
      signals: [signal('transit', 0.85, 0.8), signal('walkability', 0.82, 0.78), signal('oldTownFabric', 0.58, 0.6)],
    },
    {
      label: '放在县城外缘，周边建新商业和住宅',
      description: '车站带动一片新开发，道路更宽，但离旧街有一段距离。',
      signals: [signal('modernDistrict', 0.85, 0.8), signal('transit', 0.75, 0.72), signal('gridStreet', 0.6, 0.62)],
    },
    {
      label: '离县城较远，但到周边几个县都方便',
      description: '站点更像区域换乘点，县城需要公交或班车接驳。',
      signals: [signal('transportHub', 0.9, 0.84), signal('regionalHub', 0.82, 0.78), signal('transit', 0.7, 0.68)],
    },
  ]),

  createQuestion('networks', 'local-freight-link', 'local-networks-freight-link', '住处附近有一条货运通道，你更希望它连接什么？', [
    {
      label: '铁路货场和工业园',
      description: '原料和产品通过铁路进出，附近有固定班次和大型仓储。',
      signals: [signal('manufacturingEconomy', 0.82, 0.78), signal('transportHub', 0.85, 0.8)],
    },
    {
      label: '码头、仓库和批发市场',
      description: '水运和陆运在同一片区交接，交易、装卸和配送连在一起。',
      signals: [signal('portEconomy', 0.8, 0.76), signal('marketCulture', 0.72, 0.7), signal('transportHub', 0.75, 0.72)],
    },
    {
      label: '高速出入口和冷链物流园',
      description: '农产品和食品快速进出，附近常有冷藏车和配送仓库。',
      signals: [signal('transportHub', 0.88, 0.82), signal('agricultureEconomy', 0.62, 0.64), signal('opportunity', 0.65, 0.64)],
    },
  ]),

  createQuestion('networks', 'local-big-neighbor', 'local-networks-big-neighbor', '如果把这里当作长期住处，你更看重它与邻近城市的哪种关系？', [
    {
      label: '每天通勤过去上班，这里房价低一些',
      description: '住处和工作的城市分开，班次、通勤时间和换乘效率最重要。',
      signals: [signal('transit', 0.85, 0.8), signal('affordability', 0.78, 0.74), signal('regionalHub', 0.55, 0.62)],
    },
    {
      label: '本地有工作，去更大的城市主要看病和购物',
      description: '日常生活在县内完成，只在少数专门需求时跨城。',
      signals: [signal('regionalHub', 0.7, 0.68), signal('communityLife', 0.72, 0.7), signal('opportunity', 0.55, 0.62)],
    },
    {
      label: '周末去更大的城市玩，平时这里安静',
      description: '平时节奏慢、街道清静，周末再享受更大的商业和文化选择。',
      signals: [signal('slowPace', 0.78, 0.74), signal('quietness', 0.82, 0.78), signal('transit', 0.55, 0.62)],
    },
  ]),

  // 家庭、教育与长期照护
  createQuestion('lifeStage', 'local-school-route', 'local-life-school-route', '孩子上小学后，你更希望每天接送是什么路线？', [
    {
      label: '穿过旧街走到学校，路上有店铺和熟人',
      description: '路线不长，孩子能认路，家长也能顺便买菜或办事。',
      signals: [signal('walkability', 0.85, 0.8), signal('oldTownFabric', 0.62, 0.62), signal('safety', 0.7, 0.68)],
    },
    {
      label: '坐公交或校车去新片区学校',
      description: '学校设施较新、班级集中，但每天需要固定等车和接送。',
      signals: [signal('transit', 0.78, 0.74), signal('familyFriendly', 0.78, 0.74), signal('modernDistrict', 0.62, 0.62)],
    },
    {
      label: '在镇上学校上学，走路或骑车就到',
      description: '路程短、同学多是附近住户，但学校和课外选择规模较小。',
      signals: [signal('walkability', 0.72, 0.7), signal('cyclingCulture', 0.65, 0.64), signal('communityLife', 0.72, 0.7)],
    },
  ]),

  createQuestion('lifeStage', 'local-aging-care', 'local-life-aging-care', '家里老人需要定期看诊，你更希望住处怎样安排？', [
    {
      label: '离县医院近，走路或坐一站公交能到',
      description: '复诊和拿药路线短，遇到突发情况也能较快送医。',
      signals: [signal('transit', 0.82, 0.78), signal('familyFriendly', 0.78, 0.74)],
    },
    {
      label: '附近有乡镇卫生院，县医院半小时车程',
      description: '日常小病在附近解决，复杂检查再进县城，生活更安静。',
      signals: [signal('familyFriendly', 0.68, 0.66), signal('transit', 0.55, 0.62), signal('communityLife', 0.65, 0.64)],
    },
    {
      label: '靠近铁路或高速，方便去更大的城市看专科',
      description: '本地医疗有限，但跨城交通稳定，适合长期复诊。',
      signals: [signal('transportHub', 0.8, 0.76), signal('regionalHub', 0.72, 0.7), signal('familyFriendly', 0.62, 0.64)],
    },
  ]),

  createQuestion('lifeStage', 'local-young-adult', 'local-life-young-adult', '刚毕业的人在这里找工作，你更希望看到哪种日常？', [
    {
      label: '进本地工厂、园区或物流企业上班',
      description: '招聘以技能岗位和固定班次为主，通勤路线稳定。',
      signals: [signal('manufacturingEconomy', 0.85, 0.8), signal('opportunity', 0.8, 0.76)],
    },
    {
      label: '在咖啡馆、共享工作间远程接单',
      description: '工作不受本地企业数量限制，但需要稳定网络和适合久坐的空间。',
      signals: [signal('cafeCulture', 0.82, 0.78), signal('techEconomy', 0.72, 0.7), signal('opportunity', 0.68, 0.66)],
    },
    {
      label: '每天坐车去邻近城市，把这里当住处',
      description: '工作机会在外部，住处更看重班次、房租和回家时间。',
      signals: [signal('transit', 0.82, 0.78), signal('affordability', 0.7, 0.68), signal('regionalHub', 0.5, 0.6)],
    },
  ]),
];