import { describe, expect, it } from 'vitest';
import { questions } from '../src/data/questions';
import { FEATURE_KEYS, type QuestionCategory } from '../src/types';
import { excludedQuestionIds, questionRequirements } from '../src/data/questions/quality';

const categories: QuestionCategory[] = [
  'climate','geography','urbanForm','architecture','history','culture','economy',
  'dailyLife','society','governance','symbols','networks','lifeStage',
];

describe('题库 v3', () => {
  it('保留足够题量与类别覆盖，同时淘汰低信息量题', () => {
    expect(questions.length).toBeGreaterThanOrEqual(350);
    for (const category of categories) {
      expect(questions.filter((question) => question.category === category).length, category).toBeGreaterThanOrEqual(12);
    }
  });

  it('每题固定 3 个具体选项 + 我不太确定，且具体选项都有可感知描述', () => {
    for (const question of questions) {
      expect(question.options, question.id).toHaveLength(4);
      expect(question.options[3].label, question.id).toBe('我不太确定');
      expect(question.options[3].signals, question.id).toEqual([]);
      for (const option of question.options.slice(0, 3)) {
        expect(option.description?.trim().length, `${question.id}/${option.id}`).toBeGreaterThan(8);
        expect(option.signals.length, `${question.id}/${option.id}`).toBeGreaterThan(0);
        for (const signal of option.signals) {
          expect(signal.target).toBeGreaterThanOrEqual(0);
          expect(signal.target).toBeLessThanOrEqual(1);
          expect(signal.weight).toBeGreaterThan(0);
          expect(signal.weight).toBeLessThanOrEqual(1);
        }
      }
    }
  });

  it('题目 id、prompt、facet 不重复', () => {
    expect(new Set(questions.map((question) => question.id)).size).toBe(questions.length);
    expect(new Set(questions.map((question) => question.prompt)).size).toBe(questions.length);
    expect(new Set(questions.map((question) => `${question.category}:${question.facet}`)).size).toBe(questions.length);
  });

  it('每个维度都有可用的偏好方向，社会赞许特征不强迫玩家选择低值', () => {
    const universalFeatures = new Set(['safety', 'familyFriendly']);
    const issues: string[] = [];
    for (const feature of FEATURE_KEYS) {
      const targets = questions.flatMap((question) => question.options.flatMap((option) => option.signals.filter((signal) => signal.feature === feature).map((signal) => signal.target)));
      if (targets.length < 3) issues.push(`${feature} 覆盖不足`);
      if (!universalFeatures.has(feature) && Math.min(...targets) > 0.3) issues.push(`${feature} 缺少低值`);
      if (Math.max(...targets) < 0.7) issues.push(`${feature} 缺少高值`);
      if (!targets.some((target) => target >= 0.35 && target <= 0.65)) issues.push(`${feature} 缺少中值`);
    }
    expect(issues).toEqual([]);
  });

  it('玩家判为低质量或前置过强的题已退出正式题库', () => {
    for (const id of excludedQuestionIds) expect(questions.some((question) => question.id === id), id).toBe(false);
    for (const [id, requires] of Object.entries(questionRequirements)) {
      const question = questions.find((item) => item.id === id);
      if (question) expect(question.requires, id).toEqual(requires);
    }
  });

  it('生活阶段背景题存在且标记为锚题', () => {
    const anchors = questions.filter((question) => question.anchor);
    expect(anchors.map((question) => question.id)).toEqual(['context-life-focus']);
    expect(anchors[0].contextOnly).toBe(true);
  });
  it('县级专项题只在县级单位模式可用', () => {
    const countyQuestions = questions.filter((question) => question.id.startsWith('local-'));
    expect(countyQuestions.length).toBeGreaterThan(60);
    for (const question of countyQuestions) expect(question.scopes, question.id).toEqual(['cn-county']);
    for (const question of questions.filter((item) => !item.id.startsWith('local-'))) {
      expect(question.scopes, question.id).toBeUndefined();
    }
  });

  it('新增城市基因维度至少被题目覆盖一次', () => {
    const covered = new Set(questions.flatMap((question) => question.options.flatMap((option) => option.signals.map((signal) => signal.feature))));
    for (const feature of FEATURE_KEYS) expect(covered.has(feature), feature).toBe(true);
  });
});
