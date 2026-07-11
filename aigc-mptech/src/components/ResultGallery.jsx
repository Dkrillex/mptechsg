import { useState } from 'react';
import {
  Download, Heart, Share2, Wand2, ZoomIn,
  Lightbulb, Clock, BookOpen, Sparkles
} from 'lucide-react';
import ImagePreviewModal from './ImagePreviewModal';

const inspirations = [
  { text: 'Cyberpunk cityscape at night', tag: 'Realistic' },
  { text: 'Girl in kimono under cherry blossoms', tag: 'Anime' },
  { text: 'Futuristic sci-fi spaceship interior', tag: 'Sci-Fi' },
  { text: 'Watercolor portrait of a cat', tag: 'Art' },
  { text: 'Chinese ink wash landscape painting', tag: 'Traditional' },
  { text: 'Retro pixel art game scene', tag: 'Pixel' },
];

export default function ResultGallery({ images, isGenerating, onInspirationClick }) {
  const [previewImage, setPreviewImage] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [likedImages, setLikedImages] = useState(new Set());

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedImages((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="flex-1 h-screen overflow-y-auto bg-bg-primary">
      <div className="sticky top-0 z-10 bg-bg-primary/90 backdrop-blur-sm border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-sm text-text-primary hover:text-accent transition-colors cursor-pointer">
            <BookOpen size={16} />
            Tutorials
          </button>
          <button className="flex items-center gap-1.5 text-sm text-accent cursor-pointer">
            <Lightbulb size={16} />
            Get Inspired
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
            <Clock size={16} />
            History
          </button>
        </div>
      </div>

      <div className="p-6">
        {images.length === 0 && !isGenerating ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-accent-gradient-to/20 flex items-center justify-center mb-6">
              <Sparkles size={36} className="text-accent" />
            </div>
            <h2 className="text-lg font-medium text-text-primary mb-2">Start Your Creative Journey</h2>
            <p className="text-sm text-text-muted mb-8 text-center max-w-md">
              Select a model, enter a prompt, adjust settings in the left panel, then click Generate to create your first AI image
            </p>

            <div className="w-full max-w-2xl">
              <h3 className="text-sm text-text-secondary mb-3 flex items-center gap-1.5">
                <Lightbulb size={14} />
                Inspiration — click to use
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {inspirations.map((ins, i) => (
                  <button
                    key={i}
                    onClick={() => onInspirationClick?.(ins.text)}
                    className="text-left p-3 rounded-lg bg-bg-secondary border border-border hover:border-accent/50 transition-colors cursor-pointer group"
                  >
                    <div className="text-sm text-text-primary group-hover:text-accent transition-colors">{ins.text}</div>
                    <span className="inline-block mt-1.5 px-2 py-0.5 rounded-full text-[10px] bg-accent/10 text-accent">
                      {ins.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <>
            {isGenerating && (
              <div className="mb-6">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={`loading-${i}`} className="aspect-[3/4] rounded-lg bg-bg-secondary border border-border overflow-hidden relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex flex-col items-center gap-2">
                          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                          <span className="text-xs text-text-muted">Generating...</span>
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-accent/5 to-transparent animate-pulse" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {images.map((img) => (
                <div
                  key={img.id}
                  className="group relative rounded-lg overflow-hidden border border-border hover:border-border-light transition-all cursor-pointer"
                  onMouseEnter={() => setHoveredId(img.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => setPreviewImage(img)}
                >
                  <div className="aspect-[3/4]">
                    <img src={img.src} alt="" className="w-full h-full object-cover" />
                  </div>

                  {hoveredId === img.id && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 flex flex-col justify-between p-2">
                      <div className="flex justify-end">
                        <button
                          onClick={(e) => toggleLike(e, img.id)}
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer
                            ${likedImages.has(img.id)
                              ? 'bg-danger/80 text-white'
                              : 'bg-black/40 text-white/80 hover:text-white'}`}
                        >
                          <Heart size={14} fill={likedImages.has(img.id) ? 'currentColor' : 'none'} />
                        </button>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 rounded bg-white/10 backdrop-blur-sm text-white/90 text-[10px] flex items-center justify-center gap-1 hover:bg-white/20 cursor-pointer"
                        >
                          <Download size={11} />
                          Download
                        </button>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 rounded bg-white/10 backdrop-blur-sm text-white/90 text-[10px] flex items-center justify-center gap-1 hover:bg-white/20 cursor-pointer"
                        >
                          <Wand2 size={11} />
                          Variate
                        </button>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 rounded bg-white/10 backdrop-blur-sm text-white/90 text-[10px] flex items-center justify-center gap-1 hover:bg-white/20 cursor-pointer"
                        >
                          <ZoomIn size={11} />
                          Upscale
                        </button>
                        <button
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 py-1.5 rounded bg-white/10 backdrop-blur-sm text-white/90 text-[10px] flex items-center justify-center gap-1 hover:bg-white/20 cursor-pointer"
                        >
                          <Share2 size={11} />
                          Share
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <ImagePreviewModal image={previewImage} onClose={() => setPreviewImage(null)} />
    </div>
  );
}
