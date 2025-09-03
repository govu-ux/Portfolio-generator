'use client';

import { HeroSection } from '@/types/portfolio';

interface HeroSectionStepProps {
  data: HeroSection;
  onUpdate: (data: HeroSection) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function HeroSectionStep({ data, onUpdate, onNext, onBack }: HeroSectionStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Hero Section</h2>
      <p className="text-gray-600 mb-8">
        Create a compelling first impression with your hero section.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium mb-2">Full Name</label>
            <input
              type="text"
              className="form-input"
              placeholder="John Doe"
              value={data.fullName}
              onChange={(e) => onUpdate({ ...data, fullName: e.target.value })}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Professional Title</label>
            <input
              type="text"
              className="form-input"
              placeholder="Senior Software Engineer"
              value={data.title}
              onChange={(e) => onUpdate({ ...data, title: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Location</label>
          <input
            type="text"
            className="form-input"
            placeholder="San Francisco, CA"
            value={data.location}
            onChange={(e) => onUpdate({ ...data, location: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Value Proposition Tagline</label>
          <textarea
            className="form-textarea h-24"
            placeholder="I build scalable web applications that solve real-world problems and deliver exceptional user experiences."
            value={data.tagline}
            onChange={(e) => onUpdate({ ...data, tagline: e.target.value })}
            required
          />
          <p className="text-sm text-gray-500 mt-1">1-2 sentences that capture your unique value</p>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Profile Photo URL (Optional)</label>
          <input
            type="url"
            className="form-input"
            placeholder="https://example.com/photo.jpg"
            value={data.profilePhoto || ''}
            onChange={(e) => onUpdate({ ...data, profilePhoto: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Primary Call-to-Action</label>
          <select
            className="form-input"
            value={data.primaryCTA}
            onChange={(e) => onUpdate({ ...data, primaryCTA: e.target.value })}
            required
          >
            <option value="">Select primary CTA</option>
            <option value="View My Work">View My Work</option>
            <option value="Hire Me">Hire Me</option>
            <option value="Let's Connect">Let's Connect</option>
            <option value="Download Resume">Download Resume</option>
            <option value="Get In Touch">Get In Touch</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to About Section
          </button>
        </div>
      </form>
    </div>
  );
}