import { describe, expect, it } from 'vitest';
import { questions } from '../src/data/questions';

const bannedLabelPatterns = [
  /我不需要/u,
  /不想/u,
  /不愿意/u,
  /不追求/u,
  /普通即可/u,
  /宁可/u,
  /宁愿/u,
  /可有可无/u,
  /安全也不必/u,
  /将就/u,
  /忍耐/u,
  /不重要/u,
  /更好/u,
  /最好/u,
  /优秀/u,
  /低配/u,
];

describe('题库价值中立性', () => {
  it('具体选项不把一种生活方式直接写成消极、将就或社会赞许答案', () => {
    const issues: string[] = [];
    for (const question of questions) {
      for (const option of question.options.slice(0, 3)) {
        for (const pattern of bannedLabelPatterns) {
          if (pattern.test(option.label)) issues.push(`${question.id}/${option.id}: ${option.label}`);
        }
      }
    }
    expect(issues).toEqual([]);
  });

  it('题干不把城市选择写成道德判断或正确答案', () => {
    const issues = questions
      .filter((question) => /(应该选择|最佳城市|正确选择|优秀城市|落后的城市)/u.test(question.prompt))
      .map((question) => `${question.id}: ${question.prompt}`);
    expect(issues).toEqual([]);
  });
});
