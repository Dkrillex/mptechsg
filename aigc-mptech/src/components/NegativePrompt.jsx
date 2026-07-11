import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const DEFAULT_NEGATIVE = '(worst quality, low quality, normal quality, lowres, low details, oversaturated, undersaturated, overexposed, underexposed, grayscale, bw, bad photo, bad art:1.4), (watermark, signature, text, username, error, logo, words, letters, digits:1.2), (blur, blurry, grainy), morbid, ugly, asymmetrical, mutated malformed, mutilated, poorly lit, bad shadow, draft, cropped, out of frame, cut off, jpeg artifacts, out of focus, glitch, duplicate, (bad hands, bad anatomy, bad body, bad face, bad teeth, bad arms, bad legs, deformities:1.3)';

export default function NegativePrompt({ value, onChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mb-3">
      <button
        onClick={() => {
          setIsExpanded(!isExpanded);
          if (!isExpanded && !value) onChange(DEFAULT_NEGATIVE);
        }}
        className="flex items-center justify-between w-full text-xs text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
      >
        <span>Negative Prompt</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>
      {isExpanded && (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter elements you don't want in the image..."
          className="w-full h-20 mt-1.5 p-3 rounded-lg bg-bg-tertiary border border-border text-xs text-text-primary placeholder:text-text-muted resize-none outline-none focus:border-accent transition-colors"
        />
      )}
    </div>
  );
}
