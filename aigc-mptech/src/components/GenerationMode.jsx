export default function GenerationMode({ mode, onModeChange }) {
  const modes = [
    { id: 'default', label: 'Default' },
    { id: 'gravitex2.0', label: 'MpTech 2.0' },
    { id: 'gravitex2.1', label: 'MpTech 2.1' },
  ];

  return (
    <div className="mb-3">
      <label className="text-xs text-text-secondary mb-1.5 block">Generation Mode</label>
      <div className="flex rounded-lg bg-bg-tertiary border border-border p-0.5">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => onModeChange(m.id)}
            className={`flex-1 py-1.5 text-xs rounded-md transition-all cursor-pointer
              ${mode === m.id
                ? 'bg-accent text-white shadow-sm'
                : 'text-text-secondary hover:text-text-primary'}`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
