import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw, Shuffle, Lock } from 'lucide-react';
import { samplers, vaeOptions } from '../data/samplers';

export default function AdvancedConfig({ config, onConfigChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const update = (key, value) => {
    onConfigChange({ ...config, [key]: value });
  };

  const reset = () => {
    onConfigChange({
      sampler: 'DPM++ 2M Karras',
      steps: 25,
      cfgScale: 7,
      seed: -1,
      seedLocked: false,
      vae: 'auto',
      clipSkip: 2,
    });
  };

  return (
    <div className="mb-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-xs text-text-secondary hover:text-text-primary transition-colors mb-1.5 cursor-pointer"
      >
        <span className="font-medium">Advanced Settings</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {isExpanded && (
        <div className="space-y-3 p-3 rounded-lg bg-bg-tertiary/50 border border-border">
          <div>
            <label className="text-[11px] text-text-muted mb-1 block">Sampler</label>
            <select
              value={config.sampler}
              onChange={(e) => update('sampler', e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border text-xs text-text-primary outline-none focus:border-accent custom-select appearance-none cursor-pointer"
            >
              {samplers.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] text-text-muted">Steps</label>
              <input
                type="number"
                value={config.steps}
                onChange={(e) => update('steps', Math.min(50, Math.max(1, parseInt(e.target.value) || 1)))}
                className="w-12 px-1 py-0.5 rounded bg-bg-tertiary border border-border text-[11px] text-text-primary text-center outline-none"
              />
            </div>
            <input
              type="range"
              min="1"
              max="50"
              value={config.steps}
              onChange={(e) => update('steps', parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] text-text-muted">CFG Scale</label>
              <input
                type="number"
                value={config.cfgScale}
                onChange={(e) => update('cfgScale', Math.min(30, Math.max(1, parseFloat(e.target.value) || 1)))}
                className="w-12 px-1 py-0.5 rounded bg-bg-tertiary border border-border text-[11px] text-text-primary text-center outline-none"
              />
            </div>
            <input
              type="range"
              min="1"
              max="30"
              step="0.5"
              value={config.cfgScale}
              onChange={(e) => update('cfgScale', parseFloat(e.target.value))}
              className="w-full"
            />
          </div>

          <div>
            <label className="text-[11px] text-text-muted mb-1 block">Seed</label>
            <div className="flex gap-1.5">
              <input
                type="number"
                value={config.seed}
                onChange={(e) => update('seed', parseInt(e.target.value) || -1)}
                className="flex-1 px-2 py-1.5 rounded-lg bg-bg-tertiary border border-border text-xs text-text-primary outline-none focus:border-accent"
              />
              <button
                onClick={() => update('seed', -1)}
                className="px-2 py-1.5 rounded-lg bg-bg-tertiary border border-border text-text-muted hover:text-accent hover:border-accent transition-colors cursor-pointer"
                title="Random"
              >
                <Shuffle size={14} />
              </button>
              <button
                onClick={() => update('seedLocked', !config.seedLocked)}
                className={`px-2 py-1.5 rounded-lg border transition-colors cursor-pointer
                  ${config.seedLocked
                    ? 'bg-accent/10 border-accent text-accent'
                    : 'bg-bg-tertiary border-border text-text-muted hover:text-accent hover:border-accent'}`}
                title="Lock"
              >
                <Lock size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="text-[11px] text-text-muted mb-1 block">VAE</label>
            <select
              value={config.vae}
              onChange={(e) => update('vae', e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-bg-tertiary border border-border text-xs text-text-primary outline-none focus:border-accent custom-select appearance-none cursor-pointer"
            >
              {vaeOptions.map((v) => (
                <option key={v.id} value={v.id}>{v.label}</option>
              ))}
            </select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] text-text-muted">Clip Skip</label>
              <input
                type="number"
                value={config.clipSkip}
                onChange={(e) => update('clipSkip', Math.min(12, Math.max(1, parseInt(e.target.value) || 1)))}
                className="w-12 px-1 py-0.5 rounded bg-bg-tertiary border border-border text-[11px] text-text-primary text-center outline-none"
              />
            </div>
            <input
              type="range"
              min="1"
              max="12"
              value={config.clipSkip}
              onChange={(e) => update('clipSkip', parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            onClick={reset}
            className="flex items-center gap-1 text-[11px] text-text-muted hover:text-accent transition-colors cursor-pointer"
          >
            <RotateCcw size={12} />
            Reset Defaults
          </button>
        </div>
      )}
    </div>
  );
}
