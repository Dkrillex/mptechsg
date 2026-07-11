import { Wand2, Languages, Eraser, BookOpen } from 'lucide-react';

export default function PromptInput({ value, onChange }) {
  const handleOptimize = () => {
    onChange(value + ', masterpiece, best quality, highly detailed, 8k');
  };

  return (
    <div className="mb-3">
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs text-text-secondary">提示词</label>
        <div className="flex items-center gap-1">
          <button
            onClick={handleOptimize}
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="AI优化"
          >
            <Wand2 size={13} />
          </button>
          <button
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="翻译"
          >
            <Languages size={13} />
          </button>
          <button
            onClick={() => onChange('')}
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-danger transition-colors cursor-pointer"
            title="清空"
          >
            <Eraser size={13} />
          </button>
          <button
            className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-accent transition-colors cursor-pointer"
            title="组合库"
          >
            <BookOpen size={13} />
          </button>
        </div>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请输入对图像的描述，例如：一个穿着红色裙子的女孩站在花海中..."
        className="w-full h-24 p-3 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}
