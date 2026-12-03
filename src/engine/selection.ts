import type { Answer } from '../types';

export function toggleAnswerSelection(current: Answer[], answer: Answer): Answer[] {
  const uncertain = answer.label === '我不太确定';
  const alreadySelected = current.some((item) => item.id === answer.id);
  if (uncertain) return alreadySelected ? [] : [answer];
  const withoutUncertain = current.filter((item) => item.label !== '我不太确定');
  return alreadySelected
    ? withoutUncertain.filter((item) => item.id !== answer.id)
    : [...withoutUncertain, answer];
}
