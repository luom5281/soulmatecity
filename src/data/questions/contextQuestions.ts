import type { Question } from '../../types';
import { createQuestion, signal } from './core';

// 背景锚题：只决定后续人生阶段题是否适用，不参与城市匹配。
export const contextQuestions: Question[] = [
  {
    ...createQuestion('lifeStage', 'life-focus', 'context-life-focus', '未来几年，你的生活重心更接近哪些状态？', [
      {
        label: '个人探索、求职或职业起步',
        description: '你目前更关注工作方向、学习机会、独立生活和个人社交。',
        signals: [signal('opportunity', 0.65, 0.12), signal('openness', 0.62, 0.08)],
      },
      {
        label: '与伴侣共同生活、发展事业',
        description: '你希望两个人能在同一座城市安排居住、通勤和长期发展。',
        signals: [signal('familyFriendly', 0.64, 0.12), signal('opportunity', 0.58, 0.08)],
      },
      {
        label: '育儿、照护家人或规划养老',
        description: '你更需要考虑家庭成员的日常照护、医疗、教育和长期居住。',
        signals: [signal('familyFriendly', 0.72, 0.12), signal('safety', 0.66, 0.08)],
      },
    ]),
    anchor: true,
    contextOnly: true,
  },
];
