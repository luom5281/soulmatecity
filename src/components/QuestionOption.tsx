import type { Answer, QuestionCategory } from '../types';

interface QuestionOptionProps {
  answer: Answer;
  letter: string;
  selected: boolean;
  onToggle: () => void;
}

export function QuestionOption({ answer, letter, selected, onToggle }: QuestionOptionProps) {
  const uncertain = answer.label === '我不太确定';
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      className={[selected ? 'option-row is-selected' : 'option-row', uncertain ? 'option-row--uncertain' : ''].filter(Boolean).join(' ')}
      onClick={onToggle}
    >
      <span className="option-row__letter" aria-hidden="true">{letter}</span>
      <span className="option-row__body">
        <span className="option-row__label">{answer.label}</span>
        {answer.description ? <span className="option-row__description">{answer.description}</span> : null}
      </span>
      <span className="option-row__mark" aria-hidden="true"><span /></span>
    </button>
  );
}

const glyphs: Record<QuestionCategory, React.ReactNode> = {
  climate: <><circle cx="24" cy="24" r="7" /><path d="M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5" /></>,
  geography: <><path d="M4 39L17 12l8 15 6-8 13 20H4Z" /><path d="M12 39l8-12 5 8 4-6 8 10" /></>,
  urbanForm: <><path d="M5 41V18h10v23M15 41V9h12v32M27 41V24h12v17" /><path d="M2 41h44M8 24h4M8 30h4M19 16h4M19 23h4M31 30h4" /></>,
  architecture: <><path d="M6 40h36M10 40V22M38 40V22M8 22h32L24 8 8 22Z" /><path d="M17 40V29c0-4 3-7 7-7s7 3 7 7v11" /></>,
  history: <><circle cx="24" cy="24" r="17" /><path d="M24 11v13l9 6M7 24h5M36 24h5" /></>,
  culture: <><path d="M9 13h30v26H9zM15 19h18M15 25h18M15 31h11" /></>,
  economy: <><path d="M5 39h38M9 39V24h7v15M21 39V14h7v25M33 39V19h7v20" /><path d="M7 14l8-6 7 4 9-7 7 5" /></>,
  dailyLife: <><circle cx="24" cy="24" r="8" /><path d="M24 5v6M24 37v6M5 24h6M37 24h6" /><path d="M12 36c3 2 6 3 12 3s9-1 12-3" /></>,
  society: <><circle cx="17" cy="18" r="7" /><circle cx="32" cy="21" r="6" /><path d="M5 40c1-8 5-12 12-12s11 4 12 12M27 31c7 0 11 3 12 9" /></>,
  governance: <><path d="M7 17h34M12 17v19M36 17v19M7 40h34M24 7l17 10H7L24 7Z" /><path d="M18 40V27h12v13" /></>,
  symbols: <><path d="M24 5l5 13 14 1-11 9 4 14-12-8-12 8 4-14L5 19l14-1 5-13Z" /></>,
  networks: <><circle cx="10" cy="25" r="5" /><circle cx="24" cy="11" r="5" /><circle cx="38" cy="25" r="5" /><circle cx="24" cy="39" r="5" /><path d="M14 22l7-7M27 14l7 8M35 28l-7 7M21 34l-8-6" /></>,
  lifeStage: <><path d="M24 42s-14-8-14-20a8 8 0 0 1 14-5 8 8 0 0 1 14 5c0 12-14 20-14 20Z" /></>,
};

export function CategoryGlyph({ category }: { category: QuestionCategory }) {
  return <svg viewBox="0 0 48 48" className="category-glyph" aria-hidden="true">{glyphs[category]}</svg>;
}

export const categoryLabels: Record<QuestionCategory, string> = {
  climate: '气候体感', geography: '地理与自然', urbanForm: '城市空间', architecture: '建筑与材料',
  history: '历史层积', culture: '文化生活', economy: '产业与机会', dailyLife: '日常质感',
  society: '社会关系', governance: '治理与规划', symbols: '城市符号', networks: '城市网络', lifeStage: '人生阶段',
};
