import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const economyQuestions: Question[] = [
  createQuestion('economy', 'economy-port-chain', 'economy-port-chain', '港区的日常运转中，哪些工作场景会让你觉得这座城市有持续活力？', [
    {
      label: '装卸、航运代理与仓储调度',
      description: '你喜欢围绕货物流转展开的稳定工作，也愿意接受航运节奏。',
      signals: [signal('portEconomy', 0.85, 0.8), signal('manufacturingEconomy', 0.45, 0.35)],
    },
    {
      label: '港区配套加工、设备维修与检测',
      description: '你更看重港区背后的实体制造和长期技术岗位。',
      signals: [signal('portEconomy', 0.6, 0.5), signal('manufacturingEconomy', 0.82, 0.75)],
    },
    {
      label: '货物流转背后的贸易、结算与信息服务',
      description: '你愿意做连接货主、企业和市场的工作，重视商务机会。',
      signals: [signal('portEconomy', 0.75, 0.65), signal('financialEconomy', 0.68, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-port-living', 'economy-port-living', '如果港区影响你的居住选择，你会看重哪些具体条件？', [
    {
      label: '稳定轮班和本地物流岗位',
      description: '你希望工作可预期，收入不必依赖单一热门行业。',
      signals: [signal('portEconomy', 0.8, 0.75), signal('affordability', 0.65, 0.45)],
    },
    {
      label: '临港制造带来的长期技能岗位',
      description: '你喜欢把设备、工艺和维修经验积累成职业能力。',
      signals: [signal('manufacturingEconomy', 0.85, 0.8), signal('portEconomy', 0.55, 0.45)],
    },
    {
      label: '航运开放带来的跨城商贸机会',
      description: '你愿意接触客户、供应链和不同市场的协作。',
      signals: [signal('portEconomy', 0.65, 0.55), signal('opportunity', 0.8, 0.7)],
    },
  ]),
  createQuestion('economy', 'economy-manufacturing-rhythm', 'economy-manufacturing-rhythm', '你愿意为了稳定制造业氛围接受哪些城市特点？', [
    {
      label: '工厂门类集中，工作节奏可预期',
      description: '你喜欢清晰的班次和长期积累的技术路线，不追求频繁换行业。',
      signals: [signal('manufacturingEconomy', 0.9, 0.9), signal('affordability', 0.7, 0.5)],
    },
    {
      label: '产业链长，换岗仍留在本行业',
      description: '你希望本地有足够多的配套企业，职业变化不必离开熟悉领域。',
      signals: [signal('manufacturingEconomy', 0.85, 0.8), signal('opportunity', 0.65, 0.55)],
    },
    {
      label: '小城尺度里住得离生产区不远',
      description: '你能接受通勤距离短、生活安静，但娱乐和商业选择相对有限。',
      signals: [signal('manufacturingEconomy', 0.7, 0.6), signal('slowPace', 0.65, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-manufacturing-upgrade', 'economy-manufacturing-upgrade', '制造业城市里，哪些升级方向会让你更愿意留下？', [
    {
      label: '自动化产线与设备维护',
      description: '你喜欢把机械、软件和现场经验结合起来的工作。',
      signals: [signal('manufacturingEconomy', 0.85, 0.8), signal('techEconomy', 0.7, 0.55)],
    },
    {
      label: '精密零部件与质量控制',
      description: '你重视工艺精度和稳定交付，愿意在细分领域长期深耕。',
      signals: [signal('manufacturingEconomy', 0.9, 0.8), signal('universityCity', 0.45, 0.3)],
    },
    {
      label: '工业设计和新产品试制',
      description: '你希望制造业不只有复制生产，也有设计和试验空间。',
      signals: [signal('creativity', 0.75, 0.65), signal('manufacturingEconomy', 0.7, 0.6)],
    },
  ]),
  createQuestion('economy', 'economy-resource-base', 'economy-resource-base', '矿产与能源产业存在感较强的城市，哪些生活或工作侧面你能接受？', [
    {
      label: '采矿、材料加工等实体岗位',
      description: '你不介意为稳定收入进入重实体行业，更看重岗位的长期性。',
      signals: [signal('resourceEconomy', 0.9, 0.85), signal('manufacturingEconomy', 0.6, 0.5)],
    },
    {
      label: '能源设施运维和安全管理',
      description: '你愿意接受规范严格的现场工作，并重视稳定与安全。',
      signals: [signal('resourceEconomy', 0.8, 0.75), signal('safety', 0.65, 0.45)],
    },
    {
      label: '围绕矿产与能源形成的高薪技术岗',
      description: '你愿意为了较高收入和专业机会接受产业结构较单一。',
      signals: [signal('resourceEconomy', 0.7, 0.6), signal('opportunity', 0.78, 0.65)],
    },
  ]),
  createQuestion('economy', 'economy-resource-transition', 'economy-resource-transition', '当矿产与能源产业需要转型时，你更愿意支持哪些具体路径？', [
    {
      label: '旧设备和材料回收再利用',
      description: '你希望转型从现有产业基础出发，减少浪费。',
      signals: [signal('resourceEconomy', 0.65, 0.55), signal('greenGovernance', 0.55, 0.55)],
    },
    {
      label: '环境修复和生态监测岗位',
      description: '你愿意把治理投入变成新的专业工作。',
      signals: [signal('greenGovernance', 0.8, 0.7), signal('resourceEconomy', 0.45, 0.4)],
    },
    {
      label: '把工业技术转成新制造',
      description: '你希望原有设备和技能继续支撑新的产品与产业。',
      signals: [signal('manufacturingEconomy', 0.75, 0.65), signal('resourceEconomy', 0.6, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-tech-density', 'economy-tech-density', '科技产业密集的区域，哪些日常更符合你的期待？', [
    {
      label: '研发园区与实验室组成的工作圈',
      description: '你喜欢专业化、知识密集的环境，愿意与研究和工程人员长期协作。',
      signals: [signal('techEconomy', 0.9, 0.85), signal('opportunity', 0.72, 0.6)],
    },
    {
      label: '创业公司密集，换项目和团队方便',
      description: '你愿意接受不确定性，看重快速尝试和重新组合的机会。',
      signals: [signal('techEconomy', 0.82, 0.75), signal('opportunity', 0.85, 0.75)],
    },
    {
      label: '研究机构、企业和服务业混在一起',
      description: '你喜欢知识生产不只发生在园区，也能进入咖啡馆、展馆和社区。',
      signals: [signal('techEconomy', 0.78, 0.7), signal('universityCity', 0.65, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-tech-direction', 'economy-tech-direction', '如果科技产业是城市名片，你希望它更偏哪类具体方向？', [
    {
      label: '硬件、芯片和智能装备',
      description: '你喜欢看得见、能落地的技术产品，也愿意接触制造现场。',
      signals: [signal('techEconomy', 0.88, 0.8), signal('manufacturingEconomy', 0.65, 0.5)],
    },
    {
      label: '软件、平台和数据服务',
      description: '你偏好轻盈、可远程协作且更新很快的工作内容。',
      signals: [signal('techEconomy', 0.85, 0.8), signal('opportunity', 0.65, 0.5)],
    },
    {
      label: '生命科学、材料或能源研究',
      description: '你愿意接受较长研发周期，重视实验室和专业机构。',
      signals: [signal('techEconomy', 0.82, 0.75), signal('universityCity', 0.7, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-finance-jobs', 'economy-finance-jobs', '金融业较强的城市，哪些职业与生活场景吸引你？', [
    {
      label: '银行、保险和资产管理',
      description: '你看重稳定机构、专业分工和清晰的职业阶梯。',
      signals: [signal('financialEconomy', 0.9, 0.85), signal('opportunity', 0.72, 0.6)],
    },
    {
      label: '支付、风控和金融科技',
      description: '你希望金融与技术和数据结合，工作在变化中保持竞争力。',
      signals: [signal('financialEconomy', 0.8, 0.75), signal('techEconomy', 0.72, 0.6)],
    },
    {
      label: '会计、法律和企业咨询',
      description: '你喜欢为不同企业解决具体问题，接触多行业信息。',
      signals: [signal('financialEconomy', 0.75, 0.65), signal('opportunity', 0.7, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-finance-effects', 'economy-finance-effects', '你会在意金融产业对城市日常产生哪些影响？', [
    {
      label: '办事和结算效率高',
      description: '你重视流程顺畅、信息清楚，愿意生活在服务高度专业化的地方。',
      signals: [signal('financialEconomy', 0.7, 0.6), signal('safety', 0.55, 0.35)],
    },
    {
      label: '商务会面、展览和跨城差旅多',
      description: '你喜欢与外部客户和协作方频繁往来，不排斥忙碌的商务节奏。',
      signals: [signal('financialEconomy', 0.75, 0.65), signal('transportHub', 0.55, 0.4)],
    },
    {
      label: '金融岗位带来的收入上限',
      description: '你愿意用较高竞争换取更大的收入和晋升空间。',
      signals: [signal('financialEconomy', 0.8, 0.7), signal('opportunity', 0.82, 0.72)],
    },
  ]),
  createQuestion('economy', 'economy-tourism-jobs', 'economy-tourism-jobs', '旅游产业占比高的城市，哪些工作或生活角色适合你？', [
    {
      label: '住宿、餐饮和游客服务',
      description: '你愿意与人高频接触，擅长让陌生人的短暂停留更顺畅。',
      signals: [signal('tourismEconomy', 0.9, 0.85), signal('food', 0.7, 0.55)],
    },
    {
      label: '景区运营、活动组织和讲解',
      description: '你喜欢把地方故事、现场管理和公共服务结合起来。',
      signals: [signal('tourismEconomy', 0.85, 0.75), signal('performingArts', 0.55, 0.4)],
    },
    {
      label: '旅游内容、路线和品牌推广',
      description: '你更愿意做创意和传播工作，观察游客如何理解一座城市。',
      signals: [signal('tourismEconomy', 0.75, 0.65), signal('creativity', 0.7, 0.6)],
    },
  ]),
  createQuestion('economy', 'economy-tourism-season', 'economy-tourism-season', '你愿意接受旅游城市哪些季节性变化？', [
    {
      label: '旺季忙碌，淡季恢复安静',
      description: '你能接受收入和街道热度随季节起伏，也珍惜淡季的空闲。',
      signals: [signal('tourismEconomy', 0.8, 0.7), signal('seasonality', 0.7, 0.55)],
    },
    {
      label: '游客带来更丰富的餐饮选择',
      description: '你愿意让饮食市场因外来需求变得多样，即使热门店更拥挤。',
      signals: [signal('tourismEconomy', 0.75, 0.65), signal('food', 0.75, 0.6)],
    },
    {
      label: '老街区被持续使用而不是空置',
      description: '你愿意旅游活动为旧城带来人气和维护资金。',
      signals: [signal('tourismEconomy', 0.65, 0.55), signal('heritage', 0.7, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-agriculture-base', 'economy-agriculture-base', '农业底色明显的城市，哪些产业图景会让你愿意生活？', [
    {
      label: '田间生产与农产品供应稳定',
      description: '你喜欢生活与土地、季节和食物来源保持直接联系。',
      signals: [signal('agricultureEconomy', 0.9, 0.85), signal('affordability', 0.65, 0.5)],
    },
    {
      label: '食品加工和冷链物流形成链条',
      description: '你希望农业不只停在种植环节，也有稳定加工与配送岗位。',
      signals: [signal('agricultureEconomy', 0.78, 0.7), signal('manufacturingEconomy', 0.65, 0.5)],
    },
    {
      label: '农业技术、育种和农机服务',
      description: '你愿意把技术应用到生产现场，关注效率和长期改进。',
      signals: [signal('agricultureEconomy', 0.8, 0.7), signal('techEconomy', 0.62, 0.45)],
    },
  ]),
  createQuestion('economy', 'economy-agriculture-daily', 'economy-agriculture-daily', '农业与日常生活连接时，你更看重哪些具体环节？', [
    {
      label: '能买到当季食材',
      description: '你希望市场和餐桌能感受到生产节奏，而不是一年四季都一样。',
      signals: [signal('agricultureEconomy', 0.75, 0.65), signal('marketCulture', 0.65, 0.5)],
    },
    {
      label: '城郊有采摘和体验活动',
      description: '你喜欢在周末进入生产现场，了解食物从哪里来。',
      signals: [signal('agricultureEconomy', 0.72, 0.6), signal('tourismEconomy', 0.6, 0.45)],
    },
    {
      label: '农产品有本地加工和品牌',
      description: '你希望生产者能靠加工、包装和稳定销售获得更多回报。',
      signals: [signal('agricultureEconomy', 0.68, 0.55), signal('creativity', 0.58, 0.4)],
    },
  ]),
  createQuestion('economy', 'economy-university-life', 'economy-university-life', '大学城的哪些日常会让你觉得生活有内容？', [
    {
      label: '校园讲座、图书馆和公开课',
      description: '你喜欢让学习条件进入日常，即使已经离开校园也愿意继续使用。',
      signals: [signal('universityCity', 0.9, 0.85), signal('creativity', 0.62, 0.45)],
    },
    {
      label: '学生社团、演出和小型展览',
      description: '你希望年轻人和实验性活动持续给城市带来新鲜感。',
      signals: [signal('universityCity', 0.78, 0.7), signal('indieCulture', 0.7, 0.55)],
    },
    {
      label: '年轻人才带来的兼职与创业机会',
      description: '你愿意围绕学生和毕业生形成灵活的工作与消费市场。',
      signals: [signal('universityCity', 0.7, 0.6), signal('opportunity', 0.75, 0.6)],
    },
  ]),
  createQuestion('economy', 'economy-university-links', 'economy-university-links', '你希望大学与城市之间有哪些具体连接？', [
    {
      label: '企业实习和校企协作项目',
      description: '你希望学生能在本地接触真实项目，企业也能找到合适人才。',
      signals: [signal('universityCity', 0.78, 0.7), signal('opportunity', 0.72, 0.6)],
    },
    {
      label: '科研成果转化和试验平台',
      description: '你喜欢研究机构与产业共享设备、数据和试验条件。',
      signals: [signal('universityCity', 0.8, 0.7), signal('techEconomy', 0.78, 0.65)],
    },
    {
      label: '面向居民开放的继续教育',
      description: '你希望大学不只服务学生，也能帮助不同年龄的人学习新技能。',
      signals: [signal('universityCity', 0.7, 0.6), signal('communityLife', 0.65, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-market-daily', 'economy-market-daily', '日常市集里，哪些场景会让你更愿意常去？', [
    {
      label: '固定菜场、熟食摊和早餐铺',
      description: '你喜欢稳定、熟人化的日常采购，也愿意在摊位前慢慢挑选。',
      signals: [signal('marketCulture', 0.9, 0.85), signal('food', 0.72, 0.6)],
    },
    {
      label: '农户直销和当季摊位',
      description: '你希望缩短食物从生产到餐桌的距离，了解产地和种植方式。',
      signals: [signal('marketCulture', 0.78, 0.7), signal('agricultureEconomy', 0.68, 0.5)],
    },
    {
      label: '修鞋、配钥匙等生活服务',
      description: '你喜欢市集不只卖东西，也能解决日常小问题、维持邻里往来。',
      signals: [signal('marketCulture', 0.68, 0.55), signal('communityLife', 0.72, 0.65)],
    },
  ]),
  createQuestion('economy', 'economy-market-specialty', 'economy-market-specialty', '周末市集如果保留不同特色，哪些摊位会吸引你？', [
    {
      label: '手作、旧物和收藏摊',
      description: '你愿意慢慢翻找有个人风格的物件，也喜欢与创作者交流。',
      signals: [signal('marketCulture', 0.8, 0.7), signal('creativity', 0.7, 0.6)],
    },
    {
      label: '现做食品和特色小吃',
      description: '你逛市集时最在意现场气味、口味和即时体验。',
      signals: [signal('marketCulture', 0.78, 0.7), signal('food', 0.78, 0.65)],
    },
    {
      label: '二手交易和邻里交换',
      description: '你愿意让闲置物品重新流通，也看重低成本的社区互动。',
      signals: [signal('marketCulture', 0.7, 0.6), signal('communityLife', 0.68, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-market-spaces', 'economy-market-spaces', '市集与城市空间结合时，你更看重哪些体验？', [
    {
      label: '步行可达的固定市场',
      description: '你希望买菜和闲逛可以成为每天顺路完成的日常。',
      signals: [signal('marketCulture', 0.75, 0.65), signal('walkability', 0.7, 0.6)],
    },
    {
      label: '广场或空地上的临时集市',
      description: '你喜欢公共空间在不同日期切换用途，给街区带来变化。',
      signals: [signal('marketCulture', 0.7, 0.6), signal('publicSpace', 0.75, 0.65)],
    },
    {
      label: '与老建筑、旧仓库结合的市集',
      description: '你希望旧空间通过新使用继续留在城市生活里。',
      signals: [signal('marketCulture', 0.65, 0.55), signal('adaptiveReuse', 0.7, 0.6)],
    },
  ]),
  createQuestion('economy', 'economy-cost-housing', 'economy-cost-housing', '在住房成本与工作机会之间，你愿意接受哪些具体取舍？', [
    {
      label: '房租较低但岗位类型更单一',
      description: '你更看重稳定和可负担，愿意为此接受较窄的行业选择。',
      signals: [signal('affordability', 0.9, 0.85), signal('manufacturingEconomy', 0.62, 0.45)],
    },
    {
      label: '房租较高但换工作更方便',
      description: '你愿意承担更高生活成本，换取更密集的职位和协作机会。',
      signals: [signal('affordability', 0.25, 0.7), signal('opportunity', 0.9, 0.8)],
    },
    {
      label: '住得远一些但通勤成本可控',
      description: '你愿意用一段通勤换取更低房租，但希望公共交通可靠。',
      signals: [signal('affordability', 0.72, 0.65), signal('transit', 0.7, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-cost-daily', 'economy-cost-daily', '日常生活成本变化时，你最愿意主动调整哪些部分？', [
    {
      label: '缩小住房面积以靠近工作',
      description: '你愿意牺牲空间，减少通勤和额外交通支出。',
      signals: [signal('affordability', 0.7, 0.6), signal('transit', 0.65, 0.5)],
    },
    {
      label: '减少外食和娱乐以保留储蓄',
      description: '你更重视财务余量，愿意把消费集中在必要生活上。',
      signals: [signal('affordability', 0.82, 0.7), signal('food', 0.4, 0.3)],
    },
    {
      label: '接受较高物价换取更完整的服务',
      description: '你愿意为便利、选择和文化生活支付更高日常成本。',
      signals: [signal('affordability', 0.3, 0.55), signal('publicSpace', 0.65, 0.45)],
    },
  ]),
  createQuestion('economy', 'economy-cost-savings', 'economy-cost-savings', '一座城市生活成本更低，你最看重省下来的钱用在哪里？', [
    {
      label: '更宽松的住房和时间',
      description: '你希望租金压力小一些，也不必用全部精力换收入。',
      signals: [signal('affordability', 0.85, 0.75), signal('slowPace', 0.65, 0.5)],
    },
    {
      label: '更多家庭储蓄和育儿余量',
      description: '你希望家庭开支有余地，面对教育和照护支出时更从容。',
      signals: [signal('affordability', 0.8, 0.7), signal('familyFriendly', 0.75, 0.65)],
    },
    {
      label: '更多钱用于学习和兴趣',
      description: '你愿意把低成本带来的余钱投入课程、爱好和新的尝试。',
      signals: [signal('affordability', 0.72, 0.6), signal('creativity', 0.7, 0.55)],
    },
  ]),
  createQuestion('economy', 'economy-opportunity-move', 'economy-opportunity-move', '工作机会方面，哪些具体变化值得你搬去另一座城市？', [
    {
      label: '同类岗位更多，失业风险更低',
      description: '你希望换工作时不必离开熟悉行业，稳定感比新鲜感更重要。',
      signals: [signal('opportunity', 0.9, 0.85), signal('manufacturingEconomy', 0.6, 0.45)],
    },
    {
      label: '能进入新的行业或更快的晋升通道',
      description: '你愿意重新学习，用更高强度的工作环境换取成长速度。',
      signals: [signal('opportunity', 0.85, 0.8), signal('urbanIntensity', 0.65, 0.5)],
    },
    {
      label: '更容易创业或找到协作伙伴',
      description: '你看重人才、客户和供应商的聚集，愿意承担尝试失败的风险。',
      signals: [signal('opportunity', 0.8, 0.75), signal('techEconomy', 0.65, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-opportunity-cost', 'economy-opportunity-cost', '你愿意承担哪些成本来换取更好的机会？', [
    {
      label: '更长通勤和更高房租',
      description: '你愿意用时间和居住成本换取更多职位与收入空间。',
      signals: [signal('opportunity', 0.8, 0.7), signal('affordability', 0.25, 0.55)],
    },
    {
      label: '更激烈的竞争和更快节奏',
      description: '你能接受高压环境，希望自己在密集协作中快速成长。',
      signals: [signal('opportunity', 0.85, 0.75), signal('urbanIntensity', 0.8, 0.6)],
    },
    {
      label: '更频繁的搬迁和重新适应',
      description: '你愿意跟随项目和行业变化移动，把适应新环境视为机会的一部分。',
      signals: [signal('opportunity', 0.75, 0.65), signal('openness', 0.65, 0.5)],
    },
  ]),
  createQuestion('economy', 'economy-opportunity-range', 'economy-opportunity-range', '如果机会并不集中在单一行业，你更希望本地具备哪些特征？', [
    {
      label: '制造、服务和研发都有岗位',
      description: '你喜欢多种产业并存，换工作时不必完全重启职业。',
      signals: [signal('opportunity', 0.8, 0.7), signal('manufacturingEconomy', 0.65, 0.5)],
    },
    {
      label: '小企业多，转岗不必离开城市',
      description: '你看重本地商业网络和熟人介绍带来的灵活机会。',
      signals: [signal('opportunity', 0.75, 0.65), signal('communityLife', 0.55, 0.4)],
    },
    {
      label: '大学和培训机构能持续补充技能',
      description: '你希望职业变化时，城市里有再学习和转行的支持。',
      signals: [signal('opportunity', 0.7, 0.6), signal('universityCity', 0.72, 0.6)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-heavy-base', 'economy-avoid-heavy-base', '如果一座城市不准备把某类产业做成主业，哪些选择更符合你的偏好？', [
    {
      label: '不需要大型港区，也不追求制造业主导',
      description: '日常配送和普通生产够用即可，你更看重安静与稳定。',
      signals: [signal('portEconomy', 0.2, 0.8), signal('manufacturingEconomy', 0.2, 0.8)],
    },
    {
      label: '矿产能源和科技园区都可以少一些',
      description: '你不希望这两类产业决定城市节奏，只要基本岗位存在。',
      signals: [signal('resourceEconomy', 0.25, 0.75), signal('techEconomy', 0.2, 0.75)],
    },
    {
      label: '金融中心和快速晋升机会都不是必需',
      description: '你更愿意做稳定工作，不把高收入和高竞争放在首位。',
      signals: [signal('financialEconomy', 0.25, 0.75), signal('opportunity', 0.2, 0.75)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-tourism-campus', 'economy-avoid-tourism-campus', '旅游、农业和校园氛围都不是你的首选时，哪些描述更贴近你？', [
    {
      label: '不需要旅游和农业体验成为日常',
      description: '你更在意普通生活服务，不想让季节客流和农事活动影响节奏。',
      signals: [signal('tourismEconomy', 0.2, 0.8), signal('agricultureEconomy', 0.2, 0.8)],
    },
    {
      label: '不想住在大学城，也宁可社区交往少一点',
      description: '你偏好安静、边界清楚的生活，不需要频繁参与校园或邻里活动。',
      signals: [signal('universityCity', 0.2, 0.8), signal('communityLife', 0.25, 0.65)],
    },
    {
      label: '旅游和农业有适度存在即可，不必成为主色',
      description: '你愿意偶尔参与，但不期望本地围绕游客或农事运转。',
      signals: [signal('tourismEconomy', 0.55, 0.7), signal('agricultureEconomy', 0.55, 0.7)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-market-heritage', 'economy-avoid-market-heritage', '面对市集、创意产业和历史街区，你愿意保留到什么程度？', [
    {
      label: '不需要特色市集和创意产业，普通商业就够',
      description: '你偏好日常、直接的消费方式，不想为概念和氛围额外付费。',
      signals: [signal('marketCulture', 0.25, 0.75), signal('creativity', 0.25, 0.7)],
    },
    {
      label: '对食物文化和历史街区都希望克制一些',
      description: '你可以接受普通餐馆和旧建筑，但不希望它们占据太多城市注意力。',
      signals: [signal('food', 0.25, 0.7), signal('heritage', 0.25, 0.7)],
    },
    {
      label: '老建筑少一点也没关系，保留适量旧城记忆即可',
      description: '你愿意保留少量有代表性的空间，但不想为了历史感牺牲日常便利。',
      signals: [signal('adaptiveReuse', 0.25, 0.65), signal('heritage', 0.55, 0.65)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-culture-family', 'economy-avoid-culture-family', '文化演出和家庭配套在你心里占多大分量？', [
    {
      label: '不需要独立文化和先锋演出，主流活动就够',
      description: '你更愿意看稳定、易懂的活动，不追求小众表达。',
      signals: [signal('indieCulture', 0.25, 0.7), signal('performingArts', 0.25, 0.7)],
    },
    {
      label: '希望演出丰富，但家庭活动可以少一些',
      description: '你愿意为表演和夜生活付出时间，不把亲子活动当作选址重点。',
      signals: [signal('indieCulture', 0.55, 0.6), signal('performingArts', 0.8, 0.7)],
    },
    {
      label: '家庭配套普通即可，安全也不必额外强调',
      description: '你能接受一般水平的照护和秩序，不想让这些因素主导选择。',
      signals: [signal('familyFriendly', 0.25, 0.65), signal('safety', 0.25, 0.65)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-green-transit', 'economy-avoid-green-transit', '如果绿色空间和公共交通不是你的首要条件，哪些选择更自然？', [
    {
      label: '绿化和公共广场都不是选址重点',
      description: '你更在意室内空间和日常效率，不要求大量公园与活动场地。',
      signals: [signal('greenGovernance', 0.25, 0.7), signal('publicSpace', 0.25, 0.65)],
    },
    {
      label: '公共交通可少一些，但步行要舒适',
      description: '你不依赖密集公交，更希望短距离走路方便、安全。',
      signals: [signal('transit', 0.25, 0.7), signal('walkability', 0.55, 0.65)],
    },
    {
      label: '愿意依赖小汽车，不追求密集步行街区',
      description: '你能接受分散布局和较大出行半径，不希望街区过度拥挤。',
      signals: [signal('walkability', 0.25, 0.7), signal('urbanIntensity', 0.25, 0.65)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-speed-season', 'economy-avoid-speed-season', '交通连接、季节变化和生活节奏，你愿意怎样取舍？', [
    {
      label: '不需要高铁枢纽，也不追求慢生活',
      description: '你更在意本地日常运转，不期望本地被交通节点或慢生活标签定义。',
      signals: [signal('transportHub', 0.2, 0.7), signal('slowPace', 0.25, 0.65)],
    },
    {
      label: '交通连接强一些，但季节变化少一些',
      description: '你愿意频繁出行，也希望天气和生活节奏更平稳。',
      signals: [signal('transportHub', 0.8, 0.7), signal('seasonality', 0.25, 0.65)],
    },
    {
      label: '季节变化适中，慢节奏也适度存在',
      description: '你希望生活有变化但不过度剧烈，同时保留从容的日常。',
      signals: [signal('seasonality', 0.55, 0.65), signal('slowPace', 0.8, 0.7)],
    },
  ]),
  createQuestion('economy', 'economy-avoid-openness-cost', 'economy-avoid-openness-cost', '城市开放度、住房成本和安全感之间，哪些描述更贴近你？', [
    {
      label: '不需要城市特别开放，也不想大量改造旧建筑',
      description: '你偏好熟悉、稳定的环境，不愿意为了外来交流频繁改变街区。',
      signals: [signal('openness', 0.25, 0.7), signal('adaptiveReuse', 0.55, 0.6)],
    },
    {
      label: '希望开放，但不追求金融中心的节奏',
      description: '你喜欢多元交流，也不想让高竞争和高成本主导生活。',
      signals: [signal('openness', 0.8, 0.7), signal('financialEconomy', 0.55, 0.65)],
    },
    {
      label: '安全感要强，家庭配套普通即可',
      description: '你希望秩序可靠，但不要求城市为家庭活动投入过多公共预算。',
      signals: [signal('safety', 0.8, 0.7), signal('familyFriendly', 0.55, 0.6)],
    },
  ]),];
