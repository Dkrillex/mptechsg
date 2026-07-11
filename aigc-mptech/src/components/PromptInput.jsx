import { Wand2, Languages, Eraser, BookOpen } from 'lucide-react';

export default function PromptInput({ value, onChange }) {
  const handleOptimize = () => {
    onChange(value + ', masterpiece, best quality, highly detailed, 8k');
  };

  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs text-text-secondary">Prompt</label>
        <div className="flex items-center gap-1">
          <button
            onClick={handleOptimize}
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="AI Optimize"
          >
            <Wand2 size={13} />
          </button>
          <button
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="Translate"
          >
            <Languages size={13} />
          </button>
          <button
            onClick={() => onChange('')}
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-danger transition-colors cursor-pointer"
            title="Clear"
          >
            <Eraser size={13} />
          </button>
          <button
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="Prompt Library"
          >
            <BookOpen size={13} />
          </button>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe your image, e.g. a girl in a red dress standing in a flower field..."
        className="w-full h-24 p-3 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
