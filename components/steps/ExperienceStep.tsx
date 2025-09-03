'use client';

import { Experience } from '@/types/portfolio';
import { Plus, X } from 'lucide-react';

interface ExperienceStepProps {
  data: Experience[];
  onUpdate: (data: Experience[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ExperienceStep({ data, onUpdate, onNext, onBack }: ExperienceStepProps) {
  const addExperience = () => {
    onUpdate([...data, {
      company: '',
      title: '',
      startDate: '',
      endDate: '',
      achievements: [],
      technologies: []
    }]);
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const newExperience = [...data];
    newExperience[index] = { ...newExperience[index], [field]: value };
    onUpdate(newExperience);
  };

  const removeExperience = (index: number) => {
    onUpdate(data.filter((_, i) => i !== index));
  };

  const addAchievement = (expIndex: number) => {
    const newExperience = [...data];
    newExperience[expIndex].achievements.push('');
    onUpdate(newExperience);
  };

  const updateAchievement = (expIndex: number, achIndex: number, value: string) => {
    const newExperience = [...data];
    newExperience[expIndex].achievements[achIndex] = value;
    onUpdate(newExperience);
  };

  const removeAchievement = (expIndex: number, achIndex: number) => {
    const newExperience = [...data];
    newExperience[expIndex].achievements = newExperience[expIndex].achievements.filter((_, i) => i !== achIndex);
    onUpdate(newExperience);
  };

  const addTechnology = (expIndex: number) => {
    const newExperience = [...data];
    newExperience[expIndex].technologies.push('');
    onUpdate(newExperience);
  };

  const updateTechnology = (expIndex: number, techIndex: number, value: string) => {
    const newExperience = [...data];
    newExperience[expIndex].technologies[techIndex] = value;
    onUpdate(newExperience);
  };

  const removeTechnology = (expIndex: number, techIndex: number) => {
    const newExperience = [...data];
    newExperience[expIndex].technologies = newExperience[expIndex].technologies.filter((_, i) => i !== techIndex);
    onUpdate(newExperience);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Professional Experience</h2>
      <p className="text-gray-600 mb-8">
        Detail your work history with focus on achievements and impact.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {data.map((experience, expIndex) => (
          <div key={expIndex} className="border border-gray-200 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Company</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Google, Microsoft, Startup Inc."
                  value={experience.company}
                  onChange={(e) => updateExperience(expIndex, 'company', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Senior Software Engineer"
                  value={experience.title}
                  onChange={(e) => updateExperience(expIndex, 'title', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Start Date</label>
                <input
                  type="month"
                  className="form-input"
                  value={experience.startDate}
                  onChange={(e) => updateExperience(expIndex, 'startDate', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">End Date</label>
                <input
                  type="month"
                  className="form-input"
                  value={experience.endDate}
                  onChange={(e) => updateExperience(expIndex, 'endDate', e.target.value)}
                  placeholder="Leave empty if current"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Key Achievements</label>
              {experience.achievements.map((achievement, achIndex) => (
                <div key={achIndex} className="flex gap-2 mb-2">
                  <textarea
                    className="form-textarea flex-1 h-20"
                    placeholder="e.g., Led development of microservices architecture that reduced system latency by 40%"
                    value={achievement}
                    onChange={(e) => updateAchievement(expIndex, achIndex, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeAchievement(expIndex, achIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addAchievement(expIndex)}
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                + Add Achievement
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Technologies Used</label>
              {experience.technologies.map((tech, techIndex) => (
                <div key={techIndex} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    className="form-input flex-1"
                    placeholder="e.g., React, Python, AWS"
                    value={tech}
                    onChange={(e) => updateTechnology(expIndex, techIndex, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeTechnology(expIndex, techIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addTechnology(expIndex)}
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                + Add Technology
              </button>
            </div>

            <button
              type="button"
              onClick={() => removeExperience(expIndex)}
              className="text-red-500 hover:text-red-700 flex items-center gap-1"
            >
              <X size={16} /> Remove Experience
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addExperience}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <Plus size={16} /> Add Experience
        </button>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Education
          </button>
        </div>
      </form>
    </div>
  );
}