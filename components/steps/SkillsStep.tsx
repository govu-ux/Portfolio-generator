'use client';

import { Skill } from '@/types/portfolio';
import { Plus, X } from 'lucide-react';

interface SkillsStepProps {
  data: Skill[];
  onUpdate: (data: Skill[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function SkillsStep({ data, onUpdate, onNext, onBack }: SkillsStepProps) {
  const addSkill = () => {
    onUpdate([...data, { name: '', level: 'intermediate', category: 'technical' }]);
  };

  const updateSkill = (index: number, field: keyof Skill, value: string) => {
    const newSkills = [...data];
    newSkills[index] = { ...newSkills[index], [field]: value };
    onUpdate(newSkills);
  };

  const removeSkill = (index: number) => {
    onUpdate(data.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Skills & Expertise</h2>
      <p className="text-gray-600 mb-8">
        Showcase your technical skills, soft skills, and industry expertise.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {data.map((skill, index) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Skill Name</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., React, Leadership, Data Analysis"
                  value={skill.name}
                  onChange={(e) => updateSkill(index, 'name', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Category</label>
                <select
                  className="form-input"
                  value={skill.category}
                  onChange={(e) => updateSkill(index, 'category', e.target.value)}
                >
                  <option value="technical">Technical</option>
                  <option value="soft">Soft Skills</option>
                  <option value="industry">Industry Specific</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Proficiency Level</label>
                <select
                  className="form-input"
                  value={skill.level}
                  onChange={(e) => updateSkill(index, 'level', e.target.value)}
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => removeSkill(index)}
              className="text-red-500 hover:text-red-700 flex items-center gap-1"
            >
              <X size={16} /> Remove Skill
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addSkill}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <Plus size={16} /> Add Skill
        </button>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Projects
          </button>
        </div>
      </form>
    </div>
  );
}