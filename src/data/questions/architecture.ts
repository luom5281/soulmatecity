import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const architectureQuestions: Question[] = [
  createQuestion('architecture', 'traditional-detail', 'architecture-traditional-detail', '看一栋有年代感的建筑时，你更愿意停下来观察什么？', [
    {
      label: '木梁、斗拱和挑檐',
      description: '会注意屋顶如何搭接、木构件怎样承重，以及屋檐伸出的深度。',
      signals: [signal('traditionalArchitecture', 0.9, 0.85), signal('strongIdentity', 0.68, 0.65)],
    },
    {
      label: '砖石墙面和门窗线脚',
      description: '会看砌筑方式、窗框比例和门洞装饰，关注立面是否保持原样。',
      signals: [signal('traditionalArchitecture', 0.72, 0.75), signal('preservationPolicy', 0.6, 0.6)],
    },
    {
      label: '旧结构与新构件交接',
      description: '更关心新加的楼梯、玻璃或钢架如何嵌入老建筑，而不只看原有装饰。',
      signals: [signal('adaptiveReuse', 0.85, 0.8), signal('creativity', 0.72, 0.7)],
    },
  ]),
  createQuestion('architecture', 'traditional-use', 'architecture-traditional-use', '一栋传统建筑继续使用时，你更希望它承担什么角色？', [
    {
      label: '社区活动和日常办事',
      description: '保留原有院落和房间，用作社区活动、阅读或公共服务空间。',
      signals: [signal('traditionalArchitecture', 0.78, 0.72), signal('communityLife', 0.75, 0.65)],
    },
    {
      label: '小商户、茶室或工坊',
      description: '在原有建筑里经营小规模商业，让日常使用帮助建筑持续维护。',
      signals: [signal('adaptiveReuse', 0.82, 0.78), signal('traditionalArchitecture', 0.65, 0.65)],
    },
    {
      label: '只作为参观空间',
      description: '尽量减少商业和办公使用，把建筑作为可进入但受保护的历史展示。',
      signals: [signal('preservationPolicy', 0.85, 0.8), signal('heritage', 0.78, 0.7)],
    },
  ]),
  createQuestion('architecture', 'traditional-facade', 'architecture-traditional-facade', '传统建筑的外立面，你更接受哪种处理方式？', [
    {
      label: '保留斑驳和旧材料',
      description: '墙面磨损、颜色不均和修补痕迹都保留，让人能看出建筑经历的时间。',
      signals: [signal('preservationPolicy', 0.9, 0.85), signal('traditionalArchitecture', 0.78, 0.75)],
    },
    {
      label: '按原样修复',
      description: '尽量恢复原来的门窗、线脚和墙面颜色，让立面接近建成时的样子。',
      signals: [signal('traditionalArchitecture', 0.88, 0.8), signal('creativity', 0.2, 0.62)],
    },
    {
      label: '用现代材料做对照',
      description: '保留部分旧墙，同时加入玻璃、钢或素混凝土，让新旧关系清楚可见。',
      signals: [signal('adaptiveReuse', 0.82, 0.78), signal('creativity', 0.78, 0.75)],
    },
  ]),
  createQuestion('architecture', 'arcade-weather', 'architecture-arcade-weather', '多雨或烈日天气里，你希望骑楼怎样帮助日常通行？', [
    {
      label: '一条连续的遮雨走廊',
      description: '沿街建筑底层连成有顶通道，雨天和烈日下都能连续步行。',
      signals: [signal('arcadeArchitecture', 0.9, 0.85), signal('walkability', 0.78, 0.75)],
    },
    {
      label: '走廊兼做店铺前沿',
      description: '店铺柜台和座位延伸到有顶空间，行人可以边走边看、临时停留。',
      signals: [signal('arcadeArchitecture', 0.82, 0.78), signal('urbanIntensity', 0.68, 0.6)],
    },
    {
      label: '宽柱廊和开放广场相连',
      description: '柱廊只覆盖局部，更多空间留给树荫、座椅和开阔的公共活动。',
      signals: [signal('arcadeArchitecture', 0.58, 0.6), signal('publicSpace', 0.75, 0.7)],
    },
  ]),
  createQuestion('architecture', 'arcade-form', 'architecture-arcade-form', '你更喜欢哪种尺度的骑楼空间？', [
    {
      label: '两米左右的窄廊',
      description: '走廊贴近店铺，行人和店员距离很近，遮雨但不过多占用室内面积。',
      signals: [signal('arcadeArchitecture', 0.88, 0.8), signal('walkability', 0.68, 0.6)],
    },
    {
      label: '四米以上的宽廊',
      description: '除步行外还能摆小桌、放货架或让推车通过，空间更从容。',
      signals: [signal('arcadeArchitecture', 0.78, 0.75), signal('publicSpace', 0.7, 0.65)],
    },
    {
      label: '上下两层都有外廊',
      description: '一层供街面通行，二层也有连续廊道，建筑立面的层次更明显。',
      signals: [signal('arcadeArchitecture', 0.85, 0.8), signal('strongIdentity', 0.68, 0.65)],
    },
  ]),
  createQuestion('architecture', 'arcade-shade', 'architecture-arcade-shade', '炎热天气走在沿街建筑下，你更希望得到什么？', [
    {
      label: '连续阴影和穿堂风',
      description: '柱廊与巷道形成通风路径，走在下面不必一直撑伞。',
      signals: [signal('arcadeArchitecture', 0.82, 0.78), signal('walkability', 0.72, 0.68)],
    },
    {
      label: '店铺门口的停留空间',
      description: '走廊足够宽，可以站着聊天、等车或看看摊位而不挡路。',
      signals: [signal('arcadeArchitecture', 0.7, 0.68), signal('communityLife', 0.65, 0.6)],
    },
    {
      label: '和街边绿化一起降温',
      description: '有顶空间外侧连续种树，阴影、风和植物共同降低步行温度。',
      signals: [signal('arcadeArchitecture', 0.62, 0.6), signal('green', 0.76, 0.7)],
    },
  ]),
  createQuestion('architecture', 'industrial-park', 'architecture-industrial-park', '旧工业地块改造成开放空间时，你希望保留什么？', [
    {
      label: '烟囱、吊车和筒仓',
      description: '把大型工业构筑物留在公园里，作为可识别的地标和活动背景。',
      signals: [signal('industrialHeritage', 0.92, 0.88), signal('strongIdentity', 0.75, 0.7)],
    },
    {
      label: '厂房骨架和内部空间',
      description: '保留柱网、屋架和大跨度空间，在内部设置市场、展览或运动场。',
      signals: [signal('industrialHeritage', 0.85, 0.82), signal('adaptiveReuse', 0.8, 0.78)],
    },
    {
      label: '只留下小段材料和铺地',
      description: '不需要保留完整构筑物，用旧砖、轨道或设备零件提示原来的用途。',
      signals: [signal('industrialHeritage', 0.25, 0.65), signal('heritage', 0.58, 0.6)],
    },
  ]),
  createQuestion('architecture', 'industrial-reuse', 'architecture-industrial-reuse', '一栋空置厂房最适合改成什么？', [
    {
      label: '工作室和小型办公',
      description: '利用大窗户和高屋顶分隔出设计、制作和办公空间。',
      signals: [signal('museumScene', 0.2, 0.65), signal('adaptiveReuse', 0.85, 0.8)],
    },
    {
      label: '带夹层的居住空间',
      description: '保留工业结构的开敞感，在内部加入卧室、厨房和保温层，底层留一小块展示区。',
      signals: [signal('museumScene', 0.5, 0.65), signal('adaptiveReuse', 0.9, 0.85)],
    },
    {
      label: '向公众开放的展馆',
      description: '让厂房结构成为展览的一部分，同时设置清楚的参观路线。',
      signals: [signal('industrialHeritage', 0.85, 0.8), signal('museumScene', 0.72, 0.65)],
    },
  ]),
  createQuestion('architecture', 'industrial-structure', 'architecture-industrial-structure', '工业建筑改造后，你更愿意看到哪种结构留在外面？', [
    {
      label: '砖砌烟囱和厚墙',
      description: '粗糙砖面和竖向构筑物直接露在城市里，能清楚看出原来的生产方式。',
      signals: [signal('industrialHeritage', 0.88, 0.82), signal('traditionalArchitecture', 0.45, 0.5)],
    },
    {
      label: '钢梁、桁架和吊车轨道',
      description: '保留承重骨架和移动设备的路线，让空间的工业逻辑仍然可读。',
      signals: [signal('industrialHeritage', 0.9, 0.85), signal('strongIdentity', 0.7, 0.65)],
    },
    {
      label: '混凝土筒仓和料斗',
      description: '保留大型混凝土体块，改造为楼梯、观景平台或公共活动空间。',
      signals: [signal('industrialHeritage', 0.82, 0.8), signal('adaptiveReuse', 0.72, 0.7)],
    },
  ]),
  createQuestion('architecture', 'old-neighborhood-renewal', 'architecture-old-neighborhood-renewal', '旧住宅区更新时，你更支持哪种做法？', [
    {
      label: '保留外立面、重做内部',
      description: '沿街外观继续延续原有尺度，室内增加保温、管线和现代厨卫。',
      signals: [signal('adaptiveReuse', 0.86, 0.82), signal('preservationPolicy', 0.75, 0.72)],
    },
    {
      label: '逐栋维修、慢慢改善',
      description: '不一次大拆大建，按屋顶、立面和公共设施分阶段修整。',
      signals: [signal('preservationPolicy', 0.82, 0.78), signal('oldTownFabric', 0.7, 0.68)],
    },
    {
      label: '整体重建为新住宅',
      description: '拆除老旧房屋，重新规划道路、住宅和公共空间，以现代标准建造。',
      signals: [signal('modernDistrict', 0.88, 0.85), signal('heritage', 0.2, 0.65)],
    },
  ]),
  createQuestion('architecture', 'historic-street-control', 'architecture-historic-street-control', '面对有历史建筑的街道，你更支持哪种建设规则？', [
    {
      label: '严格控制高度和色彩',
      description: '新式建筑必须延续原有檐口高度、墙面材料和颜色，避免压过老建筑。',
      signals: [signal('preservationPolicy', 0.92, 0.88), signal('traditionalArchitecture', 0.72, 0.68)],
    },
    {
      label: '允许老建筑改用途',
      description: '只要主体结构保留，就允许住宅改成店铺、工作室或社区空间。',
      signals: [signal('adaptiveReuse', 0.85, 0.8), signal('preservationPolicy', 0.7, 0.68)],
    },
    {
      label: '允许一栋新地标',
      description: '街道整体保持原来的尺度，但允许一处用新材料和新形式形成明显对比。',
      signals: [signal('creativity', 0.82, 0.78), signal('modernDistrict', 0.65, 0.62)],
    },
  ]),
  createQuestion('architecture', 'modern-public-building', 'architecture-modern-public-building', '一座新的公共文化建筑，你更喜欢哪种外观？', [
    {
      label: '玻璃和钢构成的醒目体量',
      description: '建筑在街道上很突出，内部活动能从外部看见，夜间灯光也明显。',
      signals: [signal('modernDistrict', 0.85, 0.8), signal('strongIdentity', 0.72, 0.68)],
    },
    {
      label: '低矮、嵌进街区的新式建筑',
      description: '高度和体量贴近周边，入口、屋檐和材料与现有街道相接。',
      signals: [signal('modernDistrict', 0.58, 0.6), signal('oldTownFabric', 0.62, 0.62)],
    },
    {
      label: '以木材和砖为主的新式建筑',
      description: '使用有触感的自然材料，结构现代但墙面和屋顶保留温暖色调。',
      signals: [signal('creativity', 0.72, 0.68), signal('strongIdentity', 0.7, 0.65)],
    },
  ]),
  createQuestion('architecture', 'modern-home-windows', 'architecture-modern-home-windows', '现代住宅的窗户和墙面，你更愿意怎样搭配？', [
    {
      label: '大面积玻璃和开放视野',
      description: '客厅尽量面向景观，白天采光充足，室内外边界较弱。',
      signals: [signal('modernDistrict', 0.82, 0.78), signal('sunshine', 0.7, 0.6)],
    },
    {
      label: '厚墙和小窗控制温度',
      description: '窗户更集中，墙面较厚，夏天遮阳和冬天保温更稳定。',
      signals: [signal('traditionalArchitecture', 0.65, 0.62), signal('seasonality', 0.62, 0.55)],
    },
    {
      label: '大阳台和可调遮阳',
      description: '窗户外有深阳台、百叶或遮阳板，可以根据天气调整开合。',
      signals: [signal('modernDistrict', 0.65, 0.65), signal('publicSpace', 0.58, 0.55)],
    },
  ]),
  createQuestion('architecture', 'material-touch', 'architecture-material-touch', '走在街上，你更愿意触摸到哪种墙面材料？', [
    {
      label: '有砌筑缝的砖墙',
      description: '砖块尺寸、灰缝和局部修补都清楚可见，墙面有细密纹理。',
      signals: [signal('traditionalArchitecture', 0.72, 0.7), signal('preservationPolicy', 0.55, 0.55)],
    },
    {
      label: '平整的素混凝土',
      description: '墙面以整体灰面和模板痕迹为主，线条简洁，接缝经过设计。',
      signals: [signal('modernDistrict', 0.75, 0.7), signal('creativity', 0.58, 0.55)],
    },
    {
      label: '带锈迹的钢和旧木板',
      description: '材料保留使用痕迹，颜色和质感不完全均匀，能看出建筑以前的功能。',
      signals: [signal('industrialHeritage', 0.82, 0.78), signal('adaptiveReuse', 0.62, 0.6)],
    },
  ]),
  createQuestion('architecture', 'city-color', 'architecture-city-color', '你希望街道建筑形成怎样的主色调？', [
    {
      label: '砖红、土黄和灰白',
      description: '墙面以温暖、偏自然的颜色为主，新旧建筑之间容易形成连续感。',
      signals: [signal('strongIdentity', 0.82, 0.78), signal('traditionalArchitecture', 0.68, 0.65)],
    },
    {
      label: '灰、黑和金属色',
      description: '街道整体偏冷，钢材、混凝土和深色窗框占主导。',
      signals: [signal('strongIdentity', 0.7, 0.68), signal('industrialHeritage', 0.65, 0.62)],
    },
    {
      label: '明快颜色点缀',
      description: '大面积墙面克制，但店面、阳台和公共建筑会用鲜艳颜色突出局部。',
      signals: [signal('creativity', 0.78, 0.72), signal('strongIdentity', 0.68, 0.65)],
    },
  ]),
  createQuestion('architecture', 'facade-texture', 'architecture-facade-texture', '你更希望建筑立面呈现哪种表面节奏？', [
    {
      label: '小尺寸构件密集排布',
      description: '砖、瓦、木格栅或百叶形成细密重复，近看有丰富阴影。',
      signals: [signal('traditionalArchitecture', 0.72, 0.68), signal('strongIdentity', 0.62, 0.6)],
    },
    {
      label: '大块面材和清楚接缝',
      description: '立面由大板、玻璃或混凝土组成，分缝少，整体轮廓简洁。',
      signals: [signal('modernDistrict', 0.82, 0.78), signal('creativity', 0.55, 0.52)],
    },
    {
      label: '金属框架和设备外露',
      description: '支架、管道或格栅成为立面的一部分，结构和使用痕迹直接可见。',
      signals: [signal('industrialHeritage', 0.8, 0.75), signal('modernDistrict', 0.58, 0.58)],
    },
  ]),
  createQuestion('architecture', 'street-signage', 'architecture-street-signage', '沿街店面的招牌，你更喜欢哪种做法？', [
    {
      label: '木板、布幔和手写招贴',
      description: '招牌尺寸不大，材料与老建筑接近，字号和图案有手工差异。',
      signals: [signal('traditionalArchitecture', 0.68, 0.65), signal('strongIdentity', 0.7, 0.65)],
    },
    {
      label: '统一金属灯箱',
      description: '招牌按街道规则排列，夜间发光，远距离也能辨认。',
      signals: [signal('urbanIntensity', 0.62, 0.58), signal('preservationPolicy', 0.2, 0.65)],
    },
    {
      label: '直接刷在墙上的旧字',
      description: '保留建筑原有墙面上褪色的商号或编号，不额外添加新招牌。',
      signals: [signal('industrialHeritage', 0.72, 0.68), signal('preservationPolicy', 0.72, 0.68)],
    },
  ]),
  createQuestion('architecture', 'building-age-mix', 'architecture-building-age-mix', '一条理想街道上，你希望建筑年代怎样混合？', [
    {
      label: '大多是老房子',
      description: '街道主要由传统住宅、旧商铺或旧公共建筑组成，新式建筑只做少量补充。',
      signals: [signal('traditionalArchitecture', 0.85, 0.8), signal('preservationPolicy', 0.72, 0.7)],
    },
    {
      label: '老厂房和新空间并排',
      description: '工业建筑保留骨架，旁边加入新的玻璃、钢构或住宅体量。',
      signals: [signal('industrialHeritage', 0.82, 0.78), signal('modernDistrict', 0.62, 0.6)],
    },
    {
      label: '大多是近年建筑',
      description: '街景以近年的住宅、办公楼和公共建筑为主，旧建筑只留下局部。',
      signals: [signal('modernDistrict', 0.88, 0.85), signal('urbanIntensity', 0.6, 0.55)],
    },
  ]),
  createQuestion('architecture', 'adaptive-reuse-type', 'architecture-adaptive-reuse-type', '以下三种旧建筑再利用方式，你最愿意经常使用哪一种？', [
    {
      label: '旧车站改成市场',
      description: '保留大跨度屋顶和站台，加入摊位、餐饮和公共座椅。',
      signals: [signal('adaptiveReuse', 0.88, 0.82), signal('industrialHeritage', 0.65, 0.62)],
    },
    {
      label: '旧学校改成社区中心',
      description: '保留教室和操场，增加图书馆、活动室和儿童空间。',
      signals: [signal('adaptiveReuse', 0.86, 0.82), signal('communityLife', 0.75, 0.68)],
    },
    {
      label: '旧仓库改成住宅',
      description: '在厂房结构中加入厨房、卧室和保温层，让旧空间成为长期住所。',
      signals: [signal('adaptiveReuse', 0.9, 0.85), signal('industrialHeritage', 0.72, 0.68)],
    },
  ]),
  createQuestion('architecture', 'old-building-comfort', 'architecture-old-building-comfort', '住进老建筑时，你更接受哪种舒适改造？', [
    {
      label: '室内全面加保温和新管线',
      description: '保留外墙和主要结构，内部增加隔热、地暖和新水电，居住标准接近新房。',
      signals: [signal('adaptiveReuse', 0.85, 0.8), signal('modernDistrict', 0.55, 0.55)],
    },
    {
      label: '尽量保留原门窗和构造',
      description: '接受部分温差和旧式细节，不愿用现代材料覆盖原有构件。',
      signals: [signal('preservationPolicy', 0.85, 0.8), signal('traditionalArchitecture', 0.72, 0.68)],
    },
    {
      label: '新旧构件明确分开',
      description: '老墙、木梁保持原样，新加的卫浴、楼梯和保温层以独立构件插入。',
      signals: [signal('adaptiveReuse', 0.78, 0.75), signal('creativity', 0.72, 0.68)],
    },
  ]),
  createQuestion('architecture', 'rooftop-form', 'architecture-rooftop-form', '从高处看街区，你更喜欢怎样的屋顶？', [
    {
      label: '连续坡屋顶和挑檐',
      description: '屋顶顺着街道展开，瓦面、屋脊和檐口形成规律轮廓。',
      signals: [signal('traditionalArchitecture', 0.88, 0.82), signal('oldTownFabric', 0.72, 0.68)],
    },
    {
      label: '可使用的平屋顶',
      description: '屋顶布置花园、晒台和活动空间，建筑顶部也成为公共生活的一部分。',
      signals: [signal('publicSpace', 0.8, 0.75), signal('modernDistrict', 0.7, 0.68)],
    },
    {
      label: '锯齿形工业屋顶',
      description: '一排排高窗和锯齿轮廓保留下来，能看出旧厂房的大跨度结构。',
      signals: [signal('industrialHeritage', 0.9, 0.85), signal('adaptiveReuse', 0.58, 0.6)],
    },
  ]),
  createQuestion('architecture', 'public-building-material', 'architecture-public-building-material', '新造一座日常使用的公共建筑，你更看重哪种材料策略？', [
    {
      label: '使用当地石材和木材',
      description: '墙面、屋檐和室内构件尽量取自附近材料，让建筑与原有建筑容易衔接。',
      signals: [signal('traditionalArchitecture', 0.68, 0.65), signal('strongIdentity', 0.75, 0.7)],
    },
    {
      label: '大跨度钢和混凝土',
      description: '结构清楚、室内空间开敞，适合市场、体育馆或大型展厅。',
      signals: [signal('modernDistrict', 0.78, 0.72), signal('industrialHeritage', 0.62, 0.6)],
    },
    {
      label: '旧建筑改造加入玻璃入口',
      description: '保留原有墙体和屋架，只在入口或中庭加入明显的现代构件。',
      signals: [signal('adaptiveReuse', 0.85, 0.8), signal('preservationPolicy', 0.66, 0.62)],
    },
  ]),
  createQuestion('architecture', 'street-wall-variation', 'architecture-street-wall-variation', '沿街建筑高度和退界，你更喜欢哪种排布？', [
    {
      label: '檐口高度接近、连续贴街',
      description: '建筑沿人行道连续展开，高度变化不剧烈，街道边界清楚。',
      signals: [signal('oldTownFabric', 0.82, 0.78), signal('traditionalArchitecture', 0.68, 0.65)],
    },
    {
      label: '高度错落、留出广场',
      description: '部分建筑后退形成小广场，楼高有明显变化，街道空间更开阔。',
      signals: [signal('modernDistrict', 0.78, 0.72), signal('publicSpace', 0.72, 0.68)],
    },
    {
      label: '几栋高层之间设置公共通道',
      description: '高层体量集中，地面层通过通道、骑楼或架空空地保持连通。',
      signals: [signal('urbanIntensity', 0.72, 0.65), signal('arcadeArchitecture', 0.68, 0.65)],
    },
  ]),
  createQuestion('architecture', 'heritage-newness-balance', 'architecture-heritage-newness-balance', '一座城市需要更新式建筑时，你更希望新旧比例怎样？', [
    {
      label: '以保留和修复为主',
      description: '大部分旧建筑继续使用，新式建筑只在空地和受损严重的位置补充。',
      signals: [signal('preservationPolicy', 0.92, 0.88), signal('traditionalArchitecture', 0.78, 0.72)],
    },
    {
      label: '旧建筑结构和新式建筑各占一半',
      description: '旧厂房、老住宅与新住宅、公共建筑交错出现，街道能看出多个年代。',
      signals: [signal('adaptiveReuse', 0.82, 0.78), signal('modernDistrict', 0.7, 0.68)],
    },
    {
      label: '以新造和重新规划为主',
      description: '旧建筑只保留少量代表，更多空间用于新住宅、道路和公共设施。',
      signals: [signal('modernDistrict', 0.9, 0.85), signal('strongIdentity', 0.2, 0.65)],
    },
  ]),
  createQuestion('architecture', 'renewal-tradeoff', 'architecture-renewal-tradeoff', '如果一处老街区必须更新，你更愿意怎样处理原有建筑？', [
    {
      label: '拆掉重做，只要新功能好用',
      description: '不考虑保留原有墙体或结构，直接按新住宅、商场或办公空间重建。',
      signals: [signal('traditionalArchitecture', 0.15, 0.75), signal('adaptiveReuse', 0.15, 0.75)],
    },
    {
      label: '保留一段外墙或屋架，其余重做',
      description: '让街道还认得出旧建筑轮廓，但内部和大部分体量换成新结构。',
      signals: [signal('traditionalArchitecture', 0.5, 0.68), signal('adaptiveReuse', 0.5, 0.68)],
    },
    {
      label: '尽量沿用原结构和材料，只补设备',
      description: '优先维修屋顶、墙体和门窗，新加部分只满足安全与使用需求。',
      signals: [signal('traditionalArchitecture', 0.85, 0.82), signal('adaptiveReuse', 0.88, 0.84)],
    },
  ]),
  createQuestion('architecture', 'covered-walkway', 'architecture-covered-walkway', '沿街步行遇到日晒或下雨时，你更愿意采用哪种通行方案？', [
    {
      label: '完全露天，只在树下或临时棚下躲雨',
      description: '接受沿街没有连续顶棚，步行路线主要依靠树木、雨伞和临时遮蔽。',
      signals: [signal('arcadeArchitecture', 0.15, 0.72), signal('walkability', 0.45, 0.62)],
    },
    {
      label: '只在一段商业街做有顶廊道',
      description: '在店铺最密集的一段设置檐廊，其余路段保持露天步行。',
      signals: [signal('arcadeArchitecture', 0.5, 0.68), signal('walkability', 0.65, 0.65)],
    },
    {
      label: '整条主街连续骑楼',
      description: '沿街建筑底层统一留出连续柱廊，整段路都能遮阳避雨。',
      signals: [signal('arcadeArchitecture', 0.9, 0.85), signal('walkability', 0.85, 0.78)],
    },
  ]),];
