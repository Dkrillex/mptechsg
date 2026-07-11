import { useState, useRef, useEffect } from 'react';
import { Send, Image, Film, Sparkles, RotateCcw, Bot, User, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';

const tabs = [
  { id: 'general', label: 'General', icon: Sparkles },
  { id: 'image-video', label: 'Image/Video', icon: Image },
  { id: 'effects', label: 'Effects', icon: Film },
];

const presetQuestions = [
  'Help me design a cyberpunk cityscape',
  'Recommend a model for anime characters',
  'How to control poses precisely with ControlNet?',
  'Help me optimize this prompt',
];

export default function AgentPanel() {
  const [activeTab, setActiveTab] = useState('general');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: 'Hello! I\'m the MpTech AI Assistant 🎨\n\nI can help you:\n- Generate and optimize prompts\n- Recommend models and parameters\n- Answer AI art questions\n- Create effects and creative content\n\nWhat would you like to create?',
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
        general: `Let me help you with that.\n\nRegarding "${msg}", here's what I suggest:\n\n1. **Choose the right model** - Based on your needs, I recommend Nano Banana Pro or DreamShaper XL\n2. **Optimize your prompt** - Add quality tags like "masterpiece, best quality, highly detailed"\n3. **Adjust parameters** - Set CFG Scale to 7-8, steps to 25-30 for best results\n\nWould you like me to generate a specific prompt?`,
        'image-video': `For image/video creation "${msg}":\n\n**Recommended settings:**\n- Model: Juggernaut XL v9\n- Sampler: DPM++ 2M Karras\n- Steps: 30\n- CFG Scale: 7.5\n\n**Optimized prompt:**\n\`${msg}, masterpiece, best quality, cinematic lighting, detailed background, 8k uhd\`\n\nClick copy to use in the creation panel.`,
        effects: `For effects creation "${msg}":\n\nTry these approaches:\n1. **Motion control** - Use MpTech Depth model for depth effects\n2. **Style transfer** - Combine with LoRA for unique visual styles\n3. **Transitions** - Use keyframe control for smooth scene transitions\n\nWould you like me to explain any of these in detail?`,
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
            <h1 className="text-sm font-semibold text-text-primary">MpTech Agent</h1>
            <span className="text-[10px] text-success">● Online</span>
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
              placeholder="Type a message, press Enter to send..."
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
            title="New conversation"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
