import { X, Crown, Zap, Sparkles, Check } from 'lucide-react';

const features = [
  'Unlimited image generation',
  '4K video export',
  'Priority queue speed',
  '300K+ premium models',
  'Commercial license',
];

export default function UpgradeModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={onClose}>
      <div
        className="bg-bg-secondary rounded-xl w-[420px] border border-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative px-6 pt-6 pb-4 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-bg-hover flex items-center justify-center text-text-muted hover:text-text-primary cursor-pointer"
          >
            <X size={18} />
          </button>
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-3">
            <Crown size={24} className="text-white" />
          </div>
          <h2 className="text-lg font-semibold text-text-primary">Upgrade to Pro</h2>
          <p className="text-sm text-text-muted mt-1">Unlock the full power of MPTECH AI</p>
        </div>

        <div className="px-6 py-4">
          <ul className="space-y-2.5 mb-5">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                <Check size={14} className="text-success shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-baseline gap-1 mb-4">
            <span className="text-3xl font-bold text-text-primary">$9.99</span>
            <span className="text-sm text-text-muted">/ month</span>
          </div>

          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-medium hover:opacity-90 cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles size={16} />
            Upgrade Now
          </button>
          <p className="text-center text-[11px] text-text-muted mt-3">7-day free trial · Cancel anytime</p>
        </div>
      </div>
    </div>
  );
}
