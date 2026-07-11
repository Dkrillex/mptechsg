import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function AdvancedRepair({ repair, onRepairChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const update = (key, value) => {
    onRepairChange({ ...repair, [key]: value });
  };

  return (
    <div className="mb-3">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center justify-between w-full text-xs text-text-secondary hover:text-text-primary transition-colors mb-1.5 cursor-pointer"
      >
        <span className="font-medium">Advanced Repair</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {isExpanded && (
        <div className="space-y-3 p-3 rounded-lg bg-bg-tertiary/50 border border-border">
          <div className="flex items-center justify-between">
            <label className="text-[11px] text-text-muted">Upscale</label>
            <button
              onClick={() => update('upscaleEnabled', !repair.upscaleEnabled)}
              className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer
                ${repair.upscaleEnabled ? 'bg-accent' : 'bg-bg-active'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all
                ${repair.upscaleEnabled ? 'left-[18px]' : 'left-0.5'}`}
              />
            </button>
          </div>

          {repair.upscaleEnabled && (
            <div>
              <label className="text-[11px] text-text-muted mb-1 block">Scale Factor</label>
              <div className="flex gap-1.5">
                {[1.5, 2, 4].map((scale) => (
                  <button
                    key={scale}
                    onClick={() => update('upscaleScale', scale)}
                    className={`flex-1 py-1.5 rounded-lg text-xs transition-all cursor-pointer
                      ${repair.upscaleScale === scale
                        ? 'bg-accent text-white'
                        : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
                  >
                    {scale}x
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <label className="text-[11px] text-text-muted">Face Restore</label>
            <button
              onClick={() => update('faceRepair', !repair.faceRepair)}
              className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer
                ${repair.faceRepair ? 'bg-accent' : 'bg-bg-active'}`}
            >
              <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all
                ${repair.faceRepair ? 'left-[18px]' : 'left-0.5'}`}
              />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
