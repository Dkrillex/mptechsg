import ModelSelector from './ModelSelector';
import LoraSection from './LoraSection';
import PromptInput from './PromptInput';
import NegativePrompt from './NegativePrompt';
import ReferenceImage from './ReferenceImage';
import GenerationMode from './GenerationMode';
import ImageSettings from './ImageSettings';
import AdvancedConfig from './AdvancedConfig';
import AdvancedRepair from './AdvancedRepair';
import GenerateButton from './GenerateButton';

export default function ControlPanel({
  selectedModel, onSelectModel,
  selectedLoras, onUpdateLoras,
  prompt, onPromptChange,
  negativePrompt, onNegativePromptChange,
  referenceImage, onReferenceImageChange,
  strength, onStrengthChange,
  generationMode, onGenerationModeChange,
  quantity, onQuantityChange,
  ratio, onRatioChange,
  quality, onQualityChange,
  advancedConfig, onAdvancedConfigChange,
  repair, onRepairChange,
  isGenerating, onGenerate,
}) {
  return (
    <div className="w-[360px] h-screen bg-bg-secondary border-r border-border flex flex-col shrink-0">
      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-2">
        <ModelSelector selectedModel={selectedModel} onSelect={onSelectModel} />

        <LoraSection selectedLoras={selectedLoras} onUpdate={onUpdateLoras} />

        <div className="h-px bg-border my-3" />

        <PromptInput value={prompt} onChange={onPromptChange} />

        <NegativePrompt value={negativePrompt} onChange={onNegativePromptChange} />

        <div className="h-px bg-border my-3" />

        <ReferenceImage
          image={referenceImage}
          onImageChange={onReferenceImageChange}
          strength={strength}
          onStrengthChange={onStrengthChange}
        />

        <div className="h-px bg-border my-3" />

        <GenerationMode mode={generationMode} onModeChange={onGenerationModeChange} />

        <ImageSettings
          quantity={quantity} onQuantityChange={onQuantityChange}
          ratio={ratio} onRatioChange={onRatioChange}
          quality={quality} onQualityChange={onQualityChange}
        />

        <div className="h-px bg-border my-3" />

        <AdvancedConfig config={advancedConfig} onConfigChange={onAdvancedConfigChange} />

        <AdvancedRepair repair={repair} onRepairChange={onRepairChange} />
      </div>

      <div className="px-4 pb-3 border-t border-border">
        <GenerateButton isGenerating={isGenerating} onGenerate={onGenerate} />
      </div>
    </div>
  );
}
