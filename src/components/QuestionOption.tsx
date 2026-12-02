import type { Answer, QuestionCategory } from '../types';

interface QuestionOptionProps {
  answer: Answer;
  letter: string;
  selected: boolean;
  onSelect: () => void;
}

export function QuestionOption({ answer, letter, selected, onSelect }: QuestionOptionProps) {
  const uncertain = answer.label === '我不太确定';

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={[
        'option-row',
        selected ? 'is-selected' : '',
        uncertain ? 'option-row--uncertain' : '',
      ].filter(Boolean).join(' ')}
      onClick={onSelect}
    >
      <span className="option-row__letter" aria-hidden="true">{letter}</span>
      <span className="option-row__body">
        <span className="option-row__label">{answer.label}</span>
        {answer.description ? (
          <span className="option-row__description">{answer.description}</span>
        ) : null}
      </span>
      <span className="option-row__mark" aria-hidden="true">
        <span />
      </span>
    </button>
  );
}

export function CategoryGlyph({ category }: { category: QuestionCategory }) {
  const paths: Record<QuestionCategory, React.ReactNode> = {
    climate: (
      <>
        <circle cx="24" cy="24" r="7" />
        <path d="M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5" />
      </>
    ),
    geography: (
      <>
        <path d="M4 39L17 12l8 15 6-8 13 20H4Z" />
        <path d="M12 39l8-12 5 8 4-6 8 10" />
      </>
    ),
    pace: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M24 12v12l9 5M7 24h5M36 24h5" />
      </>
    ),
    culture: (
      <>
        <path d="M6 40h36M10 40V22M38 40V22M8 22h32L24 8 8 22Z" />
        <path d="M17 40V29c0-4 3-7 7-7s7 3 7 7v11" />
      </>
    ),
    social: (
      <>
        <circle cx="17" cy="18" r="7" />
        <circle cx="32" cy="21" r="6" />
        <path d="M5 40c1-8 5-12 12-12s11 4 12 12M27 31c7 0 11 3 12 9" />
      </>
    ),
    life: (
      <>
        <circle cx="24" cy="24" r="17" />
        <path d="M24 10l4 10 10 4-10 4-4 10-4-10-10-4 10-4 4-10Z" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 48 48" className="category-glyph" aria-hidden="true">
      {paths[category]}
    </svg>
  );
}

export const categoryLabels: Record<QuestionCategory, string> = {
  climate: '气候与身体感受',
  geography: '地理与日常风景',
  pace: '节奏与城市声音',
  culture: '文化与饮食',
  social: '人与人的距离',
  life: '长期生活的重量',
};
