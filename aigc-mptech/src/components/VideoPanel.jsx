import { useState } from 'react';
import {
  ChevronDown, Upload, Play, Pause, Clock, Sparkles,
  Film, ImagePlus, X, Wand2, Download, Share2,
  Lightbulb, RotateCcw, Loader2
} from 'lucide-react';

const videoModels = [
  { id: 'gravitex-ultra', name: 'MpTech Ultra', desc: 'Highest quality, cinematic results' },
  { id: 'gravitex-depth', name: 'MpTech Depth', desc: 'Depth-aware, 3D effects' },
  { id: 'gravitex-lite', name: 'MpTech Lite', desc: 'Fast generation, lightweight' },
  { id: 'wan-ai', name: 'Wan AI', desc: 'Open-source video model' },
  { id: 'kling', name: 'Kling AI', desc: 'High-quality video' },
  { id: 'vidu', name: 'Vidu', desc: 'Creative video generation' },
];

const sampleVideos = [
  'https://picsum.photos/seed/v1/640/360',
  'https://picsum.photos/seed/v2/640/360',
  'https://picsum.photos/seed/v3/640/360',
  'https://picsum.photos/seed/v4/640/360',
];

const durations = ['3s', '5s', '10s'];
const resolutions = ['720p', '1080p', '4K'];

export default function VideoPanel() {
  const [model, setModel] = useState(videoModels[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [duration, setDuration] = useState('5s');
  const [resolution, setResolution] = useState('1080p');
  const [mode, setMode] = useState('standard');
  const [startFrame, setStartFrame] = useState(null);
  const [endFrame, setEndFrame] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState([]);

  const handleUpload = (setter) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => setter(ev.target.result);
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const handleGenerate = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setTimeout(() => {
      const idx = results.length % sampleVideos.length;
      setResults((prev) => [{ id: Date.now(), thumb: sampleVideos[idx], prompt }, ...prev]);
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="w-[360px] h-screen bg-bg-secondary border-r border-border flex flex-col shrink-0">
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2 space-y-4">
          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Video Model</label>
            <div className="relative">
              <button
                onClick={() => setModelOpen(!modelOpen)}
                className="w-full flex items-center justify-between p-2.5 rounded-lg bg-bg-tertiary border border-border hover:border-border-light transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-sm text-text-primary">{model.name}</div>
                  <div className="text-[11px] text-text-muted">{model.desc}</div>
                </div>
                <ChevronDown size={16} className={`text-text-muted transition-transform ${modelOpen ? 'rotate-180' : ''}`} />
              </button>
              {modelOpen && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-bg-tertiary border border-border rounded-lg shadow-xl z-20 overflow-hidden">
                  {videoModels.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => { setModel(m); setModelOpen(false); }}
                      className={`w-full text-left px-3 py-2.5 text-sm hover:bg-bg-hover transition-colors cursor-pointer
                        ${model.id === m.id ? 'bg-accent/10 text-accent' : 'text-text-primary'}`}
                    >
                      <div className="font-medium">{m.name}</div>
                      <div className="text-[11px] text-text-muted">{m.desc}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Prompt</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the video you want to generate..."
              className="w-full h-24 p-3 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Start / End Frame</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Start', value: startFrame, setter: setStartFrame },
                { label: 'End', value: endFrame, setter: setEndFrame },
              ].map((frame) => (
                <div key={frame.label}>
                  {frame.value ? (
                    <div className="relative aspect-video rounded-lg overflow-hidden border border-border">
                      <img src={frame.value} alt={frame.label} className="w-full h-full object-cover" />
                      <button
                        onClick={() => frame.setter(null)}
                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/60 flex items-center justify-center text-white cursor-pointer"
                      >
                        <X size={10} />
                      </button>
                      <span className="absolute bottom-1 left-1 text-[9px] px-1.5 py-0.5 rounded bg-black/50 text-white">{frame.label}</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleUpload(frame.setter)}
                      className="w-full aspect-video rounded-lg border-2 border-dashed border-border hover:border-accent/50 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
                    >
                      <ImagePlus size={18} className="text-text-muted" />
                      <span className="text-[10px] text-text-muted">{frame.label}</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="h-px bg-border" />

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Duration</label>
            <div className="flex gap-1.5">
              {durations.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer
                    ${duration === d ? 'bg-accent text-white' : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Resolution</label>
            <div className="flex gap-1.5">
              {resolutions.map((r) => (
                <button
                  key={r}
                  onClick={() => setResolution(r)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer
                    ${resolution === r ? 'bg-accent text-white' : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Generation Mode</label>
            <div className="flex rounded-lg bg-bg-tertiary border border-border p-0.5">
              {['standard', 'quality'].map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 py-1.5 text-xs rounded-md transition-all cursor-pointer
                    ${mode === m ? 'bg-accent text-white shadow-sm' : 'text-text-secondary hover:text-text-primary'}`}
                >
                  {m === 'standard' ? 'Standard' : 'Quality'}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="px-4 pb-4 border-t border-border pt-3">
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className={`w-full py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all cursor-pointer
              ${isGenerating
                ? 'bg-bg-active text-text-muted cursor-wait'
                : 'bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to text-white hover:opacity-90 active:scale-[0.98] shadow-lg shadow-accent/20'}`}
          >
            {isGenerating ? <><Loader2 size={18} className="animate-spin" />Generating...</> : <><Film size={18} />Generate Video</>}
          </button>
          <div className="flex items-center justify-center gap-1 mt-1.5">
            <span className="text-[10px] text-text-muted">Uses</span>
            <span className="text-[10px] text-accent font-medium">10</span>
            <span className="text-[10px] text-text-muted">credits</span>
          </div>
        </div>
      </div>

      <div className="flex-1 h-screen overflow-y-auto p-6">
        {results.length === 0 && !isGenerating ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-cyan-500/20 flex items-center justify-center mb-6">
              <Film size={36} className="text-accent" />
            </div>
            <h2 className="text-lg font-medium text-text-primary mb-2">AI Video Generation</h2>
            <p className="text-sm text-text-muted text-center max-w-md">Enter a prompt, optionally upload start/end frames, select a video model, then click Generate</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {isGenerating && (
              <div className="aspect-video rounded-xl bg-bg-secondary border border-border flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm text-text-muted">Generating video, please wait...</span>
                </div>
              </div>
            )}
            {results.map((r) => (
              <div key={r.id} className="group rounded-xl overflow-hidden border border-border hover:border-border-light transition-all">
                <div className="aspect-video relative">
                  <img src={r.thumb} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <button className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center text-white cursor-pointer hover:bg-white/30">
                      <Play size={24} fill="white" />
                    </button>
                  </div>
                  <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] bg-black/60 text-white">00:05</span>
                </div>
                <div className="p-3 bg-bg-secondary">
                  <p className="text-xs text-text-secondary truncate mb-2">{r.prompt || 'No prompt entered'}</p>
                  <div className="flex gap-1.5">
                    <button className="flex-1 py-1.5 rounded-lg bg-bg-tertiary text-text-secondary text-[10px] flex items-center justify-center gap-1 hover:text-accent transition-colors cursor-pointer">
                      <Download size={11} /> Download
                    </button>
                    <button className="flex-1 py-1.5 rounded-lg bg-bg-tertiary text-text-secondary text-[10px] flex items-center justify-center gap-1 hover:text-accent transition-colors cursor-pointer">
                      <Share2 size={11} /> Share
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
