import { useState } from 'react';
import { Search, Star, TrendingUp, Clock, Zap, Palette, Scissors, Wand2, Layers, ImagePlus, Sparkles } from 'lucide-react';

const categories = [
  { id: 'all', label: '全部', icon: Layers },
  { id: 'hot', label: '热门', icon: TrendingUp },
  { id: 'generate', label: '图像生成', icon: ImagePlus },
  { id: 'edit', label: '图像编辑', icon: Wand2 },
  { id: 'style', label: '风格转换', icon: Palette },
  { id: 'tool', label: '实用工具', icon: Scissors },
];

const apps = [
  { id: 1, name: 'AI 换脸', desc: '一键替换照片中的面部', category: 'edit', icon: '🎭', uses: '1.2M', rating: 4.8 },
  { id: 2, name: 'AI 滤镜', desc: '多种艺术风格滤镜', category: 'style', icon: '🎨', uses: '890K', rating: 4.7 },
  { id: 3, name: '背景移除', desc: '智能抠图去除背景', category: 'tool', icon: '✂️', uses: '2.1M', rating: 4.9 },
  { id: 4, name: 'AI 图像增强', desc: '提升图片分辨率和质量', category: 'tool', icon: '🔍', uses: '1.5M', rating: 4.8 },
  { id: 5, name: '线稿上色', desc: 'AI 自动为线稿上色', category: 'generate', icon: '🖌️', uses: '456K', rating: 4.6 },
  { id: 6, name: '图片扩展', desc: '智能扩展图片边界', category: 'edit', icon: '🖼️', uses: '678K', rating: 4.5 },
  { id: 7, name: 'AI 美妆', desc: '虚拟化妆和美颜效果', category: 'edit', icon: '💄', uses: '780K', rating: 4.7 },
  { id: 8, name: '风格迁移', desc: '将照片转换为名画风格', category: 'style', icon: '🎪', uses: '345K', rating: 4.4 },
  { id: 9, name: '智能擦除', desc: '移除图片中不需要的元素', category: 'tool', icon: '🧹', uses: '1.1M', rating: 4.8 },
  { id: 10, name: '动漫化', desc: '真人照片转动漫风格', category: 'style', icon: '🌸', uses: '920K', rating: 4.6 },
  { id: 11, name: '老照片修复', desc: '修复和上色老旧照片', category: 'edit', icon: '📷', uses: '234K', rating: 4.5 },
  { id: 12, name: 'ComfyUI 工作流', desc: '自定义 AI 工作流', category: 'generate', icon: '⚙️', uses: '567K', rating: 4.7 },
];

export default function AppsPanel() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  const filtered = apps.filter((app) => {
    const matchSearch = app.name.includes(search) || app.desc.includes(search);
    const matchCategory = activeCategory === 'all' || activeCategory === 'hot' || app.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex-1 h-screen overflow-y-auto">
      <div className="sticky top-0 z-10 bg-bg-primary/90 backdrop-blur-sm border-b border-border px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-text-primary">AI 应用</h1>
          <div className="relative w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="搜索应用..."
              className="w-full pl-9 pr-3 py-2 bg-bg-tertiary border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent"
            />
          </div>
        </div>
        <div className="flex gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer
                  ${activeCategory === cat.id
                    ? 'bg-accent text-white'
                    : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover'}`}
              >
                <Icon size={13} />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((app) => (
            <button
              key={app.id}
              onClick={() => setSelectedApp(selectedApp?.id === app.id ? null : app)}
              className={`text-left p-4 rounded-xl border transition-all cursor-pointer group
                ${selectedApp?.id === app.id
                  ? 'border-accent bg-accent/5 ring-1 ring-accent/20'
                  : 'border-border bg-bg-secondary hover:border-border-light hover:bg-bg-hover'}`}
            >
              <div className="text-3xl mb-3">{app.icon}</div>
              <h3 className="text-sm font-medium text-text-primary mb-1">{app.name}</h3>
              <p className="text-[11px] text-text-muted mb-3 line-clamp-2">{app.desc}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[10px] text-text-muted">
                  <Zap size={10} />
                  <span>{app.uses}</span>
                </div>
                <div className="flex items-center gap-0.5 text-[10px] text-warning">
                  <Star size={10} fill="currentColor" />
                  <span>{app.rating}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setSelectedApp(null)}>
          <div className="bg-bg-secondary rounded-xl w-[480px] border border-border shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl">{selectedApp.icon}</div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-text-primary">{selectedApp.name}</h2>
                <p className="text-sm text-text-muted mt-1">{selectedApp.desc}</p>
                <div className="flex items-center gap-4 mt-2 text-xs text-text-muted">
                  <span className="flex items-center gap-1"><Zap size={12} /> {selectedApp.uses} 次使用</span>
                  <span className="flex items-center gap-1"><Star size={12} className="text-warning" fill="currentColor" /> {selectedApp.rating}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-bg-tertiary border border-border p-4 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <ImagePlus size={16} className="text-text-muted" />
                <span className="text-xs text-text-secondary">上传图片开始使用</span>
              </div>
              <div className="w-full h-32 rounded-lg border-2 border-dashed border-border hover:border-accent/50 flex items-center justify-center cursor-pointer transition-colors">
                <span className="text-xs text-text-muted">点击或拖拽上传图片</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to text-white text-sm font-medium hover:opacity-90 cursor-pointer flex items-center justify-center gap-1.5">
                <Sparkles size={16} />
                开始使用
              </button>
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-secondary text-sm hover:text-text-primary cursor-pointer"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
