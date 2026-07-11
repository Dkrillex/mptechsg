import { useState } from 'react';
import {
  Paintbrush, Layers, Cpu, BookOpen, Trophy, Users,
  Download, Code2, GraduationCap, HelpCircle, ExternalLink
} from 'lucide-react';

const tools = [
  { id: 1, name: '画板 Canvas', desc: '实时 AI 绘画工具，支持画笔、图层和 AI 生成', icon: Paintbrush, color: 'from-violet-500 to-purple-500' },
  { id: 2, name: 'ComfyUI 工作流', desc: '可视化节点编辑器，构建自定义 AI 工作流', icon: Code2, color: 'from-blue-500 to-cyan-500' },
  { id: 3, name: 'LoRA 训练', desc: '训练你自己的 LoRA 模型，定制风格和角色', icon: Cpu, color: 'from-orange-500 to-red-500' },
  { id: 4, name: '模型广场', desc: '浏览超过 30 万个 AI 模型', icon: Layers, color: 'from-green-500 to-emerald-500' },
  { id: 5, name: '社区中心', desc: '发现灵感，分享创作，参与讨论', icon: Users, color: 'from-pink-500 to-rose-500' },
  { id: 6, name: '创作教程', desc: 'AI 绘画从入门到精通的完整指南', icon: GraduationCap, color: 'from-amber-500 to-yellow-500' },
  { id: 7, name: '每日挑战', desc: '参与每日主题创作挑战赢取奖励', icon: Trophy, color: 'from-teal-500 to-green-500' },
  { id: 8, name: '帮助中心', desc: '常见问题解答和使用指南', icon: HelpCircle, color: 'from-slate-400 to-slate-500' },
];

export default function MorePanel() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="flex-1 h-screen overflow-y-auto">
      <div className="border-b border-border px-6 py-4 bg-bg-primary/90 backdrop-blur-sm">
        <h1 className="text-lg font-semibold text-text-primary">更多工具</h1>
        <p className="text-sm text-text-muted mt-1">探索 MpTech AI 的所有功能和工具</p>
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
              <h3 className="text-base font-semibold text-text-primary mb-1">下载 MpTech App</h3>
              <p className="text-sm text-text-muted">在手机上随时随地进行 AI 创作</p>
            </div>
            <button className="ml-auto px-5 py-2.5 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors cursor-pointer shrink-0">
              立即下载
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
