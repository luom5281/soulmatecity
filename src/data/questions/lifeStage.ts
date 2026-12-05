import type { Question } from '../../types';
import { createQuestion, signal } from './core';

export const lifeStageQuestions: Question[] = [
  createQuestion('lifeStage', 'single-home-priorities', 'life-single-home-priorities', '一个人住时，哪些条件值得占用更多租金预算？', [
    {
      label: '独立厨房和完整餐桌',
      description: '你愿意多付一点，换每天能自己做饭、坐下来吃饭的空间。',
      signals: [signal('affordability', 0.35, 0.65), signal('food', 0.75, 0.65)],
    },
    {
      label: '步行可达的咖啡店和便利店',
      description: '住处不必很大，但临时吃饭、工作和买东西都方便。',
      signals: [signal('affordability', 0.4, 0.55), signal('walkability', 0.85, 0.75)],
    },
    {
      label: '有门禁和照明的独立入口',
      description: '晚归时不用经过复杂通道，回到楼里也能感到安心。',
      signals: [signal('affordability', 0.45, 0.5), signal('safety', 0.9, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'single-social-routine', 'life-single-social-routine', '独居时，你会用哪些方式保持日常社交？', [
    {
      label: '每周约朋友来家里吃饭',
      description: '不需要出门，也能边做饭边聊天，让住处有点人气。',
      signals: [signal('communityLife', 0.8, 0.7), signal('food', 0.7, 0.6)],
    },
    {
      label: '固定参加运动或兴趣小组',
      description: '同一时间见到同一群人，社交不必临时找理由。',
      signals: [signal('communityLife', 0.9, 0.8), signal('openness', 0.7, 0.6)],
    },
    {
      label: '多数晚上独处，周末再联系',
      description: '工作日保留完整的安静时间，周末集中见朋友。',
      signals: [signal('communityLife', 0.35, 0.5), signal('quietness', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'partner-home-space', 'life-partner-home-space', '和伴侣同住时，哪些空间值得优先保留？', [
    {
      label: '各自能安静工作的角落',
      description: '不必各有一间房，但需要能同时开会或专注的位置。',
      signals: [signal('quietness', 0.8, 0.7), signal('affordability', 0.55, 0.45)],
    },
    {
      label: '能一起吃饭的完整餐桌',
      description: '即使厨房不大，也希望两个人能面对面坐下吃完一顿饭。',
      signals: [signal('food', 0.8, 0.7), signal('familyFriendly', 0.7, 0.6)],
    },
    {
      label: '父母来住时不用打地铺',
      description: '愿意为多一间小房或可变空间多承担一些住房成本。',
      signals: [signal('familyFriendly', 0.9, 0.8), signal('affordability', 0.35, 0.55)],
    },
  ]),
  createQuestion('lifeStage', 'partner-commute-balance', 'life-partner-commute-balance', '两个人工作地点不同，哪些通勤安排你们可以接受？', [
    {
      label: '双方都约三十分钟',
      description: '没有谁完全迁就谁，但住房面积可能要小一些。',
      signals: [signal('transit', 0.9, 0.8), signal('affordability', 0.45, 0.55)],
    },
    {
      label: '靠近一方，另一方多坐二十分钟',
      description: '把居住选择集中在一个人附近，另一方用通勤换更合适的家。',
      signals: [signal('transit', 0.75, 0.65), signal('affordability', 0.65, 0.55)],
    },
    {
      label: '住得远一些但空间更大',
      description: '接受双方都多通勤，换更大的房间和更低的住房压力。',
      signals: [signal('transit', 0.25, 0.6), signal('affordability', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'partner-dual-career', 'life-partner-dual-career', '伴侣双方都想发展事业时，你更看重哪些条件？', [
    {
      label: '两个方向都有相近机会',
      description: '不必让其中一人长期牺牲职业路线，换行业或跳槽也有选择。',
      signals: [signal('opportunity', 0.9, 0.85), signal('diversity', 0.7, 0.6)],
    },
    {
      label: '其中一人能远程工作',
      description: '住处不必紧贴公司，可以用安静空间换更灵活的居住选择。',
      signals: [signal('opportunity', 0.7, 0.6), signal('quietness', 0.75, 0.65)],
    },
    {
      label: '公共交通减少互相迁就',
      description: '线路够密、换乘够少，两个人不必为了一个通勤点完全改变住处。',
      signals: [signal('transit', 0.9, 0.8), signal('opportunity', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'parenting-childcare', 'life-parenting-childcare', '有孩子后，哪些育儿支持会影响你选住处？', [
    {
      label: '十分钟内有托育点',
      description: '早上送、晚上接都不过度绕路，临时有事也容易调整。',
      signals: [signal('familyFriendly', 0.95, 0.85), signal('walkability', 0.85, 0.75)],
    },
    {
      label: '小区有稳定家长互助群',
      description: '接送、临时照看和育儿信息不必全靠一个家庭承担。',
      signals: [signal('communityLife', 0.85, 0.75), signal('familyFriendly', 0.8, 0.7)],
    },
    {
      label: '长期请人照护的负担可控',
      description: '你希望把持续照护费用纳入家庭预算，而不是只应付临时情况。',
      signals: [signal('familyFriendly', 0.8, 0.7), signal('affordability', 0.85, 0.75)],
    },
  ]),
  createQuestion('lifeStage', 'parenting-school-route', 'life-parenting-school-route', '孩子上学的日常接送，你能接受哪些安排？', [
    {
      label: '步行十五分钟内到学校',
      description: '路线安全、时间稳定，家长和孩子都不必每天挤车。',
      signals: [signal('walkability', 0.9, 0.8), signal('familyFriendly', 0.85, 0.75)],
    },
    {
      label: '坐两站公交直达',
      description: '路程不算远，线路简单，恶劣天气也有替代方案。',
      signals: [signal('transit', 0.85, 0.75), signal('familyFriendly', 0.75, 0.65)],
    },
    {
      label: '住得远一些，学校更合适',
      description: '愿意用更长通勤换更符合孩子需要的学校和班级环境。',
      signals: [signal('familyFriendly', 0.9, 0.8), signal('affordability', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'parenting-play-space', 'life-parenting-play-space', '带孩子出门活动时，你希望住家附近有哪些空间？', [
    {
      label: '有遮阴和长椅的小公园',
      description: '孩子能跑，大人能坐，天气热时也有地方躲一躲。',
      signals: [signal('publicSpace', 0.9, 0.8), signal('familyFriendly', 0.85, 0.75)],
    },
    {
      label: '雨天也能玩的室内空间',
      description: '不依赖好天气，孩子有地方活动，家长也能短暂喘口气。',
      signals: [signal('familyFriendly', 0.85, 0.75), signal('publicSpace', 0.7, 0.65)],
    },
    {
      label: '能安全骑车的连续步道',
      description: '不用一直靠马路，孩子可以练习骑车，家长也愿意一起走。',
      signals: [signal('cyclingCulture', 0.85, 0.75), signal('safety', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'parenting-independent-travel', 'life-parenting-independent-travel', '孩子稍大后，你希望哪些独立出行条件先具备？', [
    {
      label: '路口有清晰斑马线',
      description: '转弯车辆速度不高，孩子能看懂什么时候该停下来。',
      signals: [signal('safety', 0.95, 0.85), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '同伴可以一起走主要道路',
      description: '路线有人同行，沿途有人经过，家长不必全程接送。',
      signals: [signal('safety', 0.85, 0.75), signal('communityLife', 0.7, 0.6)],
    },
    {
      label: '能自己坐一小段公交',
      description: '线路简单、上下车清楚，孩子逐渐学会独立安排路程。',
      signals: [signal('transit', 0.85, 0.75), signal('safety', 0.75, 0.65)],
    },
  ]),
  createQuestion('lifeStage', 'caregiving-proximity', 'life-caregiving-proximity', '照护年长家人时，你愿意用多少距离换更大住房？', [
    {
      label: '住在十五分钟车程内',
      description: '有事能较快赶到，面积小一点也愿意接受。',
      signals: [signal('safety', 0.85, 0.7), signal('transit', 0.75, 0.65)],
    },
    {
      label: '同住或住在同一栋楼',
      description: '保留各自空间，又能在做饭、买药或身体不适时及时照应。',
      signals: [signal('familyFriendly', 0.95, 0.85), signal('communityLife', 0.8, 0.7)],
    },
    {
      label: '住得远一些，但能常往返',
      description: '只要交通和时间成本可控，你愿意用距离换更大的家庭空间。',
      signals: [signal('affordability', 0.75, 0.65), signal('transit', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'caregiving-medical-access', 'life-caregiving-medical-access', '家人需要定期就医时，哪些条件会影响你选住处？', [
    {
      label: '三十分钟内能到综合医院',
      description: '复诊、检查和突发情况都有一条稳定路线。',
      signals: [signal('transit', 0.9, 0.8), signal('safety', 0.8, 0.7)],
    },
    {
      label: '步行可达社区诊所和药房',
      description: '日常拿药和小问题不必每次都跑很远。',
      signals: [signal('walkability', 0.9, 0.8), signal('safety', 0.8, 0.7)],
    },
    {
      label: '附近有能上门的照护服务',
      description: '家人不便频繁出门时，也能获得持续帮助。',
      signals: [signal('communityLife', 0.8, 0.7), signal('safety', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'caregiving-home-design', 'life-caregiving-home-design', '家里可能有行动不便的人，哪些居住条件值得优先？', [
    {
      label: '电梯稳定，入口没有长台阶',
      description: '轮椅、助行器或拎重物回家时，都能少一道障碍。',
      signals: [signal('safety', 0.9, 0.8), signal('walkability', 0.75, 0.65)],
    },
    {
      label: '洗手间和卧室在同一层',
      description: '夜间起身不需要爬楼，照护者也能更快回应。',
      signals: [signal('familyFriendly', 0.8, 0.7), signal('quietness', 0.7, 0.6)],
    },
    {
      label: '附近有人能临时搭把手',
      description: '照护不必只靠一个家庭成员，熟悉邻里能分担突发情况。',
      signals: [signal('communityLife', 0.8, 0.7), signal('safety', 0.75, 0.65)],
    },
  ]),
  createQuestion('lifeStage', 'career-early-exploration', 'life-career-early-exploration', '职业早期，你愿意为探索机会接受哪些不确定？', [
    {
      label: '先做一年合同工作',
      description: '用短期岗位换跨行业经验，之后再决定长期方向。',
      signals: [signal('opportunity', 0.9, 0.8), signal('openness', 0.75, 0.65)],
    },
    {
      label: '住小一点，留出学习预算',
      description: '把一部分房租换成课程、证书或跳槽空档，承受更高的居住压力。',
      signals: [signal('affordability', 0.7, 0.6), signal('opportunity', 0.85, 0.75)],
    },
    {
      label: '保留稳定兼职再试新方向',
      description: '不完全切断收入，用业余时间验证自己是否适合转行。',
      signals: [signal('opportunity', 0.75, 0.65), signal('safety', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'career-mid-stability', 'life-career-mid-stability', '工作五到十年后，哪些条件更能支持你稳定下来？', [
    {
      label: '所在行业有持续招聘机会',
      description: '即使换公司，也不必轻易搬离已经熟悉的生活圈。',
      signals: [signal('opportunity', 0.85, 0.75), signal('affordability', 0.65, 0.55)],
    },
    {
      label: '通勤固定，晚上能恢复',
      description: '你愿意用更稳定的路线换规律作息，不让每天的时间被通勤吞掉。',
      signals: [signal('transit', 0.85, 0.75), signal('quietness', 0.8, 0.7)],
    },
    {
      label: '附近有同行社群和进修机会',
      description: '工作之外仍能交流经验、学习新技能，不必每次进修复习都跑很远。',
      signals: [signal('opportunity', 0.8, 0.7), signal('communityLife', 0.75, 0.65)],
    },
  ]),
  createQuestion('lifeStage', 'career-family-tradeoff', 'life-career-family-tradeoff', '职业上升期与家庭时间冲突时，你会接受哪些安排？', [
    {
      label: '主动少赚一点换固定下班',
      description: '收入增长慢一些，但每天能回家吃饭、陪家人或休息。',
      signals: [signal('opportunity', 0.45, 0.6), signal('familyFriendly', 0.9, 0.8)],
    },
    {
      label: '阶段忙碌，但住得更近',
      description: '接受一段时间高强度工作，用短通勤回收睡眠和家庭时间。',
      signals: [signal('opportunity', 0.85, 0.75), signal('transit', 0.8, 0.7)],
    },
    {
      label: '选择能部分远程工作的环境',
      description: '把一部分工作留在家里完成，减少每天往返和临时加班成本。',
      signals: [signal('opportunity', 0.7, 0.6), signal('quietness', 0.85, 0.75)],
    },
  ]),
  createQuestion('lifeStage', 'stability-or-change', 'life-stability-or-change', '未来五年，哪些生活路径对你有吸引力？', [
    {
      label: '在同一个住处稳定住满五年',
      description: '把熟悉感、邻里关系和固定生活路线放在前面。',
      signals: [signal('safety', 0.85, 0.75), signal('quietness', 0.8, 0.7)],
    },
    {
      label: '每隔两年换一次环境',
      description: '保持新鲜感，愿意重新认识街区、工作方式和日常路线。',
      signals: [signal('openness', 0.9, 0.8), signal('diversity', 0.8, 0.7)],
    },
    {
      label: '先租住观察，再遇到机会就搬',
      description: '不急着固定下来，用较低承诺保留职业和生活的调整空间。',
      signals: [signal('affordability', 0.75, 0.65), signal('opportunity', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'long-term-roots', 'life-long-term-roots', '考虑长期落脚，哪些事情会让你更愿意留下？', [
    {
      label: '能买下或长期租住稳定的家',
      description: '住房成本可预期，不必每年担心租金或被迫搬家。',
      signals: [signal('affordability', 0.75, 0.65), signal('safety', 0.8, 0.7)],
    },
    {
      label: '邻里熟悉，遇事有人可找',
      description: '长期生活不只靠房子，也靠认识的人情和具体照应。',
      signals: [signal('communityLife', 0.9, 0.8), signal('safety', 0.8, 0.7)],
    },
    {
      label: '工作机会持续更新',
      description: '不必为了下一份工作搬离，能在同一生活圈里继续调整职业。',
      signals: [signal('opportunity', 0.85, 0.75), signal('transit', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'housing-area-location', 'life-housing-area-location', '同样的住房预算，哪些面积和位置取舍你能接受？', [
    {
      label: '住远三十分钟，多一间房',
      description: '愿意用更长通勤换独立书房、儿童房或客房。',
      signals: [signal('affordability', 0.85, 0.75), signal('transit', 0.6, 0.55)],
    },
    {
      label: '住小十五平方米，换步行通勤',
      description: '把每天省下的路上时间看得比居住面积更重要。',
      signals: [signal('walkability', 0.9, 0.8), signal('affordability', 0.4, 0.55)],
    },
    {
      label: '住旧一点，换低租金和大面积',
      description: '接受旧装修和较少配套，只要空间够用、长期开销可控。',
      signals: [signal('affordability', 0.9, 0.8), signal('quietness', 0.55, 0.45)],
    },
  ]),
  createQuestion('lifeStage', 'housing-rent-or-own', 'life-housing-rent-or-own', '面对长期住房，哪些选择你愿意保留？', [
    {
      label: '先租住，保留换工作的灵活',
      description: '不急着固定房产，把更多选择留给职业和生活方式的变化。',
      signals: [signal('affordability', 0.8, 0.7), signal('opportunity', 0.75, 0.65)],
    },
    {
      label: '尽快买下小户型',
      description: '愿意先住得紧凑，换取未来月供和居住成本的确定性。',
      signals: [signal('affordability', 0.65, 0.6), signal('safety', 0.8, 0.7)],
    },
    {
      label: '合租或共享产权降低门槛',
      description: '接受与别人共享部分空间或权益，先进入更可控的居住状态。',
      signals: [signal('affordability', 0.9, 0.8), signal('communityLife', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'housing-outdoor-extension', 'life-housing-outdoor-extension', '住房面积有限时，哪些外部空间能替代家里的部分功能？', [
    {
      label: '步行五分钟有公园',
      description: '阳台小一点没关系，散步、晒太阳和孩子活动都能去公园完成。',
      signals: [signal('publicSpace', 0.9, 0.8), signal('green', 0.85, 0.75)],
    },
    {
      label: '附近有安静咖啡店',
      description: '家里没有书房时，也能找到一个适合阅读和工作的固定角落。',
      signals: [signal('cafeCulture', 0.85, 0.75), signal('quietness', 0.8, 0.7)],
    },
    {
      label: '社区有共享厨房或活动室',
      description: '家里不必承担所有功能，做饭、聚会和兴趣活动可以共享。',
      signals: [signal('communityLife', 0.8, 0.7), signal('food', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'education-weight', 'life-education-weight', '为孩子的教育选择住处时，哪些成本你愿意承担？', [
    {
      label: '房租多一成五，换近学校',
      description: '每天少花接送时间，也让孩子有更稳定的作息。',
      signals: [signal('universityCity', 0.85, 0.8), signal('affordability', 0.35, 0.65)],
    },
    {
      label: '住远一点，换合适学校',
      description: '接受更长通勤，只要学校和班级更符合孩子的学习需要。',
      signals: [signal('familyFriendly', 0.85, 0.75), signal('transit', 0.7, 0.6)],
    },
    {
      label: '不把学校作为首要条件',
      description: '保留住房预算，把更多资源放到课外学习和家庭生活。',
      signals: [signal('universityCity', 0.55, 0.5), signal('affordability', 0.8, 0.7)],
    },
  ]),
  createQuestion('lifeStage', 'medical-weight', 'life-medical-weight', '选择长期住处时，医疗可达性应占多大权重？', [
    {
      label: '五分钟到诊所，接受小房',
      description: '日常拿药和小病处理足够近，住房面积可以退一步。',
      signals: [signal('walkability', 0.9, 0.8), signal('safety', 0.8, 0.7)],
    },
    {
      label: '三十分钟到医院，多付房租',
      description: '愿意为更完整的医疗资源承担更高居住成本。',
      signals: [signal('transit', 0.85, 0.75), signal('affordability', 0.35, 0.6)],
    },
    {
      label: '线上问诊为主，时间更多留给工作和家庭',
      description: '日常问题可以远程处理，把更多时间留给安静生活和家庭安排。',
      signals: [signal('safety', 0.45, 0.5), signal('quietness', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'aging-in-place', 'life-aging-in-place', '如果打算长期住到年老，哪些条件现在就要考虑？', [
    {
      label: '电梯、无障碍入口和近药房',
      description: '行动能力下降后，买菜看病和回家仍能保持独立。',
      signals: [signal('walkability', 0.85, 0.75), signal('safety', 0.9, 0.8)],
    },
    {
      label: '熟悉邻居和社区照护网络',
      description: '长期关系能在需要时提供提醒、陪诊或临时帮助。',
      signals: [signal('communityLife', 0.9, 0.8), signal('safety', 0.8, 0.7)],
    },
    {
      label: '住房成本可控，退休后不被迫搬',
      description: '把长期负担算在前面，避免年老后还要为住处重新奔波。',
      signals: [signal('affordability', 0.9, 0.8), signal('quietness', 0.7, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'family-expansion', 'life-family-expansion', '未来可能增加家庭成员时，你会提前为哪些条件留余地？', [
    {
      label: '多一间可调整用途的小房',
      description: '现在当书房，之后可以改成儿童房或照护房间。',
      signals: [signal('familyFriendly', 0.85, 0.75), signal('affordability', 0.55, 0.5)],
    },
    {
      label: '附近有托育、学校和活动点',
      description: '家庭扩大后，日常接送和周末活动不必重新找住处。',
      signals: [signal('familyFriendly', 0.95, 0.85), signal('walkability', 0.8, 0.7)],
    },
    {
      label: '先不换大房，保留预算',
      description: '等家庭安排真正确定再调整住房，不提前承担长期空置成本。',
      signals: [signal('affordability', 0.8, 0.7), signal('opportunity', 0.65, 0.55)],
    },
  ]),
  createQuestion('lifeStage', 'career-family-time-choice', 'life-career-family-time-choice', '职业发展和家庭时间冲突时，你会选择哪种生活安排？', [
    {
      label: '宁可少一点晋升机会',
      description: '固定下班和家庭时间更重要，愿意接受收入增长慢一些。',
      signals: [signal('opportunity', 0.25, 0.65), signal('familyFriendly', 0.85, 0.8)],
    },
    {
      label: '接受阶段性加班，保留基本家庭晚餐',
      description: '忙的时候可以多做一些，但尽量不长期占掉每天的家庭时间。',
      signals: [signal('opportunity', 0.55, 0.7), signal('familyFriendly', 0.55, 0.7)],
    },
    {
      label: '愿意为更好的工作机会改变家庭节奏',
      description: '把职业机会放在前面，接受搬家、换路线或一段时间少陪家人。',
      signals: [signal('opportunity', 0.85, 0.8), signal('affordability', 0.25, 0.6)],
    },
  ]),
  createQuestion('lifeStage', 'career-community-contact', 'life-career-community-contact', '工作之外，你希望和同行或邻里保持多少联系？', [
    {
      label: '我不需要同行社群，也不和邻居来往',
      description: '下班后只处理自己的事，不参加行业分享，也不主动进入邻里圈子。',
      signals: [signal('opportunity', 0.25, 0.6), signal('communityLife', 0.25, 0.65)],
    },
    {
      label: '偶尔参加一次行业分享或社区活动',
      description: '有具体话题时去一次，平时不把工作和社区社交排进每周计划。',
      signals: [signal('opportunity', 0.55, 0.7), signal('communityLife', 0.55, 0.7)],
    },
    {
      label: '愿意长期参加同行社群和社区互助',
      description: '把同行交流和邻里互助都当作长期支持，愿意固定投入时间。',
      signals: [signal('opportunity', 0.85, 0.8), signal('communityLife', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'cafe-cycling-routine', 'life-cafe-cycling-routine', '工作和办事时，你愿意为咖啡馆和骑车投入多少？', [
    {
      label: '我不需要咖啡馆，也不愿骑车',
      description: '在家或坐车解决，不想为一杯咖啡或一辆车额外安排路线。',
      signals: [signal('cafeCulture', 0.25, 0.65), signal('cyclingCulture', 0.25, 0.65)],
    },
    {
      label: '偶尔去咖啡馆坐半天，偶尔骑车办事',
      description: '有需要时换个环境工作，天气合适时骑车，但不形成固定习惯。',
      signals: [signal('cafeCulture', 0.55, 0.7), signal('cyclingCulture', 0.55, 0.7)],
    },
    {
      label: '愿意把咖啡馆和骑车变成每周固定习惯',
      description: '固定去咖啡馆工作和见人，也愿意把骑车当作主要办事方式。',
      signals: [signal('cafeCulture', 0.85, 0.8), signal('cyclingCulture', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'education-care-support', 'life-education-care-support', '孩子教育、家庭照护和附近资源，你愿意把哪些投入放在前面？', [
    {
      label: '我不需要附近有教育资源或照护支持',
      description: '普通生活就够，不为学校或照护机构调整住处选择。',
      signals: [signal('universityCity', 0.25, 0.65), signal('familyFriendly', 0.25, 0.65)],
    },
    {
      label: '希望附近有基本学校和照护支持',
      description: '不必追求最强资源，但日常接送和临时照护要能安排得开。',
      signals: [signal('universityCity', 0.55, 0.7), signal('familyFriendly', 0.55, 0.7)],
    },
    {
      label: '愿意为教育和照护资源多承担成本',
      description: '愿意付更高房租或接受更远通勤，换更完整的学校和照护条件。',
      signals: [signal('universityCity', 0.85, 0.8), signal('familyFriendly', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'weekend-green-food', 'life-weekend-green-food', '周末的绿地和吃饭安排，你愿意怎样选择？', [
    {
      label: '我不需要专程去绿地，在家简单吃饭',
      description: '周末待在家附近就好，不把公园和找新餐馆排进计划。',
      signals: [signal('green', 0.25, 0.65), signal('food', 0.25, 0.65)],
    },
    {
      label: '偶尔去公园，周末换一家店吃饭',
      description: '天气好时出去走走，吃饭换一次口味就足够。',
      signals: [signal('green', 0.55, 0.7), signal('food', 0.55, 0.7)],
    },
    {
      label: '愿意常去绿地和找新餐馆',
      description: '把逛公园、尝新店和散步连成固定周末安排。',
      signals: [signal('green', 0.85, 0.8), signal('food', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'quiet-neighbor-contact', 'life-quiet-neighbor-contact', '社区里的安静角落和陌生邻居，你会怎样接触？', [
    {
      label: '我不需要安静角落，也不想认识新邻居',
      description: '回家就关上门，不寻找独处空间，也不主动和楼里的人交谈。',
      signals: [signal('quietness', 0.25, 0.65), signal('openness', 0.25, 0.65)],
    },
    {
      label: '偶尔安静待一会儿，也偶尔和熟人聊天',
      description: '需要时有地方坐一会儿，遇到认识的人愿意聊几句。',
      signals: [signal('quietness', 0.55, 0.7), signal('openness', 0.55, 0.7)],
    },
    {
      label: '愿意为安静环境多走几步，也主动认识新朋友',
      description: '会专门寻找安静的角落，也愿意从共同话题开始和陌生人交流。',
      signals: [signal('quietness', 0.85, 0.8), signal('openness', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'public-space-walk', 'life-public-space-walk', '住处附近的公共空间和步行，你愿意保留多少？', [
    {
      label: '我不需要在户外停留，也宁可少走路',
      description: '出门就坐车，不想为散步、坐着休息或买东西多走一段。',
      signals: [signal('publicSpace', 0.25, 0.65), signal('walkability', 0.25, 0.65)],
    },
    {
      label: '偶尔走到附近广场坐一会儿',
      description: '天气好时走十分钟，有座位或空地就停一会儿。',
      signals: [signal('publicSpace', 0.55, 0.7), signal('walkability', 0.55, 0.7)],
    },
    {
      label: '希望步行可达广场，愿意每天走过去',
      description: '把广场、步道和附近店铺当作日常路线，愿意常靠步行完成小事。',
      signals: [signal('publicSpace', 0.85, 0.8), signal('walkability', 0.85, 0.8)],
    },
  ]),
  createQuestion('lifeStage', 'night-safety-diversity', 'life-night-safety-diversity', '社区的夜间安全和邻里差异，你愿意接受哪些安排？', [
    {
      label: '我不需要额外夜间巡看，也不想和不同背景邻居来往',
      description: '普通门禁就够，邻里之间保持距离，不参加多元背景的社区活动。',
      signals: [signal('safety', 0.25, 0.65), signal('diversity', 0.25, 0.65)],
    },
    {
      label: '夜里基本照明就够，偶尔参加邻里活动',
      description: '不要求额外巡查，但愿意偶尔和不同家庭一起参加一次活动。',
      signals: [signal('safety', 0.55, 0.7), signal('diversity', 0.55, 0.7)],
    },
    {
      label: '愿意参与多元社区活动，也希望夜间有人巡看',
      description: '常和不同背景邻居来往，也愿意为夜间照明和巡查多承担一些。',
      signals: [signal('safety', 0.85, 0.8), signal('diversity', 0.85, 0.8)],
    },
  ]),];