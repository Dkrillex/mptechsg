import { useState, useRef, useEffect } from 'react';
import { Send, Image, Film, Sparkles, RotateCcw, Bot, User, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';

const tabs = [
  { id: 'general', label: '通用', icon: Sparkles },
  { id: 'image-video', label: '图像/视频', icon: Image },
  { id: 'effects', label: '特效', icon: Film },
];

const presetQuestions = [
  '帮我设计一个赛博朋克风格的城市场景',
  '推荐一个适合画二次元角色的模型',
  '如何用 ControlNet 精确控制人物姿势？',
  '帮我优化这段提示词的效果',
];

export default function AgentPanel() {
  const [activeTab, setActiveTab] = useState('general');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: '你好！我是 MpTech AI 智能助手 🎨\n\n我可以帮你：\n- 生成和优化提示词\n- 推荐合适的模型和参数\n- 解答 AI 绘画相关问题\n- 制作特效和创意内容\n\n请告诉我你想要创作什么？',
    },
  ]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text) => {
    const msg = text || input.trim();
    if (!msg) return;

    setMessages((prev) => [...prev, { id: Date.now(), role: 'user', content: msg }]);
    setInput('');

    setTimeout(() => {
      const responses = {
        general: `好的，让我来帮你分析一下。\n\n关于"${msg}"，我建议你可以：\n\n1. **选择合适的模型** - 根据你的需求，推荐使用 Nano Banana Pro 或 DreamShaper XL\n2. **优化提示词** - 添加质量标签如 "masterpiece, best quality, highly detailed"\n3. **调整参数** - CFG Scale 设为 7-8，步数 25-30 步效果较佳\n\n需要我帮你生成具体的提示词吗？`,
        'image-video': `针对图像/视频创作"${msg}"：\n\n**推荐参数配置：**\n- 模型：Juggernaut XL v9\n- 采样器：DPM++ 2M Karras\n- 步数：30\n- CFG Scale：7.5\n\n**优化提示词：**\n\`${msg}, masterpiece, best quality, cinematic lighting, detailed background, 8k uhd\`\n\n点击复制即可在创作面板使用。`,
        effects: `关于特效创作"${msg}"：\n\n可以试试以下方案：\n1. **运动控制** - 使用 MpTech Depth 模型添加深度效果\n2. **风格迁移** - 结合 LoRA 实现独特的视觉风格\n3. **转场效果** - 使用关键帧控制画面过渡\n\n需要我详细介绍某个方案吗？`,
      };
      setMessages((prev) => [...prev, {
        id: Date.now(),
        role: 'assistant',
        content: responses[activeTab] || responses.general,
      }]);
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex-1 h-screen flex flex-col">
      <div className="border-b border-border px-6 py-3 flex items-center justify-between bg-bg-primary/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-cyan-500 flex items-center justify-center">
            <Bot size={16} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-text-primary">MpTech 智能体</h1>
            <span className="text-[10px] text-success">● 在线</span>
          </div>
        </div>
        <div className="flex bg-bg-tertiary rounded-lg border border-border p-0.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs transition-all cursor-pointer
                  ${activeTab === tab.id ? 'bg-accent text-white' : 'text-text-secondary hover:text-text-primary'}`}
              >
                <Icon size={13} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center
              ${msg.role === 'user'
                ? 'bg-gradient-to-br from-violet-500 to-cyan-500'
                : 'bg-gradient-to-br from-accent to-cyan-500'}`}
            >
              {msg.role === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
            </div>
            <div className={`max-w-[70%] rounded-xl px-4 py-3 text-sm leading-relaxed
              ${msg.role === 'user'
                ? 'bg-accent text-white rounded-tr-sm'
                : 'bg-bg-secondary border border-border text-text-primary rounded-tl-sm'}`}
            >
              <div className="whitespace-pre-wrap">{msg.content}</div>
              {msg.role === 'assistant' && (
                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-border/50">
                  <button className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-text-secondary cursor-pointer"><Copy size={12} /></button>
                  <button className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-success cursor-pointer"><ThumbsUp size={12} /></button>
                  <button className="p-1 rounded hover:bg-bg-hover text-text-muted hover:text-danger cursor-pointer"><ThumbsDown size={12} /></button>
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {messages.length <= 1 && (
        <div className="px-6 pb-3">
          <div className="grid grid-cols-2 gap-2">
            {presetQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q)}
                className="text-left p-2.5 rounded-lg bg-bg-secondary border border-border text-xs text-text-secondary hover:border-accent/50 hover:text-accent transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-border px-6 py-4">
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="输入消息，按 Enter 发送..."
              rows={1}
              className="w-full px-4 py-3 pr-12 rounded-xl bg-bg-tertiary border border-border text-sm text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim()}
              className={`absolute right-2 bottom-2 w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer
                ${input.trim()
                  ? 'bg-accent text-white hover:bg-accent-hover'
                  : 'bg-bg-hover text-text-muted'}`}
            >
              <Send size={15} />
            </button>
          </div>
          <button
            onClick={() => setMessages([messages[0]])}
            className="w-10 h-10 rounded-xl bg-bg-tertiary border border-border flex items-center justify-center text-text-muted hover:text-text-secondary cursor-pointer"
            title="开启新话题"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
