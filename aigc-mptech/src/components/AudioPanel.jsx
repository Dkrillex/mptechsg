import { useState } from 'react';
import {
  Music, Play, Pause, Download, Share2, Clock,
  Mic, Volume2, Loader2, ChevronDown, Sparkles
} from 'lucide-react';

const audioModels = [
  { id: 'music-gen', name: 'MusicGen', desc: 'General music generation' },
  { id: 'voice-clone', name: 'Voice Clone', desc: 'AI voice cloning' },
  { id: 'sound-fx', name: 'Sound FX', desc: 'Sound effect generation' },
  { id: 'tts', name: 'Text to Speech', desc: 'Text-to-speech synthesis' },
];

const genres = ['Pop', 'Classical', 'Electronic', 'Rock', 'Jazz', 'Lo-Fi', 'Ambient', 'Hip-Hop'];
const durationOptions = ['15s', '30s', '60s', '120s'];

export default function AudioPanel() {
  const [model, setModel] = useState(audioModels[0]);
  const [modelOpen, setModelOpen] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Pop');
  const [duration, setDuration] = useState('30s');
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState([]);
  const [playingId, setPlayingId] = useState(null);

  const handleGenerate = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setTimeout(() => {
      setResults((prev) => [{
        id: Date.now(),
        title: prompt || `${genre} style music`,
        genre,
        duration,
        model: model.name,
        waveform: Array.from({ length: 50 }, () => Math.random() * 0.8 + 0.2),
      }, ...prev]);
      setIsGenerating(false);
    }, 2500);
  };

  return (
    <div className="flex flex-1 h-screen overflow-hidden">
      <div className="w-[360px] h-screen bg-bg-secondary border-r border-border flex flex-col shrink-0">
        <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2 space-y-4">
          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Audio Model</label>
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
                  {audioModels.map((m) => (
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
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Description</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the audio style, mood, and rhythm you want..."
              className="w-full h-24 p-3 rounded-lg bg-bg-tertiary border border-border text-sm text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
            />
          </div>

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Music Genre</label>
            <div className="flex flex-wrap gap-1.5">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => setGenre(g)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer
                    ${genre === g ? 'bg-accent text-white' : 'bg-bg-tertiary text-text-secondary border border-border hover:border-border-light'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="h-px bg-border" />

          <div>
            <label className="text-xs text-text-secondary mb-1.5 block font-medium">Duration</label>
            <div className="flex gap-1.5">
              {durationOptions.map((d) => (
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
            {isGenerating ? <><Loader2 size={18} className="animate-spin" />Generating...</> : <><Music size={18} />Generate Audio</>}
          </button>
          <div className="flex items-center justify-center gap-1 mt-1.5">
            <span className="text-[10px] text-text-muted">Uses</span>
            <span className="text-[10px] text-accent font-medium">5</span>
            <span className="text-[10px] text-text-muted">credits</span>
          </div>
        </div>
      </div>

      <div className="flex-1 h-screen overflow-y-auto p-6">
        {results.length === 0 && !isGenerating ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-pink-500/20 flex items-center justify-center mb-6">
              <Music size={36} className="text-accent" />
            </div>
            <h2 className="text-lg font-medium text-text-primary mb-2">AI Audio Generation</h2>
            <p className="text-sm text-text-muted text-center max-w-md">Select an audio model, describe your music style, and click Generate to start creating</p>
          </div>
        ) : (
          <div className="space-y-3">
            {isGenerating && (
              <div className="rounded-xl bg-bg-secondary border border-border p-6 flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-10 h-10 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                  <span className="text-sm text-text-muted">Generating audio...</span>
                </div>
              </div>
            )}
            {results.map((r) => (
              <div key={r.id} className="rounded-xl bg-bg-secondary border border-border p-4 hover:border-border-light transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <button
                    onClick={() => setPlayingId(playingId === r.id ? null : r.id)}
                    className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center cursor-pointer hover:bg-accent/20 transition-colors"
                  >
                    {playingId === r.id ? <Pause size={18} /> : <Play size={18} fill="currentColor" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-text-primary truncate">{r.title}</h3>
                    <div className="flex items-center gap-3 text-[11px] text-text-muted">
                      <span>{r.model}</span>
                      <span className="flex items-center gap-0.5"><Clock size={10} /> {r.duration}</span>
                      <span className="px-1.5 py-0.5 rounded-full bg-accent/10 text-accent text-[9px]">{r.genre}</span>
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <button className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center text-text-muted hover:text-accent cursor-pointer">
                      <Download size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-bg-tertiary flex items-center justify-center text-text-muted hover:text-accent cursor-pointer">
                      <Share2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-1 h-10 px-2 rounded-lg bg-bg-tertiary">
                  {r.waveform.map((h, i) => (
                    <div
                      key={i}
                      className={`flex-1 rounded-full transition-colors ${playingId === r.id && i < 20 ? 'bg-accent' : 'bg-border-light'}`}
                      style={{ height: `${h * 100}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
