interface ConfidenceMeterProps {
  confidence: number;
  answeredCount: number;
  featureGroups?: number;
}

export function ConfidenceMeter({ confidence, answeredCount, featureGroups = 0 }: ConfidenceMeterProps) {
  const percentage = Math.min(100, Math.max(0, confidence * 100));
  const marker = Math.max(0.5, percentage);
  const notStarted = answeredCount === 0;

  return (
    <section className="confidence" aria-label="匹配置信度">
      <div className="confidence__headline">
        <span>当前把握</span>
        <strong>{notStarted ? '待开始' : `${percentage < 10 ? percentage.toFixed(1) : Math.round(percentage)}%`}</strong>
      </div>

      <div
        className="confidence__scale"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
        aria-label="本命城市匹配把握"
      >
        <span className="confidence__fill" style={{ width: `${percentage}%` }} />
        <span className="confidence__target" />
        <span className="confidence__marker" style={{ left: `${marker}%` }} />
      </div>

      <div className="confidence__ticks" aria-hidden="true">
        <span>0</span>
        <span>25</span>
        <span>50</span>
        <span>75</span>
        <span className="confidence__goal">90</span>
        <span>100</span>
      </div>

      <p className="confidence__note">
        {notStarted ? '完成背景题后开始积累有效线索。' : `已收集 ${answeredCount} 个有效线索，覆盖 ${featureGroups} 类城市维度。校准概率达到 90% 后揭晓单城。`}
      </p>
    </section>
  );
}
