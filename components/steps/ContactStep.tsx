'use client';

import { ContactInfo } from '@/types/portfolio';

interface ContactStepProps {
  data: ContactInfo;
  onUpdate: (data: ContactInfo) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ContactStep({ data, onUpdate, onNext, onBack }: ContactStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Contact & Social Links</h2>
      <p className="text-gray-600 mb-8">
        Provide your contact information and social media profiles.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Professional Email</label>
          <input
            type="email"
            className="form-input"
            placeholder="your.email@example.com"
            value={data.email}
            onChange={(e) => onUpdate({ ...data, email: e.target.value })}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">LinkedIn Profile</label>
          <input
            type="url"
            className="form-input"
            placeholder="https://linkedin.com/in/yourprofile"
            value={data.linkedin || ''}
            onChange={(e) => onUpdate({ ...data, linkedin: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">GitHub Profile</label>
          <input
            type="url"
            className="form-input"
            placeholder="https://github.com/yourusername"
            value={data.github || ''}
            onChange={(e) => onUpdate({ ...data, github: e.target.value })}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Personal Website</label>
          <input
            type="url"
            className="form-input"
            placeholder="https://yourwebsite.com"
            value={data.website || ''}
            onChange={(e) => onUpdate({ ...data, website: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Twitter/X (Optional)</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://twitter.com/yourusername"
              value={data.other?.twitter || ''}
              onChange={(e) => onUpdate({ 
                ...data, 
                other: { ...data.other, twitter: e.target.value }
              })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Portfolio/Behance (Optional)</label>
            <input
              type="url"
              className="form-input"
              placeholder="https://behance.net/yourprofile"
              value={data.other?.portfolio || ''}
              onChange={(e) => onUpdate({ 
                ...data, 
                other: { ...data.other, portfolio: e.target.value }
              })}
            />
          </div>
        </div>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Design
          </button>
        </div>
      </form>
    </div>
  );
}