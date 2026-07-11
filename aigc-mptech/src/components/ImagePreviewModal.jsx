import { X, Download, Share2, Copy, Wand2, Heart, ZoomIn } from 'lucide-react';

export default function ImagePreviewModal({ image, onClose }) {
  if (!image) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80" onClick={onClose}>
      <div
        className="relative max-w-[85vw] max-h-[90vh] flex gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex-shrink-0">
          <img
            src={image.src}
            alt="Preview"
            className="max-h-[85vh] max-w-[60vw] object-contain rounded-lg"
          />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        <div className="w-[280px] bg-bg-secondary rounded-lg border border-border p-4 overflow-y-auto shrink-0">
          <h3 className="text-sm font-medium mb-4">Image Info</h3>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-text-muted block mb-0.5">Model</span>
              <span className="text-text-primary">{image.model || 'Nano Banana Pro v2.0'}</span>
            </div>
            <div>
              <span className="text-text-muted block mb-0.5">Prompt</span>
              <span className="text-text-primary">{image.prompt || 'masterpiece, best quality, 1girl'}</span>
            </div>
            <div>
              <span className="text-text-muted block mb-0.5">Size</span>
              <span className="text-text-primary">{image.size || '512 × 768'}</span>
            </div>
            <div>
              <span className="text-text-muted block mb-0.5">Sampler</span>
              <span className="text-text-primary">{image.sampler || 'DPM++ 2M Karras'}</span>
            </div>
            <div className="flex gap-4">
              <div>
                <span className="text-text-muted block mb-0.5">Steps</span>
                <span className="text-text-primary">{image.steps || '25'}</span>
              </div>
              <div>
                <span className="text-text-muted block mb-0.5">CFG</span>
                <span className="text-text-primary">{image.cfg || '7'}</span>
              </div>
              <div>
                <span className="text-text-muted block mb-0.5">Seed</span>
                <span className="text-text-primary">{image.seed || '2847291'}</span>
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-6">
            <button className="flex-1 py-2 rounded-lg bg-accent text-white text-xs flex items-center justify-center gap-1 hover:opacity-90 transition-opacity cursor-pointer">
              <Download size={14} />
              Download
            </button>
            <button className="py-2 px-3 rounded-lg bg-bg-tertiary border border-border text-text-secondary text-xs hover:text-accent hover:border-accent transition-colors cursor-pointer">
              <Heart size={14} />
            </button>
            <button className="py-2 px-3 rounded-lg bg-bg-tertiary border border-border text-text-secondary text-xs hover:text-accent hover:border-accent transition-colors cursor-pointer">
              <Share2 size={14} />
            </button>
          </div>

          <div className="flex gap-2 mt-2">
            <button className="flex-1 py-2 rounded-lg bg-bg-tertiary border border-border text-text-secondary text-xs flex items-center justify-center gap-1 hover:text-accent hover:border-accent transition-colors cursor-pointer">
              <Wand2 size={13} />
              Variate
            </button>
            <button className="flex-1 py-2 rounded-lg bg-bg-tertiary border border-border text-text-secondary text-xs flex items-center justify-center gap-1 hover:text-accent hover:border-accent transition-colors cursor-pointer">
              <ZoomIn size={13} />
              Upscale
            </button>
            <button className="flex-1 py-2 rounded-lg bg-bg-tertiary border border-border text-text-secondary text-xs flex items-center justify-center gap-1 hover:text-accent hover:border-accent transition-colors cursor-pointer">
              <Copy size={13} />
              Params
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
