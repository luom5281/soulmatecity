import { useEffect, useRef } from 'react';
import type { Answer, City, MatchState, Question } from '../types';
import { coveredFeatureGroups } from '../engine/matcher';
import { AtlasBackdrop } from './AtlasBackdrop';
import { ConfidenceMeter } from './ConfidenceMeter';
import { CategoryGlyph, QuestionOption, categoryLabels } from './QuestionOption';

interface QuizViewProps {
  cities: City[];
  question: Question;
  state: MatchState;
  selectedAnswers: Answer[];
  onToggle: (answer: Answer) => void;
  onConfirm: () => void;
  onBack: () => void;
  onFinishEarly: () => void;
}

export function QuizView({ cities, question, state, selectedAnswers, onToggle, onConfirm, onBack, onFinishEarly }: QuizViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const questionIndexLabel = question.contextOnly ? '背景问题' : `第 ${state.evidenceCount + 1} 个线索`;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [question.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const number = Number(event.key);
      if (number >= 1 && number <= question.options.length) onToggle(question.options[number - 1]);
      const target = event.target;
      const focusedControl = target instanceof HTMLElement && target.closest('button, a, input, textarea, select');
      if (event.key === 'Enter' && selectedAnswers.length > 0 && !focusedControl) onConfirm();
      if (event.key === 'Backspace' && state.history.length > 0) {
        event.preventDefault();
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, onConfirm, onToggle, question.options, selectedAnswers.length, state.history.length]);

  return (
    <div className="quiz-page">
      <header className="site-header site-header--compact">
        <a className="brand" href="./" aria-label="返回本命城市首页"><span className="brand__mark">SC</span><span className="brand__name">本命城市</span></a>
        <p className="site-header__note">题目随你变化，可多选，没有固定顺序</p>
      </header>
      <main className="quiz-layout">
        <section className="quiz-panel">
          <div className="quiz-meta">
            <span className="quiz-meta__index">{questionIndexLabel}</span>
            <span className="quiz-meta__category"><CategoryGlyph category={question.category} />{categoryLabels[question.category]}</span>
          </div>
          <h2 className="question-prompt" tabIndex={-1} ref={headingRef}>{question.prompt}</h2>
          <p className="question-hint">{question.contextOnly ? '这是背景问题，只决定后续题目范围，不参与城市匹配。选择“我不太确定”时，其他选项会自动取消。' : '这一题可以多选。选择“我不太确定”时，其他选项会自动取消。'}</p>
          <div className="option-list" role="group" aria-label={question.prompt} aria-multiselectable="true">
            {question.options.map((answer, index) => (
              <QuestionOption
                key={answer.id}
                answer={answer}
                letter={String.fromCharCode(65 + index)}
                selected={selectedAnswers.some((item) => item.id === answer.id)}
                onToggle={() => onToggle(answer)}
              />
            ))}
          </div>
          <div className="quiz-actions">
            <div className="quiz-actions__secondary">
              <button type="button" className="text-button" onClick={onBack} disabled={state.history.length === 0}>上一个线索</button>
              {state.evidenceCount >= 24 ? <button type="button" className="text-button" onClick={onFinishEarly}>先看当前结果</button> : null}
            </div>
            <button type="button" className="primary-button" onClick={onConfirm} disabled={selectedAnswers.length === 0}>
              确认所选{selectedAnswers.length ? `（${selectedAnswers.length}）` : ''}<span aria-hidden="true">↗</span>
            </button>
          </div>
          <p className="keyboard-hint">按数字键 1–4 切换选项，Enter 确认</p>
        </section>
        <aside className="quiz-aside">
          <div className="quiz-aside__atlas"><AtlasBackdrop cities={cities} posterior={state.posterior} compact caption={`${cities.length.toLocaleString('zh-CN')} 个候选`} /></div>
          <ConfidenceMeter confidence={state.confidence} answeredCount={state.evidenceCount} featureGroups={coveredFeatureGroups(state.evidenceFeatures)} />
          <p className="quiz-aside__note">这张图只显示城市分布。回答覆盖的维度越广，结果才越值得相信。</p>
        </aside>
      </main>
    </div>
  );
}
