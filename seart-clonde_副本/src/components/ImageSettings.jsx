import { aspectRatios } from '../data/samplers';

export default function ImageSettings({
  quantity, onQuantityChange,
  ratio, onRatioChange,
  quality, onQualityChange,
}) {
  return (
    <div className="mb-3 space-y-3">
      <div>
        <label className="text-xs text-text-secondary mb-1.5 block">图像数量</label>
        <div className="flex gap-1.5">
          {[1, 2, 3, 4].map((n) => (
            <button
              key={n}
              onClick={() => onQuantityChange(n)}
              className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer
                ${quantity === n
                  ? 'bg-accent text-white'
                  : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs text-text-secondary mb-1.5 block">图像尺寸</label>
        <div className="grid grid-cols-4 gap-1.5">
          {aspectRatios.map((ar) => (
            <button
              key={ar.id}
              onClick={() => onRatioChange(ar)}
              className={`py-2 rounded-lg text-xs transition-all cursor-pointer flex flex-col items-center gap-0.5
                ${ratio.id === ar.id
                  ? 'bg-accent text-white'
                  : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
            >
              <span className="text-base leading-none">{ar.icon}</span>
              <span>{ar.label}</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 mt-2">
          <div className="flex-1">
            <span className="text-[10px] text-text-muted">宽</span>
            <input
              type="number"
              value={ratio.width}
              readOnly
              className="w-full mt-0.5 px-2 py-1 rounded bg-bg-tertiary border border-border text-xs text-text-primary text-center outline-none"
            />
          </div>
          <div className="flex items-end pb-1 text-text-muted text-xs">×</div>
          <div className="flex-1">
            <span className="text-[10px] text-text-muted">高</span>
            <input
              type="number"
              value={ratio.height}
              readOnly
              className="w-full mt-0.5 px-2 py-1 rounded bg-bg-tertiary border border-border text-xs text-text-primary text-center outline-none"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="text-xs text-text-secondary mb-1.5 block">生成质量</label>
        <div className="flex rounded-lg bg-bg-tertiary border border-border p-0.5">
          {['standard', 'hd'].map((q) => (
            <button
              key={q}
              onClick={() => onQualityChange(q)}
              className={`flex-1 py-1.5 text-xs rounded-md transition-all cursor-pointer
                ${quality === q
                  ? 'bg-accent text-white shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'}`}
            >
              {q === 'standard' ? '标准' : '高品质'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
