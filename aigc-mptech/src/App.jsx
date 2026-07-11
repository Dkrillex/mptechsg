import { useState, useCallback } from 'react';
import LeftNavbar from './components/LeftNavbar';
import ControlPanel from './components/ControlPanel';
import ResultGallery from './components/ResultGallery';
import VideoPanel from './components/VideoPanel';
import AppsPanel from './components/AppsPanel';
import AgentPanel from './components/AgentPanel';
import CharacterPanel from './components/CharacterPanel';
import AudioPanel from './components/AudioPanel';
import MorePanel from './components/MorePanel';
import UpgradeModal from './components/UpgradeModal';
import SettingsModal from './components/SettingsModal';
import { checkpoints } from './data/models';
import { aspectRatios } from './data/samplers';
import { sampleImages } from './data/models';

export default function App() {
  const [activeNav, setActiveNav] = useState('image');
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [showSettings, setShowSettings] = useState(false);

  const [selectedModel, setSelectedModel] = useState(checkpoints[0]);
  const [selectedLoras, setSelectedLoras] = useState([]);
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [referenceImage, setReferenceImage] = useState(null);
  const [strength, setStrength] = useState(0.7);
  const [generationMode, setGenerationMode] = useState('default');
  const [quantity, setQuantity] = useState(4);
  const [ratio, setRatio] = useState(aspectRatios[1]);
  const [quality, setQuality] = useState('standard');
  const [advancedConfig, setAdvancedConfig] = useState({
    sampler: 'DPM++ 2M Karras',
    steps: 25,
    cfgScale: 7,
    seed: -1,
    seedLocked: false,
    vae: 'auto',
    clipSkip: 2,
  });
  const [repair, setRepair] = useState({
    upscaleEnabled: false,
    upscaleScale: 2,
    faceRepair: false,
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImages, setGeneratedImages] = useState([]);
  const [imageCounter, setImageCounter] = useState(0);

  const handleGenerate = useCallback(() => {
    if (isGenerating) return;
    setIsGenerating(true);

    setTimeout(() => {
      const newImages = Array.from({ length: quantity }).map((_, i) => {
        const idx = (imageCounter + i) % sampleImages.length;
        return {
          id: `img-${Date.now()}-${i}`,
          src: sampleImages[idx],
          prompt: prompt || 'masterpiece, best quality, 1girl',
          model: `${selectedModel.name} ${selectedModel.version}`,
          size: `${ratio.width} × ${ratio.height}`,
          sampler: advancedConfig.sampler,
          steps: String(advancedConfig.steps),
          cfg: String(advancedConfig.cfgScale),
          seed: String(advancedConfig.seed === -1 ? Math.floor(Math.random() * 9999999) : advancedConfig.seed),
        };
      });
      setGeneratedImages((prev) => [...newImages, ...prev]);
      setImageCounter((prev) => prev + quantity);
      setIsGenerating(false);
    }, 2500);
  }, [isGenerating, quantity, prompt, selectedModel, ratio, advancedConfig, imageCounter]);

  const renderContent = () => {
    switch (activeNav) {
      case 'image':
        return (
          <>
            <ControlPanel
              selectedModel={selectedModel}
              onSelectModel={setSelectedModel}
              selectedLoras={selectedLoras}
              onUpdateLoras={setSelectedLoras}
              prompt={prompt}
              onPromptChange={setPrompt}
              negativePrompt={negativePrompt}
              onNegativePromptChange={setNegativePrompt}
              referenceImage={referenceImage}
              onReferenceImageChange={setReferenceImage}
              strength={strength}
              onStrengthChange={setStrength}
              generationMode={generationMode}
              onGenerationModeChange={setGenerationMode}
              quantity={quantity}
              onQuantityChange={setQuantity}
              ratio={ratio}
              onRatioChange={setRatio}
              quality={quality}
              onQualityChange={setQuality}
              advancedConfig={advancedConfig}
              onAdvancedConfigChange={setAdvancedConfig}
              repair={repair}
              onRepairChange={setRepair}
              isGenerating={isGenerating}
              onGenerate={handleGenerate}
            />
            <ResultGallery images={generatedImages} isGenerating={isGenerating} onInspirationClick={setPrompt} />
          </>
        );
      case 'video':
        return <VideoPanel />;
      case 'apps':
        return <AppsPanel />;
      case 'agent':
        return <AgentPanel />;
      case 'character':
        return <CharacterPanel />;
      case 'audio':
        return <AudioPanel />;
      case 'more':
        return <MorePanel />;
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg-primary">
      <LeftNavbar
        active={activeNav}
        onActiveChange={setActiveNav}
        onOpenUpgrade={() => setShowUpgrade(true)}
        onOpenSettings={() => setShowSettings(true)}
      />
      {renderContent()}
      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
      {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
    </div>
  );
}
