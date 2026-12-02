import { describe, expect, it } from 'vitest';
import { questions } from '../src/data/questions';
import { FEATURE_KEYS, type QuestionCategory } from '../src/types';

const categories: QuestionCategory[] = [
  'climate',
  'geography',
  'pace',
  'culture',
  'social',
  'life',
];

const bannedRegionWords = [
  '中国',
  '美国',
  '日本',
  '法国',
  '上海',
  '北京',
  '纽约',
  '东京',
  '巴黎',
  '伦敦',
  '首尔',
  '新加坡',
  '成都',
  '广州',
  '深圳',
  '杭州',
  '重庆',
  '西安',
  '南京',
  '武汉',
  '香港',
  '台湾',
  '欧洲',
  '亚洲',
  '北美',
  '南方',
  '北方',
  '江南',
  '沿海',
  '内陆',
  '国外',
  '国内',
  '西式',
  '日式',
  '美式',
  '法式',
];

function getVisibleText(question: (typeof questions)[number]): string {
  return [
    question.prompt,
    ...question.options.flatMap((option, index) =>
      index === 3 ? [option.description ?? ''] : [option.label, option.description ?? ''],
    ),
  ].join(' ');
}

describe('题目库', () => {
  it('至少包含 72 道题', () => {
    expect(questions.length).toBeGreaterThanOrEqual(72);
  });

  it('六个类别各至少包含 12 道题', () => {
    for (const category of categories) {
      const count = questions.filter((question) => question.category === category).length;
      expect(count, category).toBeGreaterThanOrEqual(12);
    }
  });

  it('每道题都是四选一，并具备完整题干信息', () => {
    for (const question of questions) {
      expect(question.type, question.id).toBe('choice');
      expect(question.prompt.trim().length, question.id).toBeGreaterThan(0);
      expect(categories, question.id).toContain(question.category);
      expect(question.options, question.id).toHaveLength(4);
    }
  });

  it('每道题的第四个选项文案精确为“我不太确定”', () => {
    for (const question of questions) {
      expect(question.options[3]?.label, question.id).toBe('我不太确定');
    }
  });

  it('每道题的第四个选项不携带任何信号', () => {
    for (const question of questions) {
      expect(question.options[3]?.signals, question.id).toEqual([]);
    }
  });

  it('每道题的前三个选项都至少有一个有效信号', () => {
    for (const question of questions) {
      for (const option of question.options.slice(0, 3)) {
        expect(option.signals.length, `${question.id}/${option.id}`).toBeGreaterThan(0);

        for (const signal of option.signals) {
          expect(FEATURE_KEYS, `${question.id}/${option.id}`).toContain(signal.feature);
          expect(signal.target, `${question.id}/${option.id}/${signal.feature}`).toBeGreaterThanOrEqual(0);
          expect(signal.target, `${question.id}/${option.id}/${signal.feature}`).toBeLessThanOrEqual(1);
          expect(signal.weight, `${question.id}/${option.id}/${signal.feature}`).toBeGreaterThanOrEqual(0);
          expect(signal.weight, `${question.id}/${option.id}/${signal.feature}`).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it('覆盖全部 24 个画像维度', () => {
    const usedFeatures = new Set(
      questions.flatMap((question) =>
        question.options.flatMap((option) => option.signals.map((signal) => signal.feature)),
      ),
    );

    expect([...usedFeatures].sort()).toEqual([...FEATURE_KEYS].sort());
  });

  it('题干与可见选项不包含明显的地域名称', () => {
    for (const question of questions) {
      const visibleText = getVisibleText(question);
      for (const word of bannedRegionWords) {
        expect(visibleText, `${question.id} 包含禁词“${word}”`).not.toContain(word);
      }
    }
  });

  it('题目 ID 与答案 ID 均唯一', () => {
    const questionIds = questions.map((question) => question.id);
    expect(new Set(questionIds).size).toBe(questionIds.length);

    const answerIds = questions.flatMap((question) => question.options.map((option) => option.id));
    expect(new Set(answerIds).size).toBe(answerIds.length);
  });
});
