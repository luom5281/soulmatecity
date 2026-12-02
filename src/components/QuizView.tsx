import { useEffect, useRef } from 'react';
import type { Answer, City, MatchState, Question } from '../types';
import { AtlasBackdrop } from './AtlasBackdrop';
import { ConfidenceMeter } from './ConfidenceMeter';
import { CategoryGlyph, QuestionOption, categoryLabels } from './QuestionOption';

interface QuizViewProps {
  cities: City[];
  question: Question;
  state: MatchState;
  selectedAnswer: Answer | null;
  onSelect: (answer: Answer) => void;
  onConfirm: () => void;
  onBack: () => void;
}

export function QuizView({
  cities,
  question,
  state,
  selectedAnswer,
  onSelect,
  onConfirm,
  onBack,
}: QuizViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const answeredCount = state.answeredIds.length;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [question.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const number = Number(event.key);
      if (number >= 1 && number <= question.options.length) {
        onSelect(question.options[number - 1]);
      }
      const target = event.target;
      const focusedControl = target instanceof HTMLElement && target.closest('button, a, input, textarea, select');
      if (event.key === 'Enter' && selectedAnswer && !focusedControl) {
        onConfirm();
      }
      if (event.key === 'Backspace' && state.history.length > 0) {
        event.preventDefault();
        onBack();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, onConfirm, onSelect, question.options, selectedAnswer, state.history.length]);

  return (
    <div className="quiz-page">
      <header className="site-header site-header--compact">
        <a className="brand" href="./" aria-label="返回本命城市首页">
          <span className="brand__mark">SC</span>
          <span className="brand__name">本命城市</span>
        </a>
        <p className="site-header__note">题目随你变化，没有固定顺序</p>
      </header>

      <main className="quiz-layout">
        <section className="quiz-panel">
          <div className="quiz-meta">
            <span className="quiz-meta__index">第 {answeredCount + 1} 个线索</span>
            <span className="quiz-meta__category">
              <CategoryGlyph category={question.category} />
              {categoryLabels[question.category]}
            </span>
          </div>

          <h2 className="question-prompt" tabIndex={-1} ref={headingRef}>
            {question.prompt}
          </h2>

          <div className="option-list" role="radiogroup" aria-label={question.prompt}>
            {question.options.map((answer, index) => (
              <QuestionOption
                key={answer.id}
                answer={answer}
                letter={String.fromCharCode(65 + index)}
                selected={selectedAnswer?.id === answer.id}
                onSelect={() => onSelect(answer)}
              />
            ))}
          </div>

          <div className="quiz-actions">
            <button
              type="button"
              className="text-button"
              onClick={onBack}
              disabled={state.history.length === 0}
            >
              上一个线索
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={onConfirm}
              disabled={!selectedAnswer}
            >
              确认这一项
              <span aria-hidden="true">↗</span>
            </button>
          </div>

          <p className="keyboard-hint">按数字键 1–4 选择，Enter 确认</p>
        </section>

        <aside className="quiz-aside">
          <div className="quiz-aside__atlas">
            <AtlasBackdrop
              cities={cities}
              posterior={state.posterior}
              compact
              caption={`${cities.length.toLocaleString('zh-CN')} 个候选`}
            />
          </div>
          <ConfidenceMeter confidence={state.confidence} answeredCount={state.evidenceCount} />
          <p className="quiz-aside__note">
            这张图只显示城市分布，不显示答案。答题越多，亮起的范围越窄。
          </p>
        </aside>
      </main>
    </div>
  );
}
