import { useState } from 'react';
import {
  Image, Video, Sparkles, Bot, UserCircle, Music,
  MoreHorizontal, Settings, Crown
} from 'lucide-react';

const navItems = [
  { id: 'image', icon: Image, label: 'Image' },
  { id: 'video', icon: Video, label: 'Video' },
  { id: 'apps', icon: Sparkles, label: 'AI Apps' },
  { id: 'agent', icon: Bot, label: 'Agent' },
  { id: 'character', icon: UserCircle, label: 'Characters' },
  { id: 'audio', icon: Music, label: 'Audio' },
  { id: 'more', icon: MoreHorizontal, label: 'More' },
];

export default function LeftNavbar({ active, onActiveChange, onOpenUpgrade, onOpenSettings }) {
  return (
    <div className="w-[60px] h-screen bg-bg-primary flex flex-col items-center pt-3 pb-3 border-r border-border shrink-0">
      <div className="flex-1 flex flex-col items-center gap-0.5 mt-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onActiveChange(item.id)}
              className={`w-[50px] h-[46px] rounded-lg flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer relative
                ${isActive
                  ? 'bg-accent/15 text-accent'
                  : 'text-text-muted hover:text-text-secondary hover:bg-bg-hover'}`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-accent" />
              )}
              <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
              <span className="text-[9px] leading-none font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-2 mb-1">
        <button
          type="button"
          onClick={onOpenUpgrade}
          title="Upgrade to Pro"
          className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center text-warning hover:from-amber-500/30 hover:to-orange-500/30 transition-all cursor-pointer"
        >
          <Crown size={16} />
        </button>
        <button
          type="button"
          onClick={onOpenSettings}
          title="Settings"
          className="w-9 h-9 rounded-lg hover:bg-bg-hover flex items-center justify-center text-text-muted hover:text-text-secondary transition-colors cursor-pointer"
        >
          <Settings size={16} />
        </button>
      </div>
    </div>
  );
}
