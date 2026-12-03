import type { City, MatchState, Question, RankedCity } from '../types';
import { AtlasBackdrop } from './AtlasBackdrop';
import { CityVisual } from './CityVisual';
import { buildCityIntroduction, buildMatchReasons, getDimensionScores } from '../engine/explain';

interface ResultViewProps {
  cities: City[];
  state: MatchState;
  questions: Question[];
  ranked: RankedCity[];
  insufficient: boolean;
  onRestart: () => void;
}

function locationLabel(city: City): string {
  if (city.scope === 'cn-province') return city.country;
  return [city.admin, city.country].filter(Boolean).join(' · ');
}

export function ResultView({ cities, state, questions, ranked, insufficient, onRestart }: ResultViewProps) {
  const winner = ranked[0];
  const alternatives = ranked.slice(1);
  const reasons = buildMatchReasons(winner.city, state, questions);
  const introduction = buildCityIntroduction(winner.city);
  const facts = [
    winner.city.population ? `公开资料人口约 ${winner.city.population.toLocaleString('zh-CN')}` : '',
    winner.city.area ? `面积约 ${winner.city.area.toLocaleString('zh-CN')} 平方公里` : '',
    winner.city.climate ? `近三十年年均温约 ${winner.city.climate.meanTemp.toFixed(1)}°C` : winner.city.elevation ? `海拔约 ${winner.city.elevation.toLocaleString('zh-CN')} 米` : '',
    winner.city.climate ? `年降水约 ${winner.city.climate.annualPrecip.toLocaleString('zh-CN')} 毫米` : '',
    winner.city.census?.growthRate !== undefined ? `2010–2020 人口变化 ${(winner.city.census.growthRate * 100).toFixed(1)}%` : '',
  ].filter(Boolean);
  const evidenceLayers = [
    winner.city.boundary ? '行政边界' : '',
    winner.city.climate ? '气候基线' : '',
    winner.city.census ? '人口普查' : '',
    winner.city.dataQuality?.officialProfile ? '官方县情' : '',
    winner.city.osmEvidence?.objectCount ? `${winner.city.osmEvidence.objectCount.toLocaleString('zh-CN')} 个 OSM 地物` : '',
  ].filter(Boolean);
  const officialSource = winner.city.sources.find((source) => /gov\.cn/i.test(source) && source !== winner.city.website);
  const dimensions = getDimensionScores(winner.city);
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
  const confidence = Math.round(state.confidence * 100);
  const searchUrl = `https://www.bing.com/search?q=${encodeURIComponent(`${winner.city.name} ${locationLabel(winner.city)} 城市 介绍 生活`)}`;
  const direction = winner.city.features.coastal >= 0.55
    ? '沿着水岸走，直到城市的边界变成风。'
    : winner.city.features.mountain >= 0.55
      ? '往高处走，找一条能看见整座城的坡道。'
      : winner.city.features.heritage >= 0.55
        ? '走进旧城，把一整天交给没有目的地的步行。'
        : '先不赶路，在一条陌生的街上坐到天色变化。';

  const shareResult = async () => {
    try {
      await navigator.share({
        title: `我的本命城市：${winner.city.name}`,
        text: `我的本命城市是 ${winner.city.name}，匹配把握 ${confidence}%。你会遇见哪一座？`,
        url: window.location.href,
      });
    } catch {
      // 用户取消分享时不额外提示，避免打断结果阅读。
    }
  };

  return (
    <div className="result-page">
      <header className="site-header site-header--compact">
        <a className="brand" href="./" aria-label="返回本命城市首页">
          <span className="brand__mark">SC</span>
          <span className="brand__name">本命城市</span>
        </a>
        <button type="button" className="text-button result-restart-top" onClick={onRestart}>再测一次</button>
      </header>

      <main className="result-layout">
        <section className="result-main">
          <div className="result-record">
            <span>{insufficient ? '目前最接近的城市' : '你的本命城市'}</span>
            <span>{cities.length.toLocaleString('zh-CN')} 个候选中</span>
          </div>

          <h1 className="result-city" data-testid="result-city">
            {winner.city.name}
            {winner.city.nameEn ? <span>{winner.city.nameEn}</span> : null}
          </h1>

          <p className="result-location">{locationLabel(winner.city)}</p>

          <div className={insufficient ? 'result-score result-score--low' : 'result-score'}>
            <span className="result-score__label">校准命中把握</span>
            <strong>{confidence}%</strong>
            <span className="result-score__rule" />
            <span className="result-score__note">
              {insufficient ? '线索还不够，保留一点悬念' : `基于 ${state.evidenceCount} 个有效线索 · 留出校准`}
            </span>
          </div>

          {insufficient ? (
            <p className="result-warning">你跳过了较多题目，或给出的偏好仍不足以把某一城从候选中稳定分开。现在显示的是当前最接近的一座，不足以称为“命中注定”。</p>
          ) : null}

          <p className="result-summary">{winner.city.summary}</p>

          <section className="city-introduction" aria-label="城市小传">
            <div className="section-heading"><span>城市小传</span><span className="section-heading__rule" /></div>
            <div className="city-introduction__body">
              {introduction.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            {facts.length ? <p className="city-facts">{facts.join(' · ')}</p> : null}
            {evidenceLayers.length ? (
              <p className="city-evidence">
                资料层：{evidenceLayers.join(' · ')}。所有数值用于相对匹配，不是城市官方排名。
              </p>
            ) : null}
            {winner.city.identityTags?.length ? <div className="identity-tags">{winner.city.identityTags.map((tag) => <span key={tag}>{tag}</span>)}</div> : null}
            <div className="city-reference-links">
              {winner.city.website ? <a href={winner.city.website} target="_blank" rel="noreferrer">城市官网</a> : null}
              {officialSource ? <a href={officialSource} target="_blank" rel="noreferrer">官方县情</a> : null}
              {winner.city.wikidataId ? <a href={`https://www.wikidata.org/wiki/${winner.city.wikidataId}`} target="_blank" rel="noreferrer">Wikidata 资料</a> : null}
            </div>
          </section>

          <div className="result-section">
            <div className="section-heading"><span>为什么是这里</span><span className="section-heading__rule" /></div>
            <div className="reason-grid">
              {reasons.length ? reasons.map((reason, index) => (
                <article className="reason" key={reason.feature}>
                  <span className="reason__index">{String(index + 1).padStart(2, '0')}</span>
                  <div><h2>{reason.label}</h2><p>{reason.text}</p></div>
                </article>
              )) : (
                <article className="reason">
                  <span className="reason__index">01</span>
                  <div><h2>生活底色</h2><p>{winner.city.highlights[0] ?? winner.city.summary}</p></div>
                </article>
              )}
            </div>
          </div>

          <div className="result-section result-section--split">
            <div>
              <div className="section-heading"><span>城市侧面</span><span className="section-heading__rule" /></div>
              <div className="dimension-list">
                {dimensions.map((dimension) => (
                  <div className="dimension" key={dimension.label}>
                    <span>{dimension.label}</span>
                    <span className="dimension__track"><span style={{ width: `${Math.max(4, dimension.value * 100)}%` }} /></span>
                    <strong>{Math.round(dimension.value * 100)}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="city-fragments">
              <div className="section-heading"><span>你可能会喜欢的片段</span><span className="section-heading__rule" /></div>
              <p>{direction}</p>
              <ul>{winner.city.highlights.slice(0, 3).map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
          </div>

          {alternatives.length ? (
            <div className="result-section alternatives">
              <div className="section-heading"><span>建议一起看的候选池</span><span className="section-heading__rule" /></div>
              <div className="alternative-list">
                {alternatives.map((entry) => (
                  <div className="alternative" key={entry.city.id}>
                    <span>{entry.city.name}</span>
                    <span>{locationLabel(entry.city)}</span>
                    <strong>{entry.rank === 2 ? '次选' : `第${['', '', '三', '四', '五'][entry.rank] ?? entry.rank}候选`}</strong>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="result-actions">
            <button type="button" className="primary-button" onClick={onRestart}>回到起点<span aria-hidden="true">↗</span></button>
            <a className="external-button" href={searchUrl} target="_blank" rel="noreferrer">在浏览器搜索 {winner.city.name}<span aria-hidden="true">↗</span></a>
            {canShare ? <button type="button" className="text-button" onClick={shareResult}>分享这次结果</button> : null}
          </div>

          <p className="result-disclaimer">这是基于城市画像和你本题选择得到的偏好匹配，不是科学测评、旅行建议或命运预测。城市永远比一张画像更复杂。</p>
        </section>

        <aside className="result-visual">
          <CityVisual city={winner.city} />
          <AtlasBackdrop
            cities={cities}
            posterior={state.posterior}
            resultCityId={winner.city.id}
            caption={`${winner.city.latitude.toFixed(2)}° / ${winner.city.longitude.toFixed(2)}°`}
          />
          <div className="result-visual__note">
            <span>你的坐标已经落定</span>
            <p>{winner.city.name} · {locationLabel(winner.city)}</p>
          </div>
        </aside>
      </main>
    </div>
  );
}
