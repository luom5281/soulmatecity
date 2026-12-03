import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const climateQuestions: Question[] = [
  createQuestion('climate', 'winter-wear', 'climate-winter-wear', '冬天出门时，你更能接受哪种日常？', [
    {
      label: '薄外套也够用',
      description: '冬季大多数日子不冻手，散步和骑车不必专门添置厚重装备。',
      signals: [signal('warmth', 0.9, 0.85), signal('seasonality', 0.25, 0.55)],
    },
    {
      label: '需要厚外套和围巾',
      description: '冬天有稳定的低温，出门要按季节认真准备保暖衣物。',
      signals: [signal('warmth', 0.35, 0.85), signal('seasonality', 0.9, 0.8)],
    },
    {
      label: '冷但室内很快回暖',
      description: '室外会冷，进入住宅和店铺后能迅速脱掉外套并恢复正常活动。',
      signals: [signal('warmth', 0.5, 0.7), signal('seasonality', 0.72, 0.65)],
    },
  ]),
  createQuestion('climate', 'summer-heat', 'climate-summer-heat', '夏天最热的那几周，你希望怎样度过？', [
    {
      label: '干热但不出汗黏身',
      description: '白天温度高，只要站在树荫下或有风，衣服就不会一直贴在身上。',
      signals: [signal('warmth', 0.92, 0.85), signal('humidity', 0.25, 0.75)],
    },
    {
      label: '湿热并常下阵雨',
      description: '空气含水高，午后常有短时降雨，屋里需要除湿或长时间开空调。',
      signals: [signal('warmth', 0.85, 0.8), signal('humidity', 0.9, 0.85)],
    },
    {
      label: '夏天短而温和',
      description: '真正难熬的高温只有很短一段时间，多数夏夜还能不开空调睡觉。',
      signals: [signal('warmth', 0.42, 0.75), signal('seasonality', 0.72, 0.7)],
    },
  ]),
  createQuestion('climate', 'season-contrast', 'climate-season-contrast', '一年里的冷热变化，你更愿意怎样分布？', [
    {
      label: '四季界线清楚',
      description: '春、夏、秋、冬各有稳定的温度和景物变化，衣柜需要分区收纳。',
      signals: [signal('seasonality', 0.95, 0.9), signal('warmth', 0.5, 0.55)],
    },
    {
      label: '暖季很长',
      description: '短袖能穿大半年，冬季只是短暂降温，不需要长期准备厚衣。',
      signals: [signal('seasonality', 0.25, 0.8), signal('warmth', 0.88, 0.8)],
    },
    {
      label: '雨旱季节分明',
      description: '一年主要由多雨期和少雨期分开，冷热变化不如干湿变化明显。',
      signals: [signal('seasonality', 0.65, 0.7), signal('humidity', 0.82, 0.8)],
    },
  ]),
  createQuestion('climate', 'spring-autumn-length', 'climate-spring-autumn-length', '春秋两季在你理想的一年里占多长时间？', [
    {
      label: '各有两三个月',
      description: '能安排多次露营、赏花和短途徒步，春秋不会一闪而过。',
      signals: [signal('seasonality', 0.65, 0.7), signal('sunshine', 0.72, 0.65)],
    },
    {
      label: '很快过渡到冷或热',
      description: '春秋较短，换季时温度变化快，需要及时增减衣物。',
      signals: [signal('seasonality', 0.88, 0.8), signal('warmth', 0.55, 0.55)],
    },
    {
      label: '全年只有轻微变化',
      description: '没有明显换季压力，日常衣物和活动安排全年都差不多。',
      signals: [signal('seasonality', 0.2, 0.75), signal('warmth', 0.78, 0.65)],
    },
  ]),
  createQuestion('climate', 'winter-daylight', 'climate-winter-daylight', '冬天工作日的阳光时长，你更看重哪一种？', [
    {
      label: '下班后天色还亮',
      description: '冬季傍晚仍有一段时间可以散步、买菜或进行户外运动。',
      signals: [signal('sunshine', 0.9, 0.85), signal('seasonality', 0.5, 0.55)],
    },
    {
      label: '天黑早但有冬日景色',
      description: '下午较早入夜，但能看到雪、霜或晴朗的冷天，也愿意接受较短的白天。',
      signals: [signal('sunshine', 0.3, 0.75), signal('seasonality', 0.92, 0.8)],
    },
    {
      label: '白天短但晴天多',
      description: '白昼不算长，不过冬季常能见到蓝天，适合中午出门晒一会儿太阳。',
      signals: [signal('sunshine', 0.82, 0.8), signal('warmth', 0.3, 0.6)],
    },
  ]),
  createQuestion('climate', 'sunny-day-frequency', 'climate-sunny-day-frequency', '你更适应哪种常见的天空状态？', [
    {
      label: '多数日子蓝天清爽',
      description: '一周里大部分时间能看到明确阳光，晾晒和户外活动很少被雨打断。',
      signals: [signal('sunshine', 0.92, 0.85), signal('humidity', 0.28, 0.7)],
    },
    {
      label: '晴天和雨天交替',
      description: '雨水会定期出现，但雨后有阳光，植物和空气都显得清爽。',
      signals: [signal('sunshine', 0.55, 0.65), signal('humidity', 0.75, 0.7)],
    },
    {
      label: '阴天多但天气稳定',
      description: '天空常是灰白色，少有强烈暴晒，日常安排不容易被天气打乱。',
      signals: [signal('sunshine', 0.25, 0.75), signal('humidity', 0.58, 0.6)],
    },
  ]),
  createQuestion('climate', 'humidity-air', 'climate-humidity-air', '家里的空气和衣物干湿状态，你更喜欢哪种？', [
    {
      label: '空气偏干、衣服快干',
      description: '洗好的衣服半天就能收，木家具不易返潮，但需要经常补水。',
      signals: [signal('humidity', 0.2, 0.8), signal('desert', 0.62, 0.5)],
    },
    {
      label: '湿度适中、皮肤舒展',
      description: '空气不紧绷也不黏腻，室内外都不需要频繁开除湿机。',
      signals: [signal('humidity', 0.55, 0.7), signal('green', 0.68, 0.55)],
    },
    {
      label: '空气湿润、植物茂盛',
      description: '雨水较多，阳台植物容易生长，但衣柜和墙角需要防潮。',
      signals: [signal('humidity', 0.9, 0.85), signal('green', 0.88, 0.65)],
    },
  ]),
  createQuestion('climate', 'outdoor-dining', 'climate-outdoor-dining', '你希望一年有多少时候能在室外吃饭或喝茶？', [
    {
      label: '十个月左右都能坐室外',
      description: '街边座位和小院几乎全年可用，冬天加一件外套也愿意坐外面。',
      signals: [signal('warmth', 0.85, 0.8), signal('publicSpace', 0.8, 0.65)],
    },
    {
      label: '春秋适合坐室外',
      description: '户外座位在春秋最舒服，盛夏和寒冬更愿意回到室内。',
      signals: [signal('seasonality', 0.75, 0.7), signal('publicSpace', 0.68, 0.6)],
    },
    {
      label: '多数时候坐室内',
      description: '高温、低温或雨水较多，室内座位和家人朋友聚会更方便。',
      signals: [signal('humidity', 0.72, 0.65), signal('publicSpace', 0.2, 0.6)],
    },
  ]),
  createQuestion('climate', 'rainy-season', 'climate-rainy-season', '遇到持续降雨时，你希望日常怎样运转？', [
    {
      label: '雨天常见但走路少淋雨',
      description: '降雨频繁，不过通勤路线有连续屋檐、连廊或地下通道可走。',
      signals: [signal('humidity', 0.9, 0.85), signal('walkability', 0.72, 0.65)],
    },
    {
      label: '多数时候少雨',
      description: '一年里晴天占多数，雨具不是每天出门必须携带的东西。',
      signals: [signal('humidity', 0.25, 0.8), signal('sunshine', 0.82, 0.75)],
    },
    {
      label: '阵雨突然但排水很快',
      description: '雨势来得急，路面很快恢复通行，日常不会被连续阴雨拖住。',
      signals: [signal('humidity', 0.7, 0.7), signal('water', 0.62, 0.55)],
    },
  ]),
  createQuestion('climate', 'heat-adaptation', 'climate-heat-adaptation', '高温天出门，你更依赖哪种降温方式？', [
    {
      label: '树荫和自然风',
      description: '街上有连续树冠，公园入口和背阴处能明显凉下来。',
      signals: [signal('warmth', 0.8, 0.75), signal('green', 0.85, 0.8)],
    },
    {
      label: '空调和室内连廊',
      description: '商场、办公楼和公共交通之间尽量少走露天路段，靠室内降温。',
      signals: [signal('warmth', 0.88, 0.8), signal('publicSpace', 0.45, 0.45)],
    },
    {
      label: '水边、喷泉',
      description: '愿意绕到河岸、湖岸或有喷泉的广场，借水面和喷雾降温。',
      signals: [signal('warmth', 0.78, 0.7), signal('water', 0.78, 0.75)],
    },
  ]),
  createQuestion('climate', 'cold-wave', 'climate-cold-wave', '寒潮到来时，你希望居住条件提供什么？', [
    {
      label: '室内稳定供暖',
      description: '室外再冷，回家可以穿轻便衣服，洗澡和起居不受影响。',
      signals: [signal('warmth', 0.42, 0.75), signal('seasonality', 0.82, 0.75)],
    },
    {
      label: '寒潮很少出现',
      description: '一年只有短暂几天需要特别保暖，大多数冬季日子仍然轻便。',
      signals: [signal('warmth', 0.82, 0.8), signal('seasonality', 0.35, 0.7)],
    },
    {
      label: '可以多穿几层出门',
      description: '接受明显低温，愿意用羽绒服、帽子和手套应对冬季户外活动。',
      signals: [signal('warmth', 0.28, 0.8), signal('seasonality', 0.9, 0.85)],
    },
  ]),
  createQuestion('climate', 'storm-frequency', 'climate-storm-frequency', '你更能适应哪种强天气出现频率？', [
    {
      label: '强风暴雨较常见',
      description: '每年都会经历几次猛烈风雨，住处和通勤路线需要可靠的排水与防风。',
      signals: [signal('humidity', 0.88, 0.8), signal('water', 0.78, 0.65)],
    },
    {
      label: '夏季偶有雷暴',
      description: '强天气主要集中在几个月，平时天气较平稳，出门会留意预报。',
      signals: [signal('humidity', 0.55, 0.65), signal('seasonality', 0.72, 0.65)],
    },
    {
      label: '严重天气很少',
      description: '极端风雨不常成为生活议题，日常更常面对的是干燥或晴朗天气。',
      signals: [signal('humidity', 0.28, 0.7), signal('sunshine', 0.78, 0.65)],
    },
  ]),
  createQuestion('climate', 'humidity-home', 'climate-humidity-home', '住进一套没有中央空调的房子，你希望室内湿度怎样？', [
    {
      label: '低湿度、墙面干爽',
      description: '很少需要除湿，木质家具和纸质书不容易发霉，但空气可能偏干。',
      signals: [signal('humidity', 0.22, 0.8), signal('sunshine', 0.72, 0.6)],
    },
    {
      label: '中等湿度、体感稳定',
      description: '房间不闷，换季时也不用频繁开抽湿机或加湿器。',
      signals: [signal('humidity', 0.55, 0.7), signal('seasonality', 0.55, 0.55)],
    },
    {
      label: '偏高湿度、绿植好养',
      description: '室内外空气湿润，阳台植物容易成活，但需要主动防霉。',
      signals: [signal('humidity', 0.9, 0.85), signal('green', 0.72, 0.6)],
    },
  ]),
  createQuestion('climate', 'winter-sun', 'climate-winter-sun', '冬天的午休时间，你希望怎样利用？', [
    {
      label: '去附近公园晒太阳',
      description: '冬季晴天多，午休可以走到户外坐着，身体能明显暖起来。',
      signals: [signal('sunshine', 0.9, 0.85), signal('seasonality', 0.55, 0.6)],
    },
    {
      label: '喜欢冷天和雪景',
      description: '即使阳光不多，也愿意在雪后散步，把短暂白昼留给户外活动。',
      signals: [signal('sunshine', 0.35, 0.65), signal('seasonality', 0.92, 0.8)],
    },
    {
      label: '阴雨也能接受',
      description: '冬季常是阴天或细雨，午休更适合在室内看书或短暂休息。',
      signals: [signal('sunshine', 0.28, 0.7), signal('humidity', 0.82, 0.7)],
    },
  ]),
  createQuestion('climate', 'seasonal-wardrobe', 'climate-seasonal-wardrobe', '你希望自己的衣柜怎样应付四季？', [
    {
      label: '冬装和夏装都要常备',
      description: '一年里确实会穿到羽绒服和短袖，需要较大的收纳空间和换季整理。',
      signals: [signal('seasonality', 0.92, 0.9), signal('warmth', 0.48, 0.55)],
    },
    {
      label: '大部分时间穿轻薄衣物',
      description: '短袖、薄外套占多数，冬季衣物只需要少量备用。',
      signals: [signal('seasonality', 0.2, 0.8), signal('warmth', 0.86, 0.75)],
    },
    {
      label: '全年都要准备叠穿',
      description: '早晚和中午温差明显，同一季也需要外套、薄衫交替搭配。',
      signals: [signal('seasonality', 0.58, 0.65), signal('sunshine', 0.65, 0.55)],
    },
  ]),
  createQuestion('climate', 'summer-night', 'climate-summer-night', '夏夜睡觉时，你更习惯哪种室内状态？', [
    {
      label: '开着窗也很舒服',
      description: '夜间会降温，风扇和自然通风就足以入睡。',
      signals: [signal('warmth', 0.68, 0.7), signal('humidity', 0.45, 0.6)],
    },
    {
      label: '需要空调除湿降温',
      description: '夜里仍然闷热，关闭窗户开空调才能稳定睡着。',
      signals: [signal('warmth', 0.88, 0.8), signal('humidity', 0.9, 0.8)],
    },
    {
      label: '夏夜凉爽要盖薄被',
      description: '即使白天热，夜里也会明显降温，睡觉时还需要一层薄被。',
      signals: [signal('warmth', 0.42, 0.75), signal('seasonality', 0.7, 0.6)],
    },
  ]),
  createQuestion('climate', 'home-ventilation', 'climate-home-ventilation', '你希望住宅一年中的开窗习惯是怎样的？', [
    {
      label: '大多数时候可以开窗',
      description: '气候温和、空气不潮，白天开窗就能保持室内清爽。',
      signals: [signal('warmth', 0.75, 0.7), signal('humidity', 0.5, 0.6)],
    },
    {
      label: '冬夏需要关窗控温',
      description: '盛夏和寒冬都较明显，多数时间要靠空调或暖气维持室内舒适。',
      signals: [signal('warmth', 0.55, 0.6), signal('seasonality', 0.82, 0.75)],
    },
    {
      label: '干燥空气让开窗更舒服',
      description: '室外空气偏干，开窗后墙面、床品和衣物都很快恢复干爽。',
      signals: [signal('humidity', 0.2, 0.8), signal('desert', 0.55, 0.5)],
    },
  ]),
  createQuestion('climate', 'rain-gear', 'climate-rain-gear', '出门前看天气，你更常需要准备什么？', [
    {
      label: '伞和防水鞋常备',
      description: '降雨频繁，通勤包里会长期放折叠伞，鞋面也需要防水。',
      signals: [signal('humidity', 0.88, 0.8), signal('walkability', 0.65, 0.55)],
    },
    {
      label: '防晒和补水更重要',
      description: '晴天和干燥天气占多数，出门更常带帽子、水壶和防晒用品。',
      signals: [signal('humidity', 0.22, 0.75), signal('sunshine', 0.9, 0.8)],
    },
    {
      label: '看季节决定雨具',
      description: '雨季会有连续降水，其他时候则很少用到雨伞。',
      signals: [signal('humidity', 0.7, 0.65), signal('seasonality', 0.72, 0.7)],
    },
  ]),
  createQuestion('climate', 'snow-days', 'climate-snow-days', '你对冬季降雪有怎样的期待？', [
    {
      label: '每年有几场像样的雪',
      description: '能看到积雪、踩雪和雪后晴空，愿意为冬季道路和保暖多做准备。',
      signals: [signal('seasonality', 0.96, 0.9), signal('warmth', 0.3, 0.7)],
    },
    {
      label: '偶尔飘雪就够',
      description: '冬季整体温和，降雪少见但出现一次会觉得新鲜。',
      signals: [signal('seasonality', 0.28, 0.7), signal('warmth', 0.8, 0.75)],
    },
    {
      label: '没有雪也能接受',
      description: '更常见的是冷雨或阴天，冬季不需要处理积雪和结冰路面。',
      signals: [signal('seasonality', 0.6, 0.6), signal('humidity', 0.78, 0.65)],
    },
  ]),
  createQuestion('climate', 'outdoor-exercise', 'climate-outdoor-exercise', '你希望晨跑和户外锻炼怎样安排？', [
    {
      label: '全年大多数早晨都能出门',
      description: '雨少、温度适中，运动计划很少因为气候临时取消。',
      signals: [signal('warmth', 0.8, 0.7), signal('sunshine', 0.78, 0.7)],
    },
    {
      label: '春秋最适合户外运动',
      description: '夏天太热、冬天太冷，跑步和球类活动主要集中在两个换季时段。',
      signals: [signal('seasonality', 0.86, 0.8), signal('natureAccess', 0.62, 0.55)],
    },
    {
      label: '经常转去室内健身房',
      description: '高温、低温或降雨频繁，室内运动比户外更容易坚持。',
      signals: [signal('warmth', 0.5, 0.55), signal('humidity', 0.75, 0.7)],
    },
  ]),
  createQuestion('climate', 'home-cooling', 'climate-home-cooling', '夏天的住宅，你更希望主要靠什么保持凉爽？', [
    {
      label: '风扇和穿堂风',
      description: '夏季湿度不高，开窗后有明显风感，不必全天开空调。',
      signals: [signal('warmth', 0.62, 0.65), signal('humidity', 0.38, 0.7)],
    },
    {
      label: '空调长时间运转',
      description: '最热时白天夜里都需要空调，住宅的电力和隔热条件很重要。',
      signals: [signal('warmth', 0.9, 0.85), signal('humidity', 0.78, 0.7)],
    },
    {
      label: '遮阳和树荫降温',
      description: '窗外有树、建筑有遮檐，下午室内也不会迅速升温。',
      signals: [signal('warmth', 0.72, 0.65), signal('green', 0.8, 0.75)],
    },
  ]),
  createQuestion('climate', 'home-heating', 'climate-home-heating', '冬天住宅需要多久的取暖期？', [
    {
      label: '连续取暖三个月以上',
      description: '冬季较长，取暖设备是生活必需，房屋保温也会明显影响舒适度。',
      signals: [signal('seasonality', 0.95, 0.85), signal('warmth', 0.22, 0.8)],
    },
    {
      label: '每年只用几周',
      description: '冬季偶尔降温，短暂开取暖设备就能度过。',
      signals: [signal('seasonality', 0.5, 0.65), signal('warmth', 0.68, 0.65)],
    },
    {
      label: '基本不需要取暖',
      description: '冬季仍然温和，厚被和薄外套就足以应付。',
      signals: [signal('warmth', 0.95, 0.85), signal('seasonality', 0.2, 0.7)],
    },
  ]),
  createQuestion('climate', 'daylight-routine', 'climate-daylight-routine', '一年中的阳光时长变化，你更能接受哪一种？', [
    {
      label: '全年都能靠阳光起床',
      description: '日出时间变化不剧烈，冬季早晨也不会长期摸黑出门。',
      signals: [signal('sunshine', 0.88, 0.8), signal('seasonality', 0.5, 0.6)],
    },
    {
      label: '冬季摸黑早起也可以',
      description: '接受清晨和傍晚都较暗，只要四季变化和冬日景色明确。',
      signals: [signal('sunshine', 0.3, 0.7), signal('seasonality', 0.88, 0.8)],
    },
    {
      label: '阳光强、白天很长',
      description: '白天时间充足，但盛夏中午需要遮阳，户外活动更常安排在早晚。',
      signals: [signal('sunshine', 0.95, 0.85), signal('warmth', 0.82, 0.7)],
    },
  ]),
  createQuestion('climate', 'extreme-weather-priority', 'climate-extreme-weather-priority', '如果只能优先适应一种极端天气，你会把居住准备放在哪一类？', [
    {
      label: '暴雨和积水',
      description: '关心排水、防汛和雨天通勤，住宅不宜位于容易积水的低处。',
      signals: [signal('humidity', 0.85, 0.8), signal('water', 0.82, 0.7)],
    },
    {
      label: '持续高温',
      description: '关心遮阳、空调、用电稳定和夜间散热，夏季生活需要专门应对。',
      signals: [signal('warmth', 0.95, 0.9), signal('sunshine', 0.82, 0.65)],
    },
    {
      label: '寒潮和低温',
      description: '关心供暖、保温和冬季路面结冰，愿意为冷天准备更厚的装备。',
      signals: [signal('seasonality', 0.95, 0.85), signal('warmth', 0.2, 0.75)],
    },
  ]),
  createQuestion('climate', 'outdoor-contact-routine', 'climate-outdoor-contact-routine', '天气允许时，你希望日常怎样接触室外环境？', [
    {
      label: '车接车送、主要待在室内',
      description: '通勤和购物尽量少走路，平时更愿意在空调或暖气环境里活动。',
      signals: [signal('walkability', 0.2, 0.78), signal('natureAccess', 0.2, 0.7)],
    },
    {
      label: '每周去附近广场散步几次',
      description: '不要求每天花很多时间在外，但愿意走到街区广场或小公园透气。',
      signals: [signal('walkability', 0.55, 0.65), signal('publicSpace', 0.5, 0.65)],
    },
    {
      label: '每天步行穿过公园或水边',
      description: '愿意把步行和自然空间放进固定路线，晴好天气尤其想待在外面。',
      signals: [signal('walkability', 0.85, 0.8), signal('natureAccess', 0.88, 0.82)],
    },
  ]),];
