import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QuizView } from '../src/components/QuizView';
import { createInitialState } from '../src/engine/matcher';
import { FEATURE_KEYS, type City, type CityFeatures, type Question } from '../src/types';

const features = Object.fromEntries(FEATURE_KEYS.map((key) => [key, 0.5])) as CityFeatures;
const city: City = {
  id: 'test', name: '测试城', country: '测试国', countryCode: 'TS', scope: 'global',
  latitude: 0, longitude: 0, profileLevel: 'derived', summary: '测试', highlights: ['测试'],
  features, sources: ['https://example.com'],
};
const question: Question = {
  id: 'q', type: 'choice', category: 'geography', facet: '测试维度', prompt: '测试问题',
  options: [
    { id: 'a', label: '甲', signals: [{ feature: 'water', target: 0.8, weight: 1 }] },
    { id: 'b', label: '乙', signals: [{ feature: 'mountain', target: 0.8, weight: 1 }] },
    { id: 'c', label: '丙', signals: [{ feature: 'green', target: 0.8, weight: 1 }] },
    { id: 'd', label: '我不太确定', signals: [] },
  ],
};

describe('问答键盘操作', () => {
  it('焦点在选项按钮时按 Enter 不会确认旧答案', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onSelect = vi.fn();
    render(
      <QuizView
        cities={[city]}
        question={question}
        state={createInitialState([city])}
        selectedAnswers={[question.options[0]]}
        onToggle={onSelect}
        onConfirm={onConfirm}
        onBack={vi.fn()}
        onFinishEarly={vi.fn()}
      />,
    );
    screen.getByRole('checkbox', { name: /乙/ }).focus();
    await user.keyboard('{Enter}');
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
