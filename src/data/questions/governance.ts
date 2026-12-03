import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const governanceQuestions: Question[] = [
  createQuestion('governance', 'governance-plan-boundary', 'governance-plan-boundary', '一座城市制定长期空间规划时，哪些做法会让你更安心？', [
    {
      label: '先明确增长边界和开发顺序',
      description: '你希望本地扩张有节奏，公共设施和土地开发相互匹配。',
      signals: [signal('planningCulture', 0.9, 0.85), signal('compactUrban', 0.65, 0.5)],
    },
    {
      label: '预留学校、医院和公园用地',
      description: '你重视长期公共服务，不愿意等人口增长后再补缺口。',
      signals: [signal('planningCulture', 0.82, 0.75), signal('publicSpace', 0.72, 0.6)],
    },
    {
      label: '为产业变化保留可调整地块',
      description: '你希望规划既有方向感，也能给新工作和新企业留下空间。',
      signals: [signal('planningCulture', 0.75, 0.65), signal('opportunity', 0.62, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-mixed-use', 'governance-mixed-use', '你希望日常街区怎样安排不同功能？', [
    {
      label: '楼下开店、楼上是住宅',
      description: '你喜欢短距离完成购物、工作和回家，愿意接受街区里功能交织。',
      signals: [signal('planningCulture', 0.7, 0.6), signal('compactUrban', 0.8, 0.7)],
    },
    {
      label: '工作、吃饭和购物步行可达',
      description: '你希望日常出行依赖步行，不必为每件事跨越大片街区。',
      signals: [signal('planningCulture', 0.72, 0.6), signal('walkability', 0.78, 0.7)],
    },
    {
      label: '公共设施集中但不挤占生活街巷',
      description: '你喜欢把服务放在容易到达的位置，同时保留安静的居住尺度。',
      signals: [signal('planningCulture', 0.65, 0.55), signal('publicSpace', 0.75, 0.65)],
    },
  ]),
  createQuestion('governance', 'governance-phased-project', 'governance-phased-project', '面对一项需要多年建成的公共工程，你会看重哪些安排？', [
    {
      label: '分期开放，先解决最急需求',
      description: '你希望项目不必全部完工才开始产生实际作用。',
      signals: [signal('planningCulture', 0.8, 0.7), signal('publicSpace', 0.6, 0.45)],
    },
    {
      label: '公开时间表和预算调整',
      description: '你希望延期、增支和变更都有清楚解释。',
      signals: [signal('planningCulture', 0.75, 0.65), signal('openness', 0.65, 0.5)],
    },
    {
      label: '保留试运行和反馈修正阶段',
      description: '你愿意让使用者先体验，再根据问题调整设计。',
      signals: [signal('planningCulture', 0.7, 0.6), signal('communityLife', 0.6, 0.45)],
    },
  ]),
  createQuestion('governance', 'governance-green-canopy', 'governance-green-canopy', '绿色治理落到街道上，哪些具体措施对你有吸引力？', [
    {
      label: '增加树荫和连续绿化带',
      description: '你希望步行路径在炎热天气里也有阴凉和舒适感。',
      signals: [signal('greenGovernance', 0.9, 0.85), signal('green', 0.82, 0.75)],
    },
    {
      label: '改造透水地面和小型雨水花园',
      description: '你愿意用街道细节减轻积水和排水压力。',
      signals: [signal('greenGovernance', 0.82, 0.75), signal('water', 0.68, 0.55)],
    },
    {
      label: '给骑行和步行提供凉爽路线',
      description: '你希望绿色治理与日常出行方式直接结合。',
      signals: [signal('greenGovernance', 0.72, 0.6), signal('cyclingCulture', 0.55, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-waste-cycle', 'governance-waste-cycle', '社区层面的绿色治理，你愿意参与哪些做法？', [
    {
      label: '分类回收和定时清运',
      description: '你愿意遵守清楚规则，让垃圾处理稳定、可追踪。',
      signals: [signal('greenGovernance', 0.85, 0.75), signal('communityLife', 0.62, 0.45)],
    },
    {
      label: '旧物交换和维修再利用',
      description: '你希望物品继续使用，不把每次更换都当作丢弃。',
      signals: [signal('greenGovernance', 0.75, 0.65), signal('adaptiveReuse', 0.65, 0.5)],
    },
    {
      label: '公共堆肥或社区菜园',
      description: '你愿意参与把厨余和绿地管理连起来的社区项目。',
      signals: [signal('greenGovernance', 0.7, 0.6), signal('green', 0.7, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-clean-water-air', 'governance-clean-water-air', '如果城市要持续改善水和空气，你更支持哪些投入？', [
    {
      label: '管网和污水处理长期维护',
      description: '你愿意把钱花在不容易被看见、但决定平日质量的基础设施上。',
      signals: [signal('greenGovernance', 0.9, 0.85), signal('water', 0.7, 0.6)],
    },
    {
      label: '工业和交通排放的实时监测',
      description: '你希望污染信息透明，问题出现时能及时处理。',
      signals: [signal('greenGovernance', 0.82, 0.75), signal('safety', 0.6, 0.45)],
    },
    {
      label: '河岸、湿地和缓冲绿带修复',
      description: '你希望生态空间承担净化、蓄水和休闲等多重作用。',
      signals: [signal('greenGovernance', 0.78, 0.7), signal('natureAccess', 0.72, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-heritage-district', 'governance-heritage-district', '历史街区保护中，哪些具体做法会让你觉得保护是有效的？', [
    {
      label: '修缮立面、街巷和公共设施',
      description: '你希望保护不止停在建筑外观，也改善日常使用条件。',
      signals: [signal('preservationPolicy', 0.9, 0.85), signal('oldTownFabric', 0.82, 0.7)],
    },
    {
      label: '保留原有住户和小生意',
      description: '你重视街区的真实生活，不希望保护完成后只剩游客消费。',
      signals: [signal('preservationPolicy', 0.8, 0.7), signal('communityLife', 0.72, 0.6)],
    },
    {
      label: '让空置老建筑转为新用途',
      description: '你愿意通过新功能让历史空间持续被使用。',
      signals: [signal('preservationPolicy', 0.72, 0.6), signal('adaptiveReuse', 0.82, 0.7)],
    },
  ]),
  createQuestion('governance', 'governance-heritage-building', 'governance-heritage-building', '面对有价值的旧建筑，你更接受哪些使用方式？', [
    {
      label: '严格限制改动，优先作为公共文化空间',
      description: '你愿意为了保护真实性减少商业使用和结构改动。',
      signals: [signal('preservationPolicy', 0.85, 0.75), signal('heritage', 0.82, 0.7)],
    },
    {
      label: '保留外观，内部改造成办公或住宅',
      description: '你希望历史建筑继续承担现代生活功能。',
      signals: [signal('preservationPolicy', 0.75, 0.65), signal('adaptiveReuse', 0.82, 0.7)],
    },
    {
      label: '允许小规模修缮后继续原用途',
      description: '你看重建筑原本的使用方式，不希望保护变成完全冻结。',
      signals: [signal('preservationPolicy', 0.7, 0.6), signal('traditionalArchitecture', 0.65, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-memory', 'governance-memory', '城市更新时，哪些历史记忆值得优先保留？', [
    {
      label: '老市场、老店和日常路线',
      description: '你希望普通人的生活痕迹不被新商业完全替换。',
      signals: [signal('heritage', 0.8, 0.7), signal('marketCulture', 0.7, 0.55)],
    },
    {
      label: '工业厂房和设备痕迹',
      description: '你认为生产历史也是城市身份的一部分。',
      signals: [signal('industrialHeritage', 0.85, 0.75), signal('preservationPolicy', 0.7, 0.6)],
    },
    {
      label: '社区节庆、口述史和地名故事',
      description: '你希望记忆通过活动、讲述和日常称呼继续流传。',
      signals: [signal('heritage', 0.55, 0.65), signal('communityLife', 0.7, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-transit-housing', 'governance-transit-housing', '公共交通导向的居住区，你希望它具备哪些特点？', [
    {
      label: '轨交站点周边有较紧凑住宅',
      description: '你愿意用更紧凑的居住形式换取稳定、频繁的公共交通。',
      signals: [signal('transit', 0.88, 0.8), signal('compactUrban', 0.82, 0.7)],
    },
    {
      label: '站点步行范围内有商店和服务',
      description: '你喜欢下车后就能完成购物、吃饭和办事，不必二次接驳。',
      signals: [signal('transit', 0.82, 0.75), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '公交班次稳定，晚归也有保障',
      description: '你希望公共交通不只服务高峰，也能覆盖不规律作息。',
      signals: [signal('transit', 0.85, 0.75), signal('safety', 0.62, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-transit-priority', 'governance-transit-priority', '道路空间有限时，你更支持哪些公共交通安排？', [
    {
      label: '设置连续公交专用道',
      description: '你愿意让公交获得优先路权，以减少高峰时的不确定性。',
      signals: [signal('transit', 0.85, 0.75), signal('planningCulture', 0.7, 0.6)],
    },
    {
      label: '减少换乘距离和时间',
      description: '你看重线路之间的衔接，让一次出行不必反复等待。',
      signals: [signal('transit', 0.82, 0.75), signal('transportHub', 0.65, 0.5)],
    },
    {
      label: '给步行与骑行留出安全空间',
      description: '你希望公共交通之外，短距离出行也有可靠选择。',
      signals: [signal('transit', 0.7, 0.6), signal('cyclingCulture', 0.72, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-car-free', 'governance-car-free', '日常出行中，你愿意接受哪些减少开车的条件？', [
    {
      label: '家附近有高频公交',
      description: '只要班次可靠，你愿意把日常通勤交给公共交通。',
      signals: [signal('transit', 0.82, 0.75), signal('walkability', 0.7, 0.6)],
    },
    {
      label: '上学、看病和买菜都能坐车直达',
      description: '你希望公交线路覆盖生活必需，而不只是通勤走廊。',
      signals: [signal('transit', 0.78, 0.7), signal('publicSpace', 0.65, 0.5)],
    },
    {
      label: '主干道之间有安全的人行和骑行网络',
      description: '你愿意用步行和骑行替代一部分短途驾车。',
      signals: [signal('cyclingCulture', 0.78, 0.7), signal('walkability', 0.72, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-participation-meetings', 'governance-participation-meetings', '涉及街区改造时，哪些公共参与方式对你有效？', [
    {
      label: '方案公示后现场答疑',
      description: '你希望居民能直接追问影响、预算和施工安排。',
      signals: [signal('openness', 0.72, 0.6), signal('planningCulture', 0.75, 0.65)],
    },
    {
      label: '居民小组提出具体修改建议',
      description: '你愿意投入时间讨论细节，而不只做一次意见投票。',
      signals: [signal('communityLife', 0.78, 0.7), signal('planningCulture', 0.72, 0.6)],
    },
    {
      label: '对受影响人群做面对面访谈',
      description: '你希望参与机制能听见不常出席会议的人。',
      signals: [signal('openness', 0.68, 0.55), signal('safety', 0.55, 0.4)],
    },
  ]),
  createQuestion('governance', 'governance-participatory-budget', 'governance-participatory-budget', '社区有一笔可支配预算时，你希望怎样决定用途？', [
    {
      label: '居民投票选择公共空间改善',
      description: '你愿意让使用者直接决定最需要修补的地方。',
      signals: [signal('communityLife', 0.8, 0.7), signal('publicSpace', 0.78, 0.7)],
    },
    {
      label: '专业部门先评估再公开排序',
      description: '你希望意见表达建立在成本、维护和风险信息上。',
      signals: [signal('planningCulture', 0.75, 0.65), signal('openness', 0.65, 0.5)],
    },
    {
      label: '由不同街区代表共同协商',
      description: '你愿意通过持续协商平衡不同群体的需要。',
      signals: [signal('communityLife', 0.72, 0.6), signal('planningCulture', 0.7, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-transparency', 'governance-transparency', '公共项目的信息公开，你最希望看到哪些内容？', [
    {
      label: '预算、工期和验收结果可查',
      description: '你希望项目从立项到完工都能被持续核对。',
      signals: [signal('planningCulture', 0.8, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '规划和变更原因写得容易理解',
      description: '你关注普通居民能否看懂方案为什么变化。',
      signals: [signal('planningCulture', 0.75, 0.65), signal('openness', 0.72, 0.6)],
    },
    {
      label: '投诉和反馈有明确处理时限',
      description: '你希望意见被记录，并能在约定时间内得到回应。',
      signals: [signal('safety', 0.7, 0.55), signal('communityLife', 0.62, 0.45)],
    },
  ]),
  createQuestion('governance', 'governance-housing-target', 'governance-housing-target', '住房政策方面，哪些目标更符合你的期待？', [
    {
      label: '新增住房中包含可负担租赁',
      description: '你希望新开发不只服务高收入人群。',
      signals: [signal('affordability', 0.9, 0.85), signal('planningCulture', 0.7, 0.6)],
    },
    {
      label: '保留小户型和中低价房源',
      description: '你认为年轻人和小家庭需要更多面积适中、总价可控的选择。',
      signals: [signal('affordability', 0.82, 0.75), signal('familyFriendly', 0.65, 0.5)],
    },
    {
      label: '让不同收入家庭住在相邻社区',
      description: '你愿意通过住房布局减少居住隔离。',
      signals: [signal('affordability', 0.72, 0.6), signal('diversity', 0.7, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-housing-infill', 'governance-housing-infill', '城市增加住房时，你更接受哪些具体方式？', [
    {
      label: '在交通站点附近加密建设',
      description: '你愿意让更多人住在公共交通便利的地方。',
      signals: [signal('affordability', 0.72, 0.6), signal('transit', 0.82, 0.7)],
    },
    {
      label: '利用闲置厂房和旧办公楼改造',
      description: '你希望新增住房同时减少空置建筑和重复开发。',
      signals: [signal('affordability', 0.7, 0.6), signal('adaptiveReuse', 0.8, 0.7)],
    },
    {
      label: '在新社区同步配齐学校和商店',
      description: '你希望住房增长不只增加床位，也补齐家庭生活所需。',
      signals: [signal('affordability', 0.65, 0.5), signal('familyFriendly', 0.78, 0.65)],
    },
  ]),
  createQuestion('governance', 'governance-jobs-housing', 'governance-jobs-housing', '住房与工作地点之间，你希望规划解决哪些问题？', [
    {
      label: '减少跨城长距离通勤',
      description: '你希望工作和居住更接近，让日常时间不只消耗在路上。',
      signals: [signal('planningCulture', 0.72, 0.6), signal('transit', 0.55, 0.55)],
    },
    {
      label: '在新产业区附近配建住房',
      description: '你愿意让就业增长和住房供应同步发生。',
      signals: [signal('planningCulture', 0.75, 0.65), signal('affordability', 0.7, 0.6)],
    },
    {
      label: '提供混合用途街区方便就近就业',
      description: '你喜欢住、工作和日常服务在同一片区域里相互支撑。',
      signals: [signal('planningCulture', 0.7, 0.6), signal('opportunity', 0.62, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-flood', 'governance-flood', '面对暴雨和积水风险，你支持哪些城市韧性措施？', [
    {
      label: '建设蓄水空间和可淹没公园',
      description: '你愿意让部分公共空间在极端天气时承担蓄水功能。',
      signals: [signal('greenGovernance', 0.85, 0.75), signal('water', 0.82, 0.7)],
    },
    {
      label: '改造排水管网并定期演练',
      description: '你希望基础设施维护和应急反应都能被长期验证。',
      signals: [signal('safety', 0.8, 0.7), signal('greenGovernance', 0.72, 0.6)],
    },
    {
      label: '保留河岸缓冲带和透水地面',
      description: '你支持用自然空间减少极端降雨带来的冲击。',
      signals: [signal('greenGovernance', 0.78, 0.7), signal('natureAccess', 0.68, 0.55)],
    },
  ]),
  createQuestion('governance', 'governance-heat', 'governance-heat', '炎热天气增多时，哪些治理措施对你最有用？', [
    {
      label: '增加遮阴走廊和饮水点',
      description: '你希望步行路线在高温时段仍能安全使用。',
      signals: [signal('greenGovernance', 0.82, 0.75), signal('publicSpace', 0.7, 0.6)],
    },
    {
      label: '在密集街区补种树木',
      description: '你愿意优先改善缺少绿荫、人口密集的街道。',
      signals: [signal('greenGovernance', 0.85, 0.75), signal('green', 0.8, 0.7)],
    },
    {
      label: '开放夜间公共避暑空间',
      description: '你希望高温应对不只依靠家庭空调，也有公共选择。',
      signals: [signal('safety', 0.7, 0.55), signal('communityLife', 0.65, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-resilience-equity', 'governance-resilience-equity', '生态韧性项目落地时，你更在意哪些分配原则？', [
    {
      label: '优先改善风险最高、绿化最少的街区',
      description: '你愿意把有限资金先投向暴露风险更大的社区。',
      signals: [signal('greenGovernance', 0.85, 0.75), signal('green', 0.72, 0.6)],
    },
    {
      label: '不同社区享受相近的公园服务',
      description: '你希望生态设施不是少数街区独享。',
      signals: [signal('greenGovernance', 0.72, 0.6), signal('publicSpace', 0.75, 0.65)],
    },
    {
      label: '改造费用由受益范围共同承担',
      description: '你接受为共同受益的项目分担成本，但希望责任清楚。',
      signals: [signal('planningCulture', 0.7, 0.55), signal('greenGovernance', 0.65, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-community-role', 'governance-community-role', '社区治理中，你愿意参与哪些日常事务？', [
    {
      label: '公共空间维护和绿化认养',
      description: '你愿意投入一点固定时间，让共享空间保持可用。',
      signals: [signal('communityLife', 0.8, 0.7), signal('greenGovernance', 0.65, 0.5)],
    },
    {
      label: '邻里议事和安全巡查',
      description: '你愿意参与规则讨论，也关心社区里的实际问题。',
      signals: [signal('communityLife', 0.75, 0.65), signal('safety', 0.7, 0.55)],
    },
    {
      label: '节庆、互助和旧物交换活动',
      description: '你喜欢通过轻松活动建立邻里联系，而不只在会议里协作。',
      signals: [signal('communityLife', 0.72, 0.6), signal('festivalCulture', 0.6, 0.45)],
    },
  ]),
  createQuestion('governance', 'governance-service-access', 'governance-service-access', '公共服务布局时，你希望优先满足哪些可达性？', [
    {
      label: '步行范围内有诊所和社区服务',
      description: '你希望老人、儿童和没有车的人也能方便获得基础服务。',
      signals: [signal('planningCulture', 0.72, 0.6), signal('walkability', 0.72, 0.6)],
    },
    {
      label: '公共交通能覆盖学校、医院和市场',
      description: '你愿意用可靠公交把分散的服务连接起来。',
      signals: [signal('transit', 0.78, 0.7), signal('planningCulture', 0.68, 0.55)],
    },
    {
      label: '公共空间分布均衡而非集中在少数地段',
      description: '你希望不同社区都能拥有相近的休闲和活动条件。',
      signals: [signal('planningCulture', 0.7, 0.6), signal('publicSpace', 0.82, 0.7)],
    },
  ]),
  createQuestion('governance', 'governance-adaptive-planning', 'governance-adaptive-planning', '未来产业和人口变化不确定时，你更支持哪些规划策略？', [
    {
      label: '保留可转换的用地和建筑',
      description: '你希望空间不必为单一用途一次锁死，后续能调整。',
      signals: [signal('planningCulture', 0.8, 0.7), signal('adaptiveReuse', 0.75, 0.65)],
    },
    {
      label: '分阶段评估再扩大开发',
      description: '你愿意让新增建设先观察人口、交通和公共服务承载情况。',
      signals: [signal('planningCulture', 0.78, 0.68), signal('greenGovernance', 0.6, 0.45)],
    },
    {
      label: '配套公共服务随人口逐步补齐',
      description: '你希望教育、医疗和公共空间不会长期落后于住房增长。',
      signals: [signal('planningCulture', 0.72, 0.6), signal('familyFriendly', 0.65, 0.5)],
    },
  ]),
  createQuestion('governance', 'governance-green-cost', 'governance-green-cost', '长期生态治理需要成本时，你愿意接受哪些分担方式？', [
    {
      label: '通过税费支持稳定维护',
      description: '你愿意持续付费，换取绿化、水务和公共空间长期运转。',
      signals: [signal('greenGovernance', 0.85, 0.75), signal('planningCulture', 0.7, 0.6)],
    },
    {
      label: '用更低成本方案分阶段推进',
      description: '你希望先做可负担、能维护的部分，再逐步扩大范围。',
      signals: [signal('greenGovernance', 0.65, 0.5), signal('affordability', 0.72, 0.6)],
    },
    {
      label: '由开发项目和公共预算共同承担',
      description: '你认为新增开发和公共投入都应为生态设施负责。',
      signals: [signal('greenGovernance', 0.7, 0.55), signal('planningCulture', 0.75, 0.65)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-planning-density', 'governance-avoid-planning-density', '严格规划、紧凑街区和社区参与并不是你的优先项时，你会怎样选择？', [
    {
      label: '不需要严格规划，也不追求紧凑街区',
      description: '你偏好较宽松的空间和较少的规则约束，愿意接受土地利用效率低一些。',
      signals: [signal('planningCulture', 0.25, 0.75), signal('compactUrban', 0.25, 0.7)],
    },
    {
      label: '社区交往少一点，住房成本适中即可',
      description: '你不依赖频繁邻里活动，希望基本参与渠道存在但不过度打扰。',
      signals: [signal('communityLife', 0.25, 0.65), signal('affordability', 0.55, 0.6)],
    },
    {
      label: '希望规划更严格，也愿意承担更高住房成本',
      description: '你接受更强的空间约束和较高生活成本，换取有序、可预期的环境。',
      signals: [signal('planningCulture', 0.8, 0.7), signal('affordability', 0.25, 0.65)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-green-water', 'governance-avoid-green-water', '绿色和水系在城市里应占多大分量？', [
    {
      label: '不需要高规格绿化和水景，基础维护就够',
      description: '你更看重设施可用和成本可控，不要求大量景观空间。',
      signals: [signal('green', 0.25, 0.7), signal('water', 0.25, 0.65)],
    },
    {
      label: '绿化和水系适度即可，不必成为城市焦点',
      description: '你愿意保留基础生态空间，但不想为大规模景观持续投入。',
      signals: [signal('green', 0.55, 0.65), signal('water', 0.55, 0.6)],
    },
    {
      label: '骑行可少一些，公共广场保持基础水平即可',
      description: '你没有强烈的骑行偏好，也不需要大量集中活动场地。',
      signals: [signal('cyclingCulture', 0.25, 0.65), signal('publicSpace', 0.25, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-heritage-adaptation', 'governance-avoid-heritage-adaptation', '面对历史肌理和旧建筑改造，你愿意保留到什么程度？', [
    {
      label: '不需要太多历史保护，也不想保留大片旧城肌理',
      description: '你更愿意让空间适应新的生活，不把旧建筑当作必须坚守的特色。',
      signals: [signal('heritage', 0.25, 0.7), signal('oldTownFabric', 0.25, 0.7)],
    },
    {
      label: '传统建筑可以有，但旧建筑改造不必多',
      description: '你能接受少量传统空间，不希望频繁更新带来施工和生活变化。',
      signals: [signal('traditionalArchitecture', 0.25, 0.65), signal('adaptiveReuse', 0.25, 0.6)],
    },
    {
      label: '希望保留成片旧城，传统建筑也要有存在感',
      description: '你愿意让历史空间成为日常背景，并接受相应的维护成本。',
      signals: [signal('oldTownFabric', 0.55, 0.65), signal('traditionalArchitecture', 0.8, 0.7)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-industry-market-nature', 'governance-avoid-industry-market-nature', '工业遗产、市集和自然空间不是你的最爱时，哪些描述更准确？', [
    {
      label: '工业遗产和大型市集都可以少一点',
      description: '你更偏好普通商业和近期建设空间，不需要用旧产业或集市塑造日常。',
      signals: [signal('industrialHeritage', 0.25, 0.7), signal('marketCulture', 0.25, 0.65)],
    },
    {
      label: '市集和自然空间适度即可，不必到处都有',
      description: '你愿意偶尔使用，但不希望为此占用过多土地和维护预算。',
      signals: [signal('marketCulture', 0.55, 0.6), signal('natureAccess', 0.25, 0.6)],
    },
    {
      label: '工业遗产和自然空间适量保留即可',
      description: '你认为两者都能丰富城市，但不必成为治理投入的重点。',
      signals: [signal('industrialHeritage', 0.55, 0.6), signal('natureAccess', 0.55, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-open-opportunity', 'governance-avoid-open-opportunity', '开放交流、事业机会和多元社区对你有多重要？', [
    {
      label: '不需要城市特别开放，也不想追逐更多机会',
      description: '你更看重熟人社会和可预期生活，不愿意为快速变化付出额外精力。',
      signals: [signal('openness', 0.25, 0.7), signal('opportunity', 0.25, 0.65)],
    },
    {
      label: '社区多元可以少一些，安全秩序普通即可',
      description: '你不追求频繁接触不同背景的人，也希望治理不要过度强调管控。',
      signals: [signal('diversity', 0.25, 0.65), signal('safety', 0.25, 0.6)],
    },
    {
      label: '希望社区更多元，也愿意接受更多竞争机会',
      description: '你愿意为开放的环境承担变化和竞争，不追求完全稳定的熟人网络。',
      signals: [signal('diversity', 0.55, 0.65), signal('opportunity', 0.8, 0.7)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-transit-walk', 'governance-avoid-transit-walk', '公共交通、步行和家庭配套不占主导时，你会怎样取舍？', [
    {
      label: '不需要密集公交，也不依赖大型交通枢纽',
      description: '你愿意接受更分散的出行方式，不要求所有生活都围绕公交展开。',
      signals: [signal('transit', 0.25, 0.7), signal('transportHub', 0.25, 0.65)],
    },
    {
      label: '步行方便即可，家庭配套不必特别突出',
      description: '你重视短距离出行，但不要求城市为育儿和家庭活动投入很多公共预算。',
      signals: [signal('walkability', 0.55, 0.65), signal('familyFriendly', 0.25, 0.6)],
    },
    {
      label: '希望交通枢纽强，但日常步行要求一般',
      description: '你愿意依赖公共交通和城际连接，对街区步行体验没有额外要求。',
      signals: [signal('transportHub', 0.8, 0.7), signal('walkability', 0.25, 0.6)],
    },
  ]),
  createQuestion('governance', 'governance-avoid-protection-festival', 'governance-avoid-protection-festival', '绿色治理、历史保护和节庆活动应该占到什么位置？', [
    {
      label: '不需要长期绿色治理，历史保护也可以少一些',
      description: '你更愿意把预算放在眼前的基础服务，而不是长期生态和旧城维护。',
      signals: [signal('greenGovernance', 0.25, 0.7), signal('preservationPolicy', 0.25, 0.7)],
    },
    {
      label: '节庆活动普通即可，公共空间维持基础水平',
      description: '你不追求频繁的大型活动，也不需要大量集中广场。',
      signals: [signal('festivalCulture', 0.25, 0.65), signal('publicSpace', 0.25, 0.6)],
    },
    {
      label: '历史保护适中即可，节庆可以更活跃一些',
      description: '你愿意支持部分保护，也期望本地通过活动保持热闹。',
      signals: [signal('preservationPolicy', 0.55, 0.6), signal('festivalCulture', 0.8, 0.65)],
    },
  ]),];
