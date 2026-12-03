import type { Answer, Question, QuestionCategory, Signal } from '../../types';

type Choice = Omit<Answer, 'id'>;

export const signal = (feature: Signal['feature'], target: number, weight: number): Signal => ({ feature, target, weight });

export function createQuestion(
  category: QuestionCategory,
  facet: string,
  id: string,
  prompt: string,
  choices: [Choice, Choice, Choice],
): Question {
  return {
    id,
    type: 'choice',
    category,
    facet,
    prompt,
    options: [
      { id: `${id}-a`, ...choices[0] },
      { id: `${id}-b`, ...choices[1] },
      { id: `${id}-c`, ...choices[2] },
      {
        id: `${id}-d`,
        label: '我不太确定',
        description: '这一题我暂时没有明显偏好',
        signals: [],
      },
    ],
  };
}
