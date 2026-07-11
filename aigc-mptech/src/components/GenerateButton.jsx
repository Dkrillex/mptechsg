import { Loader2, Zap } from 'lucide-react';

export default function GenerateButton({ isGenerating, onGenerate }) {
  return (
    <div className="mt-4 mb-2">
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className={`w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer
          ${isGenerating
            ? 'bg-bg-active text-text-muted cursor-wait'
            : 'bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to text-white hover:opacity-90 active:scale-[0.98] shadow-lg shadow-accent/20'}`}
      >
        {isGenerating ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Zap size={18} />
            Generate
          </>
        )}
      </button>
      <div className="flex items-center justify-center gap-1 mt-1.5">
        <span className="text-[10px] text-text-muted">Uses</span>
        <span className="text-[10px] text-accent font-medium">2</span>
        <span className="text-[10px] text-text-muted">credits</span>
      </div>
    </div>
  );
}
