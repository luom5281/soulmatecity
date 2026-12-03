import { describe, expect, it } from 'vitest';
import { toggleAnswerSelection } from '../src/engine/selection';
import type { Answer } from '../src/types';

const a: Answer = { id: 'a', label: '甲', signals: [] };
const b: Answer = { id: 'b', label: '乙', signals: [] };
const unsure: Answer = { id: 'd', label: '我不太确定', signals: [] };

describe('多选交互', () => {
  it('普通选项可以多选和取消', () => {
    expect(toggleAnswerSelection([], a)).toEqual([a]);
    expect(toggleAnswerSelection([a], b)).toEqual([a, b]);
    expect(toggleAnswerSelection([a, b], a)).toEqual([b]);
  });
  it('选择不确定会清空其他选项，再次点击取消', () => {
    expect(toggleAnswerSelection([a, b], unsure)).toEqual([unsure]);
    expect(toggleAnswerSelection([unsure], unsure)).toEqual([]);
  });
  it('选择普通选项会取消不确定', () => {
    expect(toggleAnswerSelection([unsure], b)).toEqual([b]);
  });
});
