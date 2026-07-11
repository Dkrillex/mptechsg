import { useState, useRef } from 'react';
import { Upload, X, ImagePlus } from 'lucide-react';

export default function ReferenceImage({ image, onImageChange, strength, onStrengthChange }) {
  const fileRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = (e) => onImageChange(e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="mb-3">
      <label className="text-xs text-text-secondary mb-1.5 block">Reference Image (Img2Img)</label>

      {!image ? (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileRef.current?.click()}
          className={`w-full h-28 rounded-lg border-2 border-dashed flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors
            ${isDragging ? 'border-accent bg-accent/5' : 'border-border hover:border-border-light'}`}
        >
          <ImagePlus size={24} className="text-text-muted" />
          <span className="text-xs text-text-muted">Drag or click to upload reference image</span>
        </div>
      ) : (
        <div className="relative">
          <img src={image} alt="Reference" className="w-full h-32 object-cover rounded-lg" />
          <button
            onClick={() => onImageChange(null)}
            className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-danger transition-colors cursor-pointer"
          >
            <X size={12} />
          </button>
          <div className="mt-2">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-text-secondary">Denoise Strength</span>
              <span className="text-xs text-text-muted">{strength.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={strength}
              onChange={(e) => onStrengthChange(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      )}

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        onChange={(e) => handleFile(e.target.files[0])}
        className="hidden"
      />
    </div>
  );
}
