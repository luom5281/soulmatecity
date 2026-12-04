import { describe, expect, it } from 'vitest';
import { FEATURE_KEYS, type FeatureKey } from '../src/types';
import { matchConfidence } from '../src/engine/matcher';

const features = [...FEATURE_KEYS] as FeatureKey[];

function posterior(length: number, first: number, second: number): Float64Array {
  const values = new Float64Array(length);
  values[0] = first;
  values[1] = second;
  const rest = Math.max(0, 1 - first - second);
  for (let index = 2; index < length; index += 1) values[index] = rest / Math.max(1, length - 2);
  return values;
}

describe('校准后的 top1 把握', () => {
  it('候选几乎并列时不会因为线索多就给出高把握', () => {
    const diffuse = new Float64Array(500);
    diffuse.fill(1 / 500);
    const confidence = matchConfidence(diffuse, 60, features, 1);
    expect(confidence).toBeLessThan(0.2);
  });

  it('大候选池完全弥散时也不会给出虚假高把握', () => {
    const diffuse = new Float64Array(2974);
    diffuse.fill(1 / 2974);
    expect(matchConfidence(diffuse, 60, features, 1)).toBeLessThan(0.2);
  });

  it('第一名明显领先时，概率会高于弥散分布，但不伪装成 100%', () => {
    const decisive = posterior(500, 0.72, 0.03);
    const confidence = matchConfidence(decisive, 60, features, 0.95);
    expect(confidence).toBeGreaterThan(0.7);
    expect(confidence).toBeLessThanOrEqual(0.985);
  });

  it('数百个候选时不会把相对领先的 top1 压成个位数把握', () => {
    const moderate = matchConfidence(posterior(500, 0.01, 0.009), 60, features, 1);
    expect(moderate).toBeGreaterThan(0.25);
    expect(moderate).toBeLessThan(0.7);
  });

  it('数百个候选中出现明显领先时，把握可以进入高置信区间但不越过封顶', () => {
    const decisive = matchConfidence(posterior(500, 0.08, 0.01), 60, features, 1);
    expect(decisive).toBeGreaterThanOrEqual(0.8);
    expect(decisive).toBeLessThanOrEqual(0.88);
  });
  it('概率不会随候选数量机械变化到不合常理', () => {
    const small = matchConfidence(posterior(34, 0.4, 0.05), 48, features, 0.9);
    const large = matchConfidence(posterior(2974, 0.4, 0.05), 48, features, 0.9);
    expect(small).toBeGreaterThan(0.4);
    expect(large).toBeGreaterThan(0.4);
  });
});
