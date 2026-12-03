import type { CityScope } from '../types';

export type MapMode = 'global' | 'china';
export type ChinaPrecision = 'cn-province' | 'cn-prefecture' | 'cn-county';

interface ModePickerProps {
  mode: MapMode;
  precision: ChinaPrecision;
  counts: Record<CityScope, number>;
  onModeChange: (mode: MapMode) => void;
  onPrecisionChange: (precision: ChinaPrecision) => void;
  disabled?: boolean;
}

const precisionOptions: Array<{
  value: ChinaPrecision;
  label: string;
  note: string;
}> = [
  { value: 'cn-province', label: '省级', note: '先看大区域气质' },
  { value: 'cn-prefecture', label: '地级市', note: '包含省会与直辖市' },
  { value: 'cn-county', label: '县级单位', note: '区、县、旗与县级市' },
];

export function ModePicker({
  mode,
  precision,
  counts,
  onModeChange,
  onPrecisionChange,
  disabled = false,
}: ModePickerProps) {
  return (
    <fieldset className="mode-picker" disabled={disabled}>
      <legend className="mode-picker__legend">从哪张地图开始</legend>

      <div className="mode-switch" role="radiogroup" aria-label="城市范围">
        <button
          type="button"
          role="radio"
          aria-checked={mode === 'global'}
          className={mode === 'global' ? 'mode-switch__item is-active' : 'mode-switch__item'}
          onClick={() => onModeChange('global')}
        >
          <span className="mode-switch__name">全球</span>
          <span className="mode-switch__count">{counts.global} 座城市</span>
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={mode === 'china'}
          className={mode === 'china' ? 'mode-switch__item is-active' : 'mode-switch__item'}
          onClick={() => onModeChange('china')}
        >
          <span className="mode-switch__name">中国</span>
          <span className="mode-switch__count">三种结果粒度</span>
        </button>
      </div>

      {mode === 'china' ? (
        <div className="precision-panel">
          <p className="precision-panel__title">最后想落在哪一级</p>
          <div className="precision-options" role="radiogroup" aria-label="中国结果粒度">
            {precisionOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={precision === option.value}
                className={
                  precision === option.value
                    ? 'precision-option is-active'
                    : 'precision-option'
                }
                onClick={() => onPrecisionChange(option.value)}
              >
                <span className="precision-option__label">{option.label}</span>
                <span className="precision-option__note">{option.note}</span>
                <span className="precision-option__count">
                  {counts[option.value].toLocaleString('zh-CN')}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </fieldset>
  );
}
