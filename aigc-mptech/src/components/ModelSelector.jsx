import { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { checkpoints, modelCategories } from '../data/models';

export default function ModelSelector({ selectedModel, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = checkpoints.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'all' || activeCategory === 'recommend' || m.category === activeCategory;
    return matchSearch && matchCategory;
  });

  return (
    <>
      <div className="mb-3">
        <label className="text-xs text-text-secondary mb-1.5 block">Model (Checkpoint)</label>
        <button
          onClick={() => setIsOpen(true)}
          className="w-full flex items-center gap-2 p-2 rounded-lg bg-bg-tertiary hover:bg-bg-hover border border-border transition-colors cursor-pointer"
        >
          <img
            src={selectedModel.image}
            alt={selectedModel.name}
            className="w-10 h-10 rounded-md object-cover"
          />
          <div className="flex-1 text-left min-w-0">
            <div className="text-sm text-text-primary truncate">{selectedModel.name}</div>
            <div className="text-xs text-text-muted">{selectedModel.version}</div>
          </div>
          <ChevronDown size={16} className="text-text-muted shrink-0" />
        </button>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setIsOpen(false)}>
          <div
            className="bg-bg-secondary rounded-xl w-[680px] max-h-[80vh] flex flex-col border border-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-medium">Select Model</h3>
              <button onClick={() => setIsOpen(false)} className="text-text-muted hover:text-text-primary cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <div className="p-4 border-b border-border">
              <div className="relative mb-3">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search models..."
                  className="w-full pl-9 pr-3 py-2 bg-bg-tertiary border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {modelCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer
                      ${activeCategory === cat.id
                        ? 'bg-accent text-white'
                        : 'bg-bg-tertiary text-text-secondary hover:bg-bg-hover'}`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-4 gap-3">
                {filtered.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => { onSelect(model); setIsOpen(false); }}
                    className={`rounded-lg overflow-hidden border transition-all cursor-pointer group
                      ${selectedModel.id === model.id
                        ? 'border-accent ring-1 ring-accent/30'
                        : 'border-border hover:border-border-light'}`}
                  >
                    <div className="aspect-[3/4] relative overflow-hidden">
                      <img src={model.image} alt={model.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <div className="p-2 bg-bg-tertiary">
                      <div className="text-xs text-text-primary truncate">{model.name}</div>
                      <div className="text-[10px] text-text-muted flex justify-between">
                        <span>{model.version}</span>
                        <span>{model.uses}</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
