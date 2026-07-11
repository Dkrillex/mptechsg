import { useState } from 'react';
import { X, Settings, Bell, Shield, Palette, Globe } from 'lucide-react';

function Toggle({ enabled, onChange }) {
  return (
    <button
      onClick={() => onChange(!enabled)}
      className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer shrink-0
        ${enabled ? 'bg-accent' : 'bg-bg-active'}`}
    >
      <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all
        ${enabled ? 'left-[18px]' : 'left-0.5'}`}
      />
    </button>
  );
}

export default function SettingsModal({ onClose }) {
  const [autoSave, setAutoSave] = useState(true);
  const [nsfwFilter, setNsfwFilter] = useState(true);
  const [notifications, setNotifications] = useState(false);
  const [theme, setTheme] = useState('light');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60" onClick={onClose}>
      <div
        className="bg-bg-secondary rounded-xl w-[400px] border border-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Settings size={18} className="text-text-secondary" />
            <h2 className="text-base font-semibold text-text-primary">Settings</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-bg-hover flex items-center justify-center text-text-muted hover:text-text-primary cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Palette size={14} className="text-text-muted" />
              <span className="text-xs font-medium text-text-secondary">Appearance</span>
            </div>
            <div className="flex rounded-lg bg-bg-tertiary border border-border p-0.5">
              {['light', 'dark', 'system'].map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={`flex-1 py-1.5 text-xs rounded-md capitalize transition-all cursor-pointer
                    ${theme === t ? 'bg-accent text-white' : 'text-text-secondary hover:text-text-primary'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe size={14} className="text-text-muted" />
              <div>
                <div className="text-sm text-text-primary">Language</div>
                <div className="text-[11px] text-text-muted">English</div>
              </div>
            </div>
          </div>

          <div className="h-px bg-border" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-text-muted" />
              <div>
                <div className="text-sm text-text-primary">NSFW Filter</div>
                <div className="text-[11px] text-text-muted">Block sensitive content</div>
              </div>
            </div>
            <Toggle enabled={nsfwFilter} onChange={setNsfwFilter} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-text-primary">Auto-save Prompts</div>
              <div className="text-[11px] text-text-muted">Save prompt history locally</div>
            </div>
            <Toggle enabled={autoSave} onChange={setAutoSave} />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell size={14} className="text-text-muted" />
              <div>
                <div className="text-sm text-text-primary">Notifications</div>
                <div className="text-[11px] text-text-muted">Generation complete alerts</div>
              </div>
            </div>
            <Toggle enabled={notifications} onChange={setNotifications} />
          </div>
        </div>

        <div className="px-5 py-4 border-t border-border">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
