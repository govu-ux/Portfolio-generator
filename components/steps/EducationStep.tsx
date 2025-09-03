'use client';

import { Education } from '@/types/portfolio';
import { Plus, X } from 'lucide-react';

interface EducationStepProps {
  data: Education[];
  onUpdate: (data: Education[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function EducationStep({ data, onUpdate, onNext, onBack }: EducationStepProps) {
  const addEducation = () => {
    onUpdate([...data, {
      institution: '',
      degree: '',
      year: '',
      type: 'degree'
    }]);
  };

  const updateEducation = (index: number, field: keyof Education, value: string) => {
    const newEducation = [...data];
    newEducation[index] = { ...newEducation[index], [field]: value };
    onUpdate(newEducation);
  };

  const removeEducation = (index: number) => {
    onUpdate(data.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Education & Certifications</h2>
      <p className="text-gray-600 mb-8">
        Add your educational background and professional certifications.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {data.map((education, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Institution/Organization</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Stanford University, AWS, Google"
                  value={education.institution}
                  onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Type</label>
                <select
                  className="form-input"
                  value={education.type}
                  onChange={(e) => updateEducation(index, 'type', e.target.value)}
                >
                  <option value="degree">Degree</option>
                  <option value="certification">Certification</option>
                  <option value="course">Course</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">
                  {education.type === 'degree' ? 'Degree' : education.type === 'certification' ? 'Certification' : 'Course'} Name
                </label>
                <input
                  type="text"
                  className="form-input"
                  placeholder={
                    education.type === 'degree' 
                      ? 'e.g., Bachelor of Science in Computer Science'
                      : education.type === 'certification'
                      ? 'e.g., AWS Solutions Architect'
                      : 'e.g., Advanced React Development'
                  }
                  value={education.degree}
                  onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Year</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., 2020, 2019-2023"
                  value={education.year}
                  onChange={(e) => updateEducation(index, 'year', e.target.value)}
                  required
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => removeEducation(index)}
              className="text-red-500 hover:text-red-700 flex items-center gap-1"
            >
              <X size={16} /> Remove {education.type}
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addEducation}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <Plus size={16} /> Add Education/Certification
        </button>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Contact
          </button>
        </div>
      </form>
    </div>
  );
}