'use client';

import { AboutSection } from '@/types/portfolio';
import { Plus, X } from 'lucide-react';

interface AboutSectionStepProps {
  data: AboutSection;
  onUpdate: (data: AboutSection) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function AboutSectionStep({ data, onUpdate, onNext, onBack }: AboutSectionStepProps) {
  const addHighlight = () => {
    onUpdate({ ...data, highlights: [...data.highlights, ''] });
  };

  const updateHighlight = (index: number, value: string) => {
    const newHighlights = [...data.highlights];
    newHighlights[index] = value;
    onUpdate({ ...data, highlights: newHighlights });
  };

  const removeHighlight = (index: number) => {
    onUpdate({ ...data, highlights: data.highlights.filter((_, i) => i !== index) });
  };

  const addInterest = () => {
    onUpdate({ ...data, interests: [...data.interests, ''] });
  };

  const updateInterest = (index: number, value: string) => {
    const newInterests = [...data.interests];
    newInterests[index] = value;
    onUpdate({ ...data, interests: newInterests });
  };

  const removeInterest = (index: number) => {
    onUpdate({ ...data, interests: data.interests.filter((_, i) => i !== index) });
  };

  const addValue = () => {
    onUpdate({ ...data, values: [...data.values, ''] });
  };

  const updateValue = (index: number, value: string) => {
    const newValues = [...data.values];
    newValues[index] = value;
    onUpdate({ ...data, values: newValues });
  };

  const removeValue = (index: number) => {
    onUpdate({ ...data, values: data.values.filter((_, i) => i !== index) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">About Section</h2>
      <p className="text-gray-600 mb-8">
        Tell your professional story and what makes you unique.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Professional Summary</label>
          <textarea
            className="form-textarea h-32"
            placeholder="Write a compelling 150-300 word summary of your professional background, expertise, and what drives you..."
            value={data.summary}
            onChange={(e) => onUpdate({ ...data, summary: e.target.value })}
            required
          />
          <p className="text-sm text-gray-500 mt-1">150-300 words recommended</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Career Highlights</label>
          {data.highlights.map((highlight, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                className="form-input flex-1"
                placeholder="e.g., Led a team of 5 developers to deliver a $2M project 3 months ahead of schedule"
                value={highlight}
                onChange={(e) => updateHighlight(index, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeHighlight(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X size={20} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addHighlight}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <Plus size={16} /> Add Highlight
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Personal Interests</label>
          {data.interests.map((interest, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                className="form-input flex-1"
                placeholder="e.g., Rock climbing, Photography, Open source contributing"
                value={interest}
                onChange={(e) => updateInterest(index, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeInterest(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X size={20} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addInterest}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <Plus size={16} /> Add Interest
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Core Values</label>
          {data.values.map((value, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <input
                type="text"
                className="form-input flex-1"
                placeholder="e.g., Innovation, Collaboration, Continuous Learning"
                value={value}
                onChange={(e) => updateValue(index, e.target.value)}
              />
              <button
                type="button"
                onClick={() => removeValue(index)}
                className="text-red-500 hover:text-red-700"
              >
                <X size={20} />
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={addValue}
            className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
          >
            <Plus size={16} /> Add Value
          </button>
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Skills
          </button>
        </div>
      </form>
    </div>
  );
}