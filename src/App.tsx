import { useEffect, useMemo, useState } from 'react';
import type { Answer, City, MatchState, Question } from './types';
import { CANDIDATE_COUNTS, loadCandidates } from './data/candidates';
import { questions } from './data/questions';
import { applyAnswers, canReveal, createInitialState, rankCities, undoLastAnswer } from './engine/matcher';
import { selectNextQuestion } from './engine/selector';
import { toggleAnswerSelection } from './engine/selection';
import { readRecentQuestionIds, rememberQuestionExposure } from './engine/exposure';
import { AtlasBackdrop } from './components/AtlasBackdrop';
import { ModePicker, type ChinaPrecision, type MapMode } from './components/ModePicker';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';

type View = 'landing' | 'quiz' | 'result';

interface Session {
  cities: City[];
  state: MatchState;
  question: Question | null;
  selectedAnswers: Answer[];
  seed: number;
  insufficient: boolean;
}

const MAX_QUESTIONS = 60;

export function App() {
  const [view, setView] = useState<View>('landing');
  const [mode, setMode] = useState<MapMode>('global');
  const [precision, setPrecision] = useState<ChinaPrecision>('cn-prefecture');
  const [session, setSession] = useState<Session | null>(null);
  const [previewCities, setPreviewCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState('');

  const activeScope = mode === 'china' ? precision : 'global';
  const landingCities = previewCities;
  const ranked = useMemo(
    () => session ? rankCities(session.state.posterior, session.cities, 5) : [],
    [session],
  );

  useEffect(() => {
    let cancelled = false;
    setLoadError('');
    setPreviewCities([]);
    loadCandidates(activeScope)
      .then((cities) => { if (!cancelled) setPreviewCities(cities); })
      .catch(() => { if (!cancelled) setLoadError('候选地图加载失败，请刷新后重试。'); });
    return () => { cancelled = true; };
  }, [activeScope]);

  useEffect(() => {
    if (session?.question) rememberQuestionExposure(session.question.id);
  }, [session?.question?.id]);

  const start = async () => {
    if (loading) return;
    setLoading(true);
    setLoadError('');
    try {
      const cities = await loadCandidates(activeScope);
      const state = createInitialState(cities);
      const seed = typeof crypto !== 'undefined' && crypto.getRandomValues
        ? crypto.getRandomValues(new Uint32Array(1))[0]
        : Date.now();
      const question = selectNextQuestion(state, cities, questions, [], seed, readRecentQuestionIds());
      setSession({ cities, state, question, selectedAnswers: [], seed, insufficient: false });
      setView('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setLoadError('候选地图加载失败，请刷新后重试。');
    } finally {
      setLoading(false);
    }
  };

  const toggleAnswer = (answer: Answer) => {
    setSession((current) => {
      if (!current) return current;
      return { ...current, selectedAnswers: toggleAnswerSelection(current.selectedAnswers, answer) };
    });
  };

  const confirmAnswer = () => {
    setSession((current) => {
      if (!current?.question || current.selectedAnswers.length === 0) return current;

      const nextState = applyAnswers(current.state, current.cities, current.question, current.selectedAnswers);
      const reachedGoal = nextState.confidence >= 0.9 && canReveal(
        nextState.posterior,
        nextState.answeredIds.length,
        nextState.evidenceCount,
        nextState.evidenceFeatures,
      );
      const nextQuestion = selectNextQuestion(
        nextState,
        current.cities,
        questions,
        nextState.answeredIds,
        current.seed,
        readRecentQuestionIds(),
      );
      const exhausted = !nextQuestion || nextState.answeredIds.length >= MAX_QUESTIONS;

      if (reachedGoal || exhausted) {
        setView('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return {
          ...current,
          state: nextState,
          question: null,
          selectedAnswers: [],
          insufficient: !reachedGoal,
        };
      }

      return {
        ...current,
        state: nextState,
        question: nextQuestion,
        selectedAnswers: [],
      };
    });
  };

  const goBack = () => {
    setSession((current) => {
      if (!current || current.state.history.length === 0) return current;
      const last = current.state.history.at(-1);
      const restored = undoLastAnswer(current.state);
      const previousQuestion = questions.find((question) => question.id === last?.questionId) ?? null;
      return {
        ...current,
        state: restored,
        question: previousQuestion,
        selectedAnswers: [],
      };
    });
    setView('quiz');
  };

  const finishEarly = () => {
    setSession((current) => current ? { ...current, question: null, selectedAnswers: [], insufficient: true } : current);
    setView('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const restart = () => {
    setSession(null);
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'quiz' && session?.question) {
    return (
      <QuizView
        cities={session.cities}
        question={session.question}
        state={session.state}
        selectedAnswers={session.selectedAnswers}
        onToggle={toggleAnswer}
        onConfirm={confirmAnswer}
        onBack={goBack}
        onFinishEarly={finishEarly}
      />
    );
  }

  if (view === 'result' && session && ranked.length > 0) {
    return (
      <ResultView
        cities={session.cities}
        state={session.state}
        questions={questions}
        ranked={ranked}
        insufficient={session.insufficient}
        onRestart={restart}
      />
    );
  }

  return (
    <div className="landing-page">
      <header className="site-header">
        <a className="brand" href="./" aria-label="本命城市首页">
          <span className="brand__mark">SC</span>
          <span className="brand__name">本命城市</span>
        </a>
        <p className="site-header__note">一座城，与你此刻的生活相合</p>
      </header>

      <main>
        <section className="landing-hero">
          <div className="landing-copy">
            <div className="edition-line">
              <span>城市偏好档案</span>
              <span>2026 / 冬</span>
            </div>

            <h1 className="hero-title">
              <span className="hero-title__cn">本命城市</span>
              <span className="hero-title__en">Soulmate City</span>
            </h1>

            <p className="hero-lede">
              不是挑一座最有名的城市，而是找出与你此刻的气候、节奏、饮食和人生阶段最相合，也最愿意长期停留的地方。
            </p>

            <ModePicker
              mode={mode}
              precision={precision}
              counts={CANDIDATE_COUNTS}
              onModeChange={setMode}
              onPrecisionChange={setPrecision}
              disabled={loading}
            />

            <div className="landing-actions">
              <button type="button" className="primary-button" onClick={start} disabled={loading}>
                {loading ? '正在展开地图' : '开始找城市'}
                <span aria-hidden="true">↗</span>
              </button>
              <span className="landing-actions__note">不登录 · 不留痕 · 约 32–55 个有效线索 · 最多 60 题</span>
            </div>
            {loadError ? <p className="load-error" role="alert">{loadError}</p> : null}
          </div>

          <div className="landing-visual">
            <AtlasBackdrop
              cities={landingCities}
              caption={landingCities.length ? `${landingCities.length.toLocaleString('zh-CN')} 个候选坐标` : '正在读取候选坐标'}
            />
            <div className="landing-visual__note">
              <span>候选坐标已展开</span>
              <p>每一次回答，都会让这张图更安静一点。</p>
            </div>
          </div>
        </section>

        <section className="method-strip" aria-label="匹配方法">
          <article className="method-item">
            <span className="method-item__index">01</span>
            <h2>不让你直接选城市</h2>
            <p>题目只问生活场景。城市名不会出现在答案里。</p>
          </article>
          <article className="method-item">
            <span className="method-item__index">02</span>
            <h2>下一题由上一题决定</h2>
            <p>没有固定顺序，系统优先问最能缩小范围的那一题。</p>
          </article>
          <article className="method-item">
            <span className="method-item__index">03</span>
            <h2>到 90% 才给出名字</h2>
            <p>如果线索不够，会如实保留悬念，不把猜测包装成命中注定。</p>
          </article>
        </section>

        <section className="about-strip" id="about">
          <p className="about-strip__title">关于这本城市档案</p>
          <p>
            “本命城市”指与你当前最重视的生活方式最相合、最想长期停留的城市。匹配依据是城市的气候、地理、节奏、文化、社交与机会画像，不是命理判断，也不代表城市优劣。
          </p>
          <p>
            题目中固定保留“我不太确定”。选择它不会暗中偏向任何城市，只会跳过这一次推断。
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>本命城市 · Soulmate City</span>
        <span>把城市当作一张可以慢慢读的纸</span>
      </footer>
    </div>
  );
}
