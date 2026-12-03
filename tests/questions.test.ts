import { describe, expect, it } from 'vitest';
import { questions } from '../src/data/questions';
import { FEATURE_KEYS, type QuestionCategory } from '../src/types';
import { excludedQuestionIds, questionRequirements } from '../src/data/questions/quality';

const categories: QuestionCategory[] = [
  'climate','geography','urbanForm','architecture','history','culture','economy',
  'dailyLife','society','governance','symbols','networks','lifeStage',
];

describe('题库 v2', () => {
  it('题目总量和类别覆盖达标', () => {
    expect(questions.length).toBeGreaterThanOrEqual(460);
    for (const category of categories) {
      expect(questions.filter((question) => question.category === category).length, category).toBeGreaterThanOrEqual(20);
    }
  });
  it('每题固定 3 个具体选项 + 我不太确定', () => {
    for (const question of questions) {
      expect(question.options, question.id).toHaveLength(4);
      expect(question.options[3].label, question.id).toBe('我不太确定');
      expect(question.options[3].signals, question.id).toEqual([]);
      for (const option of question.options.slice(0, 3)) {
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
  it('每个维度都有低、中、高目标覆盖，避免题目只会推高所有偏好', () => {
    for (const feature of FEATURE_KEYS) {
      const targets = questions.flatMap((question) => question.options.flatMap((option) => option.signals.filter((signal) => signal.feature === feature).map((signal) => signal.target)));
      expect(targets.length, feature).toBeGreaterThanOrEqual(3);
      expect(Math.min(...targets), `${feature} 低值`).toBeLessThanOrEqual(0.3);
      expect(Math.max(...targets), `${feature} 高值`).toBeGreaterThanOrEqual(0.7);
      expect(targets.some((target) => target >= 0.35 && target <= 0.65), `${feature} 中值`).toBe(true);
    }
  });

  it('玩家实测判为低质量的题已退出正式题库', () => {
    for (const id of excludedQuestionIds) expect(questions.some((question) => question.id === id), id).toBe(false);
    for (const [id, requires] of Object.entries(questionRequirements)) {
      const question = questions.find((item) => item.id === id);
      if (question) expect(question.requires, id).toEqual(requires);
    }
  });

  it('新增城市基因维度至少被题目覆盖一次', () => {
    const covered = new Set(questions.flatMap((question) => question.options.flatMap((option) => option.signals.map((signal) => signal.feature))));
    for (const feature of FEATURE_KEYS) expect(covered.has(feature), feature).toBe(true);
  });
});
