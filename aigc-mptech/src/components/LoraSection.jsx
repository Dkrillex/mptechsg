import { useState } from 'react';
import { Plus, X, Search, Trash2 } from 'lucide-react';
import { loras, loraCategories } from '../data/models';

export default function LoraSection({ selectedLoras, onUpdate }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered = loras.filter((l) => {
    const matchSearch = l.name.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'all' || l.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const addLora = (lora) => {
    if (selectedLoras.length >= 5) return;
    if (selectedLoras.find((l) => l.id === lora.id)) return;
    onUpdate([...selectedLoras, { ...lora, weight: 0.7 }]);
    setIsOpen(false);
  };

  const removeLora = (id) => {
    onUpdate(selectedLoras.filter((l) => l.id !== id));
  };

  const updateWeight = (id, weight) => {
    onUpdate(selectedLoras.map((l) => l.id === id ? { ...l, weight } : l));
  };

  return (
    <>
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-xs text-text-secondary">LoRA</label>
          <span className="text-[10px] text-text-muted">{selectedLoras.length}/5</span>
        </div>

        {selectedLoras.map((lora) => (
          <div key={lora.id} className="flex items-center gap-2 mb-2 p-2 rounded-lg bg-bg-tertiary border border-border">
            <img src={lora.image} alt={lora.name} className="w-8 h-8 rounded object-cover" />
            <div className="flex-1 min-w-0">
              <div className="text-xs text-text-primary truncate">{lora.name}</div>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={lora.weight}
                  onChange={(e) => updateWeight(lora.id, parseFloat(e.target.value))}
                  className="flex-1 h-1"
                />
                <span className="text-[10px] text-text-muted w-7 text-right">{lora.weight.toFixed(2)}</span>
              </div>
              {lora.triggerWord && (
                <span className="inline-block mt-1 px-1.5 py-0.5 rounded text-[9px] bg-accent/10 text-accent">
                  {lora.triggerWord}
                </span>
              )}
            </div>
            <button onClick={() => removeLora(lora.id)} className="text-text-muted hover:text-danger shrink-0 cursor-pointer">
              <Trash2 size={14} />
            </button>
          </div>
        ))}

        {selectedLoras.length < 5 && (
          <button
            onClick={() => setIsOpen(true)}
            className="w-full py-2 rounded-lg border border-dashed border-border text-text-muted text-xs hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            <Plus size={14} />
            Add LoRA
          </button>
        )}
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={() => setIsOpen(false)}>
          <div
            className="bg-bg-secondary rounded-xl w-[560px] max-h-[70vh] flex flex-col border border-border shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-medium">Select LoRA</h3>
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
                  placeholder="Search LoRA..."
                  className="w-full pl-9 pr-3 py-2 bg-bg-tertiary border border-border rounded-lg text-sm text-text-primary placeholder:text-text-muted outline-none focus:border-accent"
                />
              </div>
              <div className="flex gap-2">
                {loraCategories.map((cat) => (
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
              <div className="grid grid-cols-3 gap-3">
                {filtered.map((lora) => {
                  const isSelected = selectedLoras.find((l) => l.id === lora.id);
                  return (
                    <button
                      key={lora.id}
                      onClick={() => !isSelected && addLora(lora)}
                      disabled={!!isSelected}
                      className={`rounded-lg overflow-hidden border transition-all cursor-pointer group
                        ${isSelected
                          ? 'border-accent/50 opacity-50'
                          : 'border-border hover:border-accent'}`}
                    >
                      <div className="aspect-square relative overflow-hidden">
                        <img src={lora.image} alt={lora.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <div className="p-2 bg-bg-tertiary">
                        <div className="text-xs text-text-primary truncate">{lora.name}</div>
                        {lora.triggerWord && (
                          <div className="text-[10px] text-text-muted truncate">{lora.triggerWord}</div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
