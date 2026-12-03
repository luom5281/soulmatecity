import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const networksQuestions: Question[] = [
  createQuestion('networks', 'networks-regional-services', 'networks-regional-services', '区域枢纽型城市，哪些功能会让你觉得便利？', [
    {
      label: '医疗、教育和商业服务集中',
      description: '你希望在一座城市里完成多数专业事务，不必频繁远行。',
      signals: [signal('regionalHub', 0.88, 0.8), signal('opportunity', 0.65, 0.5)],
    },
    {
      label: '周边地区的人来这里办事和换乘',
      description: '你喜欢城市承担服务与连接角色，也接受更高的人流密度。',
      signals: [signal('regionalHub', 0.82, 0.75), signal('transportHub', 0.75, 0.65)],
    },
    {
      label: '工作、展览和协作机会比一般城市多',
      description: '你看重跨行业交流，希望本地能持续吸引项目和人才。',
      signals: [signal('regionalHub', 0.78, 0.7), signal('opportunity', 0.82, 0.7)],
    },
  ]),
  createQuestion('networks', 'networks-hub-scale', 'networks-hub-scale', '你愿意接受区域枢纽带来的哪些城市特征？', [
    {
      label: '更密集的人流和商业',
      description: '你喜欢街区和公共服务保持较高使用强度，即使环境更嘈杂。',
      signals: [signal('regionalHub', 0.75, 0.65), signal('urbanIntensity', 0.75, 0.6)],
    },
    {
      label: '更多跨城事务和商务出差',
      description: '你愿意把一部分时间用于往返协作方、客户和会议。',
      signals: [signal('regionalHub', 0.7, 0.6), signal('internationalLinks', 0.6, 0.5)],
    },
    {
      label: '更大的服务范围与更高房租',
      description: '你愿意用较高居住成本换取集中服务和更多机会。',
      signals: [signal('regionalHub', 0.72, 0.6), signal('affordability', 0.25, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-service-depth', 'networks-service-depth', '如果城市承担周边服务功能，你希望它补强哪些方面？', [
    {
      label: '专科医疗和职业教育',
      description: '你希望本地提供更专业、更长期的服务，而不只满足日常需求。',
      signals: [signal('regionalHub', 0.78, 0.7), signal('universityCity', 0.65, 0.5)],
    },
    {
      label: '行政、法律和商务服务',
      description: '你看重企业和居民处理复杂事务时的专业支持。',
      signals: [signal('regionalHub', 0.75, 0.65), signal('financialEconomy', 0.65, 0.5)],
    },
    {
      label: '文化场馆和周末活动',
      description: '你希望枢纽城市也能为周边居民提供可参与的文化生活。',
      signals: [signal('regionalHub', 0.68, 0.55), signal('museumScene', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-rail-access', 'networks-rail-access', '铁路连接会怎样影响你选择居住地？', [
    {
      label: '高频列车能当天往返周边城市',
      description: '你愿意把生活半径扩大到另一座城市，只要往返稳定。',
      signals: [signal('transportHub', 0.9, 0.85), signal('regionalHub', 0.7, 0.6)],
    },
    {
      label: '车站与本地公交、步行网络衔接好',
      description: '你看重长途到达后能迅速进入日常交通，不被站点孤立。',
      signals: [signal('transportHub', 0.82, 0.75), signal('transit', 0.8, 0.7)],
    },
    {
      label: '夜车和早班车覆盖更多出行时段',
      description: '你希望临时出差、探亲和早起晚归都有可用选择。',
      signals: [signal('transportHub', 0.78, 0.7), signal('opportunity', 0.6, 0.45)],
    },
  ]),
  createQuestion('networks', 'networks-air-access', 'networks-air-access', '航空连接较强时，你更看重哪些实际便利？', [
    {
      label: '航线覆盖常用出差和探亲方向',
      description: '你希望减少中转，把时间留给工作和家人。',
      signals: [signal('internationalLinks', 0.85, 0.75), signal('transportHub', 0.8, 0.7)],
    },
    {
      label: '机场到市区有稳定快速的公共交通',
      description: '你重视机场与城市日常之间的可达性，不希望每次出行都依赖接送。',
      signals: [signal('transportHub', 0.82, 0.75), signal('transit', 0.75, 0.65)],
    },
    {
      label: '能直飞更多跨区域目的地',
      description: '你愿意把城市当作出发节点，频繁前往不同区域工作和旅行。',
      signals: [signal('internationalLinks', 0.78, 0.7), signal('regionalHub', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-interchange', 'networks-interchange', '交通枢纽周边，你希望获得哪些日常体验？', [
    {
      label: '长途、城际和市内交通换乘集中',
      description: '你希望不同交通方式之间少走冤枉路，换乘信息清楚。',
      signals: [signal('transportHub', 0.9, 0.85), signal('transit', 0.82, 0.75)],
    },
    {
      label: '站内有清楚的指引和等候空间',
      description: '你愿意在客流较大的枢纽停留，但希望秩序和舒适度可靠。',
      signals: [signal('transportHub', 0.7, 0.6), signal('safety', 0.62, 0.5)],
    },
    {
      label: '站外能步行到商店和住宿',
      description: '你希望交通节点也成为方便停留、吃饭和办事的城市空间。',
      signals: [signal('transportHub', 0.72, 0.6), signal('walkability', 0.75, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-frequent-travel', 'networks-frequent-travel', '跨城出行频繁的生活，你愿意接受哪些安排？', [
    {
      label: '高铁或城际早出晚归',
      description: '你愿意用较长通勤半径换取工作、客户或家庭联系。',
      signals: [signal('transportHub', 0.82, 0.75), signal('opportunity', 0.65, 0.5)],
    },
    {
      label: '夜间航班和跨时区沟通',
      description: '你能接受不规则作息，也希望本地有全天候连接能力。',
      signals: [signal('internationalLinks', 0.78, 0.7), signal('transportHub', 0.65, 0.5)],
    },
    {
      label: '在车站附近居住以减少接驳',
      description: '你愿意住在交通节点周边，用密度和便利换取时间。',
      signals: [signal('transportHub', 0.72, 0.6), signal('transit', 0.7, 0.55)],
    },
  ]),
  createQuestion('networks', 'networks-trade-links', 'networks-trade-links', '国际连接强的城市，哪些贸易场景会让你觉得有活力？', [
    {
      label: '航运、口岸和跨境物流',
      description: '你喜欢实体货物流转带来的岗位、服务与城市节奏。',
      signals: [signal('portEconomy', 0.82, 0.7), signal('internationalLinks', 0.85, 0.75)],
    },
    {
      label: '跨境结算和商务服务',
      description: '你愿意从事连接企业、市场和规则的专业工作。',
      signals: [signal('financialEconomy', 0.8, 0.7), signal('internationalLinks', 0.72, 0.6)],
    },
    {
      label: '进口商品和多元供应链',
      description: '你喜欢日常市场里能看到更多商品来源和商业选择。',
      signals: [signal('internationalLinks', 0.75, 0.65), signal('marketCulture', 0.6, 0.45)],
    },
  ]),
  createQuestion('networks', 'networks-education-links', 'networks-education-links', '国际教育与交流方面，你更期待哪些机会？', [
    {
      label: '高校之间的联合课程和交换',
      description: '你希望学生和研究者能在不同机构之间持续流动。',
      signals: [signal('internationalLinks', 0.82, 0.7), signal('universityCity', 0.82, 0.7)],
    },
    {
      label: '面向居民的多语言活动',
      description: '你愿意在社区、图书馆和文化空间接触不同语言与背景。',
      signals: [signal('internationalLinks', 0.7, 0.6), signal('diversity', 0.72, 0.6)],
    },
    {
      label: '国际会议、访学和短期研究',
      description: '你喜欢城市周期性聚集外部专业人士，带来新的协作机会。',
      signals: [signal('internationalLinks', 0.78, 0.68), signal('opportunity', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-cultural-exchange', 'networks-cultural-exchange', '多元文化交往中，哪些场景会让你愿意参与？', [
    {
      label: '不同背景的演出和展览',
      description: '你愿意通过艺术理解不同生活经验，也接受更实验的表达。',
      signals: [signal('diversity', 0.82, 0.7), signal('performingArts', 0.72, 0.6)],
    },
    {
      label: '社区节庆和饮食交流',
      description: '你喜欢在轻松场合认识不同背景的邻居和他们的日常。',
      signals: [signal('diversity', 0.75, 0.65), signal('festivalCulture', 0.7, 0.55)],
    },
    {
      label: '面向新来者的语言与互助活动',
      description: '你愿意参与帮助新居民熟悉城市生活的具体行动。',
      signals: [signal('openness', 0.8, 0.7), signal('communityLife', 0.72, 0.6)],
    },
  ]),
  createQuestion('networks', 'networks-business-links', 'networks-business-links', '国际业务往来频繁时，你更看重城市的哪些能力？', [
    {
      label: '多语种服务和跨境办事效率',
      description: '你希望企业、居民和来访者都能更方便地处理跨境事务。',
      signals: [signal('internationalLinks', 0.8, 0.7), signal('openness', 0.7, 0.6)],
    },
    {
      label: '国际学校、医疗和居住配套',
      description: '你愿意让长期驻留的家庭获得稳定生活支持。',
      signals: [signal('internationalLinks', 0.72, 0.6), signal('familyFriendly', 0.65, 0.5)],
    },
    {
      label: '频繁的展会和商务协作',
      description: '你喜欢城市持续连接外部客户、投资和协作伙伴。',
      signals: [signal('internationalLinks', 0.75, 0.65), signal('opportunity', 0.7, 0.55)],
    },
  ]),
  createQuestion('networks', 'networks-metro-commute', 'networks-metro-commute', '与一座更大的城市相邻时，你愿意接受哪些联系？', [
    {
      label: '坐城际交通去那里工作',
      description: '你愿意把规模更大的城市当作工作目的地，把居住留在更安静的一侧。',
      signals: [signal('transit', 0.82, 0.7), signal('opportunity', 0.75, 0.65)],
    },
    {
      label: '在当地居住，偶尔去那里看展和就医',
      description: '你希望日常留在本地，只在需要更专业服务时前往。',
      signals: [signal('regionalHub', 0.65, 0.5), signal('publicSpace', 0.6, 0.45)],
    },
    {
      label: '两地之间保持频繁协作但各有日常中心',
      description: '你喜欢城市之间有往来，但不希望本地完全成为附属空间。',
      signals: [signal('regionalHub', 0.72, 0.6), signal('strongIdentity', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-metro-services', 'networks-metro-services', '面对邻近中心城市的服务吸引，你更希望本地具备哪些替代选择？', [
    {
      label: '足够好的医院和学校',
      description: '你希望家庭日常不必为一流服务频繁远行。',
      signals: [signal('regionalHub', 0.78, 0.7), signal('familyFriendly', 0.7, 0.6)],
    },
    {
      label: '本地商圈、剧场和市场',
      description: '你希望消费和文化生活能留在本地，减少对单一大中心的依赖。',
      signals: [signal('regionalHub', 0.72, 0.6), signal('marketCulture', 0.65, 0.5)],
    },
    {
      label: '去规模更大的城市只需较短接驳',
      description: '你愿意接受本地服务有限，但希望外部服务容易到达。',
      signals: [signal('transit', 0.78, 0.7), signal('transportHub', 0.68, 0.55)],
    },
  ]),
  createQuestion('networks', 'networks-local-autonomy', 'networks-local-autonomy', '服务与机会集中在附近规模更大的城市时，你更看重本地的哪些独立性？', [
    {
      label: '本地有完整就业而不只做居住区',
      description: '你希望居民能在当地工作，不必全部向外通勤。',
      signals: [signal('opportunity', 0.75, 0.65), signal('manufacturingEconomy', 0.62, 0.5)],
    },
    {
      label: '保留自己的文化活动和城市标识',
      description: '你希望本地身份不因邻近大中心而被完全抹平。',
      signals: [signal('strongIdentity', 0.75, 0.65), signal('festivalCulture', 0.65, 0.5)],
    },
    {
      label: '与规模更大的城市互补而不是完全依赖',
      description: '你喜欢两地各有功能、互相提供服务，而不是单向依附。',
      signals: [signal('regionalHub', 0.7, 0.6), signal('planningCulture', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-division-manufacturing', 'networks-division-manufacturing', '区域产业分工中，哪些制造环节会让你愿意留下？', [
    {
      label: '专业化零部件和装备生产',
      description: '你喜欢稳定、细分且能积累工艺经验的产业角色。',
      signals: [signal('manufacturingEconomy', 0.88, 0.8), signal('regionalHub', 0.65, 0.5)],
    },
    {
      label: '为周边研发和生产提供中试基地',
      description: '你愿意做技术从实验走向量产之间的关键环节。',
      signals: [signal('manufacturingEconomy', 0.78, 0.7), signal('techEconomy', 0.72, 0.6)],
    },
    {
      label: '稳定供应链和物流配套',
      description: '你看重让企业持续运转的仓储、配送和设备服务。',
      signals: [signal('manufacturingEconomy', 0.72, 0.6), signal('transportHub', 0.7, 0.55)],
    },
  ]),
  createQuestion('networks', 'networks-division-tech', 'networks-division-tech', '区域产业分工里，你希望科技功能承担哪些角色？', [
    {
      label: '研发总部和实验平台',
      description: '你希望本地拥有决策、研究和核心技术岗位。',
      signals: [signal('techEconomy', 0.85, 0.75), signal('regionalHub', 0.72, 0.6)],
    },
    {
      label: '制造基地的技术改造中心',
      description: '你喜欢把数字技术、设备和现场生产连接起来。',
      signals: [signal('techEconomy', 0.75, 0.65), signal('manufacturingEconomy', 0.7, 0.6)],
    },
    {
      label: '面向周边企业的数据和测试服务',
      description: '你愿意为更大产业网络提供专业支持，而不必拥有全部环节。',
      signals: [signal('techEconomy', 0.78, 0.68), signal('regionalHub', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-division-specialty', 'networks-division-specialty', '区域产业分工里，你更愿意接受哪些特色产业组合？', [
    {
      label: '旅游服务与农业体验结合',
      description: '你喜欢让游客活动和生产现场相互支撑，而不是彼此分离。',
      signals: [signal('tourismEconomy', 0.78, 0.68), signal('agricultureEconomy', 0.7, 0.6)],
    },
    {
      label: '农产品加工和区域配送',
      description: '你希望本地生产通过网络进入更广市场，形成稳定岗位。',
      signals: [signal('agricultureEconomy', 0.75, 0.65), signal('transportHub', 0.65, 0.5)],
    },
    {
      label: '周末休闲与会展活动并重',
      description: '你希望本地既能吸引短期访客，也能承接专业交流。',
      signals: [signal('tourismEconomy', 0.75, 0.65), signal('regionalHub', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-migrant-jobs', 'networks-migrant-jobs', '外来就业者较多的城市，哪些条件会让你更愿意融入？', [
    {
      label: '找工作、租房和办事流程清楚',
      description: '你希望新来者不依赖熟人关系，也能独立开始生活。',
      signals: [signal('openness', 0.75, 0.65), signal('opportunity', 0.7, 0.6)],
    },
    {
      label: '公共服务不因户籍或来源不同而受限',
      description: '你重视基本服务对长期居住者保持可达和公平。',
      signals: [signal('openness', 0.82, 0.7), signal('safety', 0.65, 0.5)],
    },
    {
      label: '有职业培训和转岗支持',
      description: '你希望新居民能通过学习进入更稳定的工作。',
      signals: [signal('opportunity', 0.72, 0.6), signal('universityCity', 0.6, 0.45)],
    },
  ]),
  createQuestion('networks', 'networks-migrant-family', 'networks-migrant-family', '移民网络带来的家庭生活，你更看重哪些支持？', [
    {
      label: '多语种学校和儿童服务',
      description: '你希望不同背景的家庭能顺利使用教育和照护服务。',
      signals: [signal('diversity', 0.75, 0.65), signal('familyFriendly', 0.8, 0.7)],
    },
    {
      label: '亲友往来有便利交通',
      description: '你看重城市之间稳定连接，让远距离家庭关系更容易维持。',
      signals: [signal('transportHub', 0.72, 0.6), signal('internationalLinks', 0.65, 0.5)],
    },
    {
      label: '不同背景家庭能共享社区空间',
      description: '你希望邻里活动不只按来源分组，而有共同使用的场所。',
      signals: [signal('diversity', 0.78, 0.68), signal('communityLife', 0.75, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-migrant-culture', 'networks-migrant-culture', '来自不同地方的居民带来饮食和商业时，你愿意参与哪些？', [
    {
      label: '多元餐馆和食材市场',
      description: '你喜欢日常消费因不同背景而更丰富，也愿意尝试新口味。',
      signals: [signal('diversity', 0.8, 0.7), signal('marketCulture', 0.72, 0.6)],
    },
    {
      label: '跨文化的节庆和演出',
      description: '你愿意让公共文化活动和不同社群的表达同时存在。',
      signals: [signal('diversity', 0.75, 0.65), signal('festivalCulture', 0.7, 0.55)],
    },
    {
      label: '新居民开的店和社区服务',
      description: '你希望外来者不只是在本地工作，也能成为小生意和社区网络的一部分。',
      signals: [signal('openness', 0.78, 0.68), signal('opportunity', 0.62, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-newcomer-details', 'networks-newcomer-details', '一座城市对新来者友善，你希望体现在哪些具体细节？', [
    {
      label: '租到价格透明的住房',
      description: '你希望初到一座城市时，不必依靠内部消息才能找到住处。',
      signals: [signal('openness', 0.72, 0.6), signal('affordability', 0.72, 0.6)],
    },
    {
      label: '公共交通和公共服务容易上手',
      description: '你重视清楚的线路、办事指引和获取帮助的入口。',
      signals: [signal('transit', 0.7, 0.55), signal('openness', 0.65, 0.5)],
    },
    {
      label: '有社群活动和互助网络',
      description: '你希望新来者能通过兴趣、职业或邻里关系建立联系。',
      signals: [signal('communityLife', 0.78, 0.68), signal('openness', 0.7, 0.6)],
    },
  ]),
  createQuestion('networks', 'networks-hub-governance', 'networks-hub-governance', '作为区域枢纽时，你更支持哪些治理取向？', [
    {
      label: '先补齐交通和公共服务容量',
      description: '你希望枢纽扩张建立在承载力提升之后，而不是先拥挤再补救。',
      signals: [signal('planningCulture', 0.78, 0.68), signal('regionalHub', 0.7, 0.6)],
    },
    {
      label: '与周边城市共享设施和计划',
      description: '你愿意跨城协调交通、环境和产业，不把服务重复建设。',
      signals: [signal('regionalHub', 0.75, 0.65), signal('planningCulture', 0.7, 0.55)],
    },
    {
      label: '控制枢纽扩张对居住成本的影响',
      description: '你希望连接增强的同时，原有居民仍能负担本地生活。',
      signals: [signal('affordability', 0.75, 0.65), signal('regionalHub', 0.6, 0.45)],
    },
  ]),
  createQuestion('networks', 'networks-hub-equity', 'networks-hub-equity', '区域服务集中时，哪些公平问题你最在意？', [
    {
      label: '周边居民也能方便到达',
      description: '你希望服务集中不会让没有车或住得远的人被排除。',
      signals: [signal('transportHub', 0.75, 0.65), signal('transit', 0.72, 0.6)],
    },
    {
      label: '服务增长不挤走原有居民',
      description: '你关注交通和商业改善是否会让本地租住成本迅速上升。',
      signals: [signal('affordability', 0.75, 0.65), signal('communityLife', 0.68, 0.55)],
    },
    {
      label: '交通项目兼顾小街区和外围社区',
      description: '你希望连接不只服务少数中心节点，也改善普通居住区的可达性。',
      signals: [signal('publicSpace', 0.65, 0.5), signal('transit', 0.7, 0.55)],
    },
  ]),
  createQuestion('networks', 'networks-scale-tradeoff', 'networks-scale-tradeoff', '城市规模与连接程度之间，哪些组合更接近你的理想？', [
    {
      label: '规模较小但制造和服务岗位稳定',
      description: '你偏好熟人感和可预期节奏，愿意接受行业选择较少。',
      signals: [signal('regionalHub', 0.45, 0.45), signal('manufacturingEconomy', 0.72, 0.65)],
    },
    {
      label: '规模较大但交通和机会更密集',
      description: '你愿意接受拥挤和高成本，换取更密的工作与人际网络。',
      signals: [signal('regionalHub', 0.85, 0.75), signal('opportunity', 0.82, 0.7)],
    },
    {
      label: '规模中等，靠交通连接补足服务',
      description: '你喜欢本地生活尺度，同时希望外部服务容易抵达。',
      signals: [signal('transportHub', 0.8, 0.7), signal('regionalHub', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-remote-work', 'networks-remote-work', '远程工作和跨城协作普遍后，你希望本地具备哪些连接能力？', [
    {
      label: '稳定高速的网络和共享办公',
      description: '你希望工作不必依赖固定办公室，也能与外部团队持续协作。',
      signals: [signal('internationalLinks', 0.75, 0.65), signal('opportunity', 0.7, 0.6)],
    },
    {
      label: '便于去其他城市面谈的交通',
      description: '你接受远程为主，但仍希望必要时能快速抵达协作现场。',
      signals: [signal('transportHub', 0.82, 0.7), signal('regionalHub', 0.65, 0.5)],
    },
    {
      label: '能承接跨时区项目的商务服务',
      description: '你希望本地有支持结算、合同和跨时区沟通的专业服务。',
      signals: [signal('internationalLinks', 0.72, 0.6), signal('financialEconomy', 0.65, 0.5)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-regional-links', 'networks-avoid-regional-links', '如果区域枢纽和对外连接并非必需，你会怎样选择？', [
    {
      label: '不需要区域枢纽，也不想追求更多国际连接',
      description: '你偏好本地日常闭合一些，不期望本地被大量外部往来定义。',
      signals: [signal('regionalHub', 0.25, 0.75), signal('internationalLinks', 0.25, 0.7)],
    },
    {
      label: '金融和外部的职业机会都可以少一些',
      description: '你更看重稳定生活，不把高端商务和频繁跳槽视为必需。',
      signals: [signal('financialEconomy', 0.25, 0.7), signal('opportunity', 0.25, 0.7)],
    },
    {
      label: '希望国际连接强，但本地规划不必管得太细',
      description: '你愿意接触外部联系，同时希望日常空间保留更多自发变化。',
      signals: [signal('internationalLinks', 0.8, 0.7), signal('planningCulture', 0.25, 0.6)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-tourism-campus', 'networks-avoid-tourism-campus', '旅游、农业、大学城和市集在你心里占多大分量？', [
    {
      label: '旅游和农业体验少一点也可以',
      description: '你更重视普通就业和日常服务，不希望访客与农事活动主导本地节奏。',
      signals: [signal('tourismEconomy', 0.25, 0.7), signal('agricultureEconomy', 0.25, 0.7)],
    },
    {
      label: '不想住在大学城，市集也不必多',
      description: '你偏好安静、直接的生活，不需要大量学生活动和特色摊位。',
      signals: [signal('universityCity', 0.25, 0.7), signal('marketCulture', 0.25, 0.65)],
    },
    {
      label: '旅游和农业适度即可，不必成为区域主业',
      description: '你愿意保留少量体验和服务，但不希望它们决定城市经济结构。',
      signals: [signal('tourismEconomy', 0.55, 0.65), signal('agricultureEconomy', 0.55, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-community-diversity', 'networks-avoid-community-diversity', '紧密社区、多元人口和家庭配套对你有多重要？', [
    {
      label: '不需要紧密社区，也不追求多元人口',
      description: '你偏好边界清楚、变化较少的环境，不愿意频繁适应不同生活圈子。',
      signals: [signal('communityLife', 0.25, 0.7), signal('diversity', 0.25, 0.7)],
    },
    {
      label: '家庭配套少一点也能接受，对外来者开放普通即可',
      description: '你不要求丰富亲子活动，也不把高度开放视为必需。',
      signals: [signal('familyFriendly', 0.25, 0.65), signal('openness', 0.25, 0.65)],
    },
    {
      label: '社区和人口适度多元即可，不必关系特别紧密',
      description: '你愿意接触不同背景的人，但不希望社区生活过度密集。',
      signals: [signal('diversity', 0.55, 0.65), signal('communityLife', 0.55, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-museum-festival', 'networks-avoid-museum-festival', '博物馆、演出、节庆和公共广场应该多密集？', [
    {
      label: '博物馆和大型演出少一点也可以',
      description: '你更愿意把空闲留给日常休息，不需要频繁参观或看演出。',
      signals: [signal('museumScene', 0.25, 0.7), signal('performingArts', 0.25, 0.65)],
    },
    {
      label: '节庆活动普通即可，公共空间不必很多',
      description: '你不追求高频大型活动，也不需要大量集中广场。',
      signals: [signal('festivalCulture', 0.25, 0.65), signal('publicSpace', 0.25, 0.6)],
    },
    {
      label: '希望演出丰富，也重视开阔的公共空间',
      description: '你愿意让文化活动和户外聚会成为日常选择。',
      signals: [signal('performingArts', 0.55, 0.65), signal('publicSpace', 0.8, 0.7)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-density-safety', 'networks-avoid-density-safety', '城市辨识度、安全、密度和步行生活，你会怎样取舍？', [
    {
      label: '不需要特别强的城市标识，也不追求安全管控',
      description: '你能接受更普通、更松散的城市形象，不希望秩序要求过细。',
      signals: [signal('strongIdentity', 0.25, 0.65), signal('safety', 0.25, 0.6)],
    },
    {
      label: '高强度城市和步行生活可以少一点',
      description: '你偏好较宽松的空间和较长出行距离，不要求处处适合步行。',
      signals: [signal('urbanIntensity', 0.25, 0.65), signal('walkability', 0.25, 0.65)],
    },
    {
      label: '期望本地安全，也重视博物馆等文化空间',
      description: '你愿意为秩序和文化设施投入，但不要求城市非常热闹。',
      signals: [signal('safety', 0.8, 0.7), signal('museumScene', 0.8, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-transit-walk', 'networks-avoid-transit-walk', '公共交通、城际连接、住房成本和步行条件怎样组合更适合你？', [
    {
      label: '公共交通和城际枢纽都可以少一些',
      description: '你更愿意依赖其他出行方式，不要求城市承担大量换乘功能。',
      signals: [signal('transit', 0.25, 0.7), signal('transportHub', 0.25, 0.65)],
    },
    {
      label: '住房成本适中即可，步行方便一些更好',
      description: '你没有强烈的低成本偏好，但希望日常短距离出行舒适。',
      signals: [signal('affordability', 0.55, 0.6), signal('walkability', 0.55, 0.65)],
    },
    {
      label: '期望本地更密集，公共交通也更便利',
      description: '你愿意用更高的空间强度换取较短通勤和更多出行选择。',
      signals: [signal('urbanIntensity', 0.55, 0.65), signal('transit', 0.55, 0.65)],
    },
  ]),
  createQuestion('networks', 'networks-avoid-port-tech', 'networks-avoid-port-tech', '航运、制造业和科技产业在你理想的城市里应占多大比重？', [
    {
      label: '不需要航运型经济，也不追求科技产业',
      description: '你更偏好一般制造和服务岗位，不希望产业过度依赖外部货流或研发。',
      signals: [signal('portEconomy', 0.25, 0.7), signal('techEconomy', 0.25, 0.7)],
    },
    {
      label: '制造业可以少一些，科技产业适度存在即可',
      description: '你愿意接受部分技术岗位，但不希望大规模工厂成为日常背景。',
      signals: [signal('manufacturingEconomy', 0.25, 0.65), signal('techEconomy', 0.55, 0.65)],
    },
    {
      label: '希望航运和制造业都保持较强存在',
      description: '你愿意让货运、生产和配套企业成为本地就业的重要基础。',
      signals: [signal('portEconomy', 0.55, 0.65), signal('manufacturingEconomy', 0.8, 0.7)],
    },
  ]),];
