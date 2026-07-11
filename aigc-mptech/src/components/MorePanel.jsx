import { useState } from 'react';
import {
  Paintbrush, Layers, Cpu, BookOpen, Trophy, Users,
  Download, Code2, GraduationCap, HelpCircle, ExternalLink
} from 'lucide-react';

const tools = [
  { id: 1, name: 'Canvas', desc: 'Real-time AI painting with brushes, layers, and AI generation', icon: Paintbrush, color: 'from-violet-500 to-purple-500' },
  { id: 2, name: 'ComfyUI Workflow', desc: 'Visual node editor for custom AI workflows', icon: Code2, color: 'from-blue-500 to-cyan-500' },
  { id: 3, name: 'LoRA Training', desc: 'Train your own LoRA models for custom styles and characters', icon: Cpu, color: 'from-orange-500 to-red-500' },
  { id: 4, name: 'Model Hub', desc: 'Browse over 300,000 AI models', icon: Layers, color: 'from-green-500 to-emerald-500' },
  { id: 5, name: 'Community', desc: 'Discover inspiration, share creations, join discussions', icon: Users, color: 'from-pink-500 to-rose-500' },
  { id: 6, name: 'Tutorials', desc: 'Complete guide from AI art beginner to expert', icon: GraduationCap, color: 'from-amber-500 to-yellow-500' },
  { id: 7, name: 'Daily Challenge', desc: 'Join daily themed challenges and win rewards', icon: Trophy, color: 'from-teal-500 to-green-500' },
  { id: 8, name: 'Help Center', desc: 'FAQs and usage guides', icon: HelpCircle, color: 'from-slate-400 to-slate-500' },
];

export default function MorePanel() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="flex-1 h-screen overflow-y-auto">
      <div className="border-b border-border px-6 py-4 bg-bg-primary/90 backdrop-blur-sm">
        <h1 className="text-lg font-semibold text-text-primary">More Tools</h1>
        <p className="text-sm text-text-muted mt-1">Explore all features and tools in MpTech AI</p>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onMouseEnter={() => setHoveredId(tool.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="text-left p-5 rounded-xl border border-border bg-bg-secondary hover:border-border-light hover:bg-bg-hover transition-all cursor-pointer group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className="text-white" />
                </div>
                <h3 className="text-sm font-medium text-text-primary mb-1 flex items-center gap-1">
                  {tool.name}
                  <ExternalLink size={11} className="text-text-muted opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed">{tool.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-8 p-6 rounded-xl bg-gradient-to-r from-accent/10 to-cyan-500/10 border border-accent/20">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center shrink-0">
              <Download size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-text-primary mb-1">Download MpTech App</h3>
              <p className="text-sm text-text-muted">Create with AI anytime, anywhere on your phone</p>
            </div>
            <button className="ml-auto px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer shrink-0">
              Download Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
