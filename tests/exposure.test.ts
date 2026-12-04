import { beforeEach, describe, expect, it } from 'vitest';
import { readRecentQuestionIds, rememberQuestionExposure } from '../src/engine/exposure';

describe('跨回合题目曝光记录', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('记录看过的题并在后续回合返回', () => {
    rememberQuestionExposure('q-one');
    rememberQuestionExposure('q-two');
    const ids = readRecentQuestionIds();
    expect(ids).toContain('q-one');
    expect(ids).toContain('q-two');
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('损坏的本地记录不会阻止开始答题', () => {
    window.localStorage.setItem('soulmatecity:question-exposure:v1', '{broken');
    expect(readRecentQuestionIds()).toEqual([]);
  });

  it('过期记录会被忽略', () => {
    window.localStorage.setItem('soulmatecity:question-exposure:v1', JSON.stringify({
      old: { lastSeen: Date.now() - 90 * 24 * 60 * 60 * 1000, count: 2 },
    }));
    expect(readRecentQuestionIds()).toEqual([]);
  });
});
