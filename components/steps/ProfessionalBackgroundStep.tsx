'use client';

import { ProfessionalBackground } from '@/types/portfolio';

interface ProfessionalBackgroundStepProps {
  data: ProfessionalBackground;
  onUpdate: (data: ProfessionalBackground) => void;
  onNext: () => void;
}

export default function ProfessionalBackgroundStep({ data, onUpdate, onNext }: ProfessionalBackgroundStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Professional Background</h2>
      <p className="text-gray-600 mb-8">
        Help us understand your professional context to customize your portfolio experience.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Current Role & Industry</label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g., Senior Software Engineer at Tech Company"
            value={data.role}
            onChange={(e) => onUpdate({ ...data, role: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Industry</label>
          <select
            className="form-input"
            value={data.industry}
            onChange={(e) => onUpdate({ ...data, industry: e.target.value })}
            required
          >
            <option value="">Select your industry</option>
            <option value="technology">Technology</option>
            <option value="finance">Finance</option>
            <option value="healthcare">Healthcare</option>
            <option value="education">Education</option>
            <option value="consulting">Consulting</option>
            <option value="design">Design</option>
            <option value="marketing">Marketing</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Experience Level</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { value: 'entry', label: 'Entry Level', desc: '0-2 years' },
              { value: 'mid', label: 'Mid Level', desc: '3-7 years' },
              { value: 'senior', label: 'Senior Level', desc: '8+ years' }
            ].map((option) => (
              <label key={option.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="experience"
                  value={option.value}
                  checked={data.experience === option.value}
                  onChange={(e) => onUpdate({ ...data, experience: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  data.experience === option.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-gray-500">{option.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Primary Target Audience</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { value: 'employers', label: 'Potential Employers', desc: 'Job applications' },
              { value: 'clients', label: 'Clients', desc: 'Freelance/consulting' },
              { value: 'collaborators', label: 'Collaborators', desc: 'Professional networking' },
              { value: 'branding', label: 'Personal Branding', desc: 'Thought leadership' }
            ].map((option) => (
              <label key={option.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="audience"
                  value={option.value}
                  checked={data.targetAudience === option.value}
                  onChange={(e) => onUpdate({ ...data, targetAudience: e.target.value as any })}
                  className="sr-only"
                />
                <div className={`p-4 border-2 rounded-lg transition-colors ${
                  data.targetAudience === option.value 
                    ? 'border-primary-500 bg-primary-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-gray-500">{option.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <button type="submit" className="btn-primary w-full">
          Continue to Hero Section
        </button>
      </form>
    </div>
  );
}