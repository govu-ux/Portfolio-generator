'use client';

import { DesignPreferences } from '@/types/portfolio';

interface DesignStepProps {
  data: DesignPreferences;
  onUpdate: (data: DesignPreferences) => void;
  onComplete: () => void;
  onBack: () => void;
}

export default function DesignStep({ data, onUpdate, onComplete, onBack }: DesignStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete();
  };

  const colorSchemes = [
    { value: 'blue', label: 'Professional Blue', preview: 'bg-blue-500' },
    { value: 'purple', label: 'Creative Purple', preview: 'bg-purple-500' },
    { value: 'grayscale', label: 'Minimal Grayscale', preview: 'bg-gray-500' },
    { value: 'orange', label: 'Warm Orange', preview: 'bg-orange-500' },
  ];

  const typographies = [
    { value: 'sans', label: 'Modern Sans-serif', example: 'font-sans' },
    { value: 'serif', label: 'Classic Serif', example: 'font-serif' },
    { value: 'mono', label: 'Tech Monospace', example: 'font-mono' },
  ];

  const layouts = [
    { value: 'grid', label: 'Grid-based', desc: 'Modern card-based layout' },
    { value: 'single', label: 'Single-column', desc: 'Clean vertical flow' },
    { value: 'sidebar', label: 'Sidebar navigation', desc: 'Fixed navigation panel' },
  ];

  const animations = [
    { value: 'minimal', label: 'Minimal', desc: 'Subtle hover effects only' },
    { value: 'subtle', label: 'Subtle', desc: 'Smooth transitions' },
    { value: 'dynamic', label: 'Dynamic', desc: 'Engaging animations' },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Design Customization</h2>
      <p className="text-gray-600 mb-8">
        Choose your portfolio's visual style and layout preferences.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div>
          <label className="block text-lg font-medium mb-4">Color Scheme</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {colorSchemes.map((scheme) => (
              <label key={scheme.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="colorScheme"
                  value={scheme.value}
                  checked={data.colorScheme === scheme.value}
                  onChange={(e) => onUpdate({ ...data, colorScheme: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg flex items-center gap-3 transition-colors ${
                  data.colorScheme === scheme.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className={`w-6 h-6 rounded-full ${scheme.preview}`}></div>
                  <span className="font-medium">{scheme.label}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-medium mb-4">Typography</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {typographies.map((typo) => (
              <label key={typo.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="typography"
                  value={typo.value}
                  checked={data.typography === typo.value}
                  onChange={(e) => onUpdate({ ...data, typography: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  data.typography === typo.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className={`text-lg mb-2 ${typo.example}`}>Aa</div>
                  <div className="font-medium">{typo.label}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-medium mb-4">Layout Style</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {layouts.map((layout) => (
              <label key={layout.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="layout"
                  value={layout.value}
                  checked={data.layout === layout.value}
                  onChange={(e) => onUpdate({ ...data, layout: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg transition-colors ${
                  data.layout === layout.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium mb-1">{layout.label}</div>
                  <div className="text-sm text-gray-500">{layout.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-medium mb-4">Animation Level</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {animations.map((animation) => (
              <label key={animation.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="animations"
                  value={animation.value}
                  checked={data.animations === animation.value}
                  onChange={(e) => onUpdate({ ...data, animations: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg transition-colors ${
                  data.animations === animation.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium mb-1">{animation.label}</div>
                  <div className="text-sm text-gray-500">{animation.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-lg font-medium mb-4">Theme</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { value: 'light', label: 'Light Theme', desc: 'Clean and bright' },
              { value: 'dark', label: 'Dark Theme', desc: 'Modern and sleek' },
              { value: 'auto', label: 'Auto-switching', desc: 'Follows system preference' },
            ].map((theme) => (
              <label key={theme.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="theme"
                  value={theme.value}
                  checked={data.theme === theme.value}
                  onChange={(e) => onUpdate({ ...data, theme: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg transition-colors ${
                  data.theme === theme.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium mb-1">{theme.label}</div>
                  <div className="text-sm text-gray-500">{theme.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Generate Portfolio
          </button>
        </div>
      </form>
    </div>
  );
}