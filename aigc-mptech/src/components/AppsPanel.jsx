import { useState } from 'react';
import { Search, Star, TrendingUp, Clock, Zap, Palette, Scissors, Wand2, Layers, ImagePlus, Sparkles } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All', icon: Layers },
  { id: 'hot', label: 'Trending', icon: TrendingUp },
  { id: 'generate', label: 'Image Gen', icon: ImagePlus },
  { id: 'edit', label: 'Image Edit', icon: Wand2 },
  { id: 'style', label: 'Style Transfer', icon: Palette },
  { id: 'tool', label: 'Utilities', icon: Scissors },
];

const apps = [
  { id: 1, name: 'AI Face Swap', desc: 'Swap faces in photos with one click', category: 'edit', icon: '🎭', uses: '1.2M', rating: 4.8 },
  { id: 2, name: 'AI Filters', desc: 'Multiple artistic style filters', category: 'style', icon: '🎨', uses: '890K', rating: 4.7 },
  { id: 3, name: 'Background Removal', desc: 'Smart cutout and background removal', category: 'tool', icon: '✂️', uses: '2.1M', rating: 4.9 },
  { id: 4, name: 'AI Image Enhancer', desc: 'Upscale resolution and improve quality', category: 'tool', icon: '🔍', uses: '1.5M', rating: 4.8 },
  { id: 5, name: 'Line Art Colorizer', desc: 'AI auto-coloring for line art', category: 'generate', icon: '🖌️', uses: '456K', rating: 4.6 },
  { id: 6, name: 'Image Outpainting', desc: 'Intelligently extend image boundaries', category: 'edit', icon: '🖼️', uses: '678K', rating: 4.5 },
  { id: 7, name: 'AI Makeup', desc: 'Virtual makeup and beauty effects', category: 'edit', icon: '💄', uses: '780K', rating: 4.7 },
  { id: 8, name: 'Style Transfer', desc: 'Transform photos into painting styles', category: 'style', icon: '🎪', uses: '345K', rating: 4.4 },
  { id: 9, name: 'Smart Eraser', desc: 'Remove unwanted elements from images', category: 'tool', icon: '🧹', uses: '1.1M', rating: 4.8 },
  { id: 10, name: 'Anime Converter', desc: 'Convert real photos to anime style', category: 'style', icon: '🌸', uses: '920K', rating: 4.6 },
  { id: 11, name: 'Photo Restoration', desc: 'Restore and colorize old photos', category: 'edit', icon: '📷', uses: '234K', rating: 4.5 },
  { id: 12, name: 'ComfyUI Workflow', desc: 'Custom AI workflow builder', category: 'generate', icon: '⚙️', uses: '567K', rating: 4.7 },
];

export default function AppsPanel() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);

  const filtered = apps.filter((app) => {
    const matchSearch = app.name.toLowerCase().includes(search.toLowerCase()) || app.desc.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'all' || activeCategory === 'hot' || app.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div className="flex-1 h-screen overflow-y-auto">
      <div className="sticky top-0 z-10 bg-bg-primary/90 backdrop-blur-sm border-b border-border px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-semibold text-text-primary">AI Apps</h1>
          <div className="relative w-64">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search apps..."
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
                  <span className="flex items-center gap-1"><Zap size={12} /> {selectedApp.uses} uses</span>
                  <span className="flex items-center gap-1"><Star size={12} className="text-warning" fill="currentColor" /> {selectedApp.rating}</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-bg-tertiary border border-border p-4 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <ImagePlus size={16} className="text-text-muted" />
                <span className="text-xs text-text-secondary">Upload an image to get started</span>
              </div>
              <div className="w-full h-32 rounded-lg border-2 border-dashed border-border hover:border-accent/50 flex items-center justify-center cursor-pointer transition-colors">
                <span className="text-xs text-text-muted">Click or drag to upload image</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to text-white text-sm font-medium hover:opacity-90 cursor-pointer flex items-center justify-center gap-1.5">
                <Sparkles size={16} />
                Get Started
              </button>
              <button
                onClick={() => setSelectedApp(null)}
                className="px-4 py-2.5 rounded-xl bg-bg-tertiary border border-border text-text-secondary text-sm hover:text-text-primary cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
