'use client';

import { Project } from '@/types/portfolio';
import { Plus, X } from 'lucide-react';

interface ProjectsStepProps {
  data: Project[];
  onUpdate: (data: Project[]) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function ProjectsStep({ data, onUpdate, onNext, onBack }: ProjectsStepProps) {
  const addProject = () => {
    onUpdate([...data, {
      title: '',
      description: '',
      technologies: [],
      role: '',
      outcomes: [],
      demoUrl: '',
      repoUrl: ''
    }]);
  };

  const updateProject = (index: number, field: keyof Project, value: any) => {
    const newProjects = [...data];
    newProjects[index] = { ...newProjects[index], [field]: value };
    onUpdate(newProjects);
  };

  const removeProject = (index: number) => {
    onUpdate(data.filter((_, i) => i !== index));
  };

  const addTechnology = (projectIndex: number) => {
    const newProjects = [...data];
    newProjects[projectIndex].technologies.push('');
    onUpdate(newProjects);
  };

  const updateTechnology = (projectIndex: number, techIndex: number, value: string) => {
    const newProjects = [...data];
    newProjects[projectIndex].technologies[techIndex] = value;
    onUpdate(newProjects);
  };

  const removeTechnology = (projectIndex: number, techIndex: number) => {
    const newProjects = [...data];
    newProjects[projectIndex].technologies = newProjects[projectIndex].technologies.filter((_, i) => i !== techIndex);
    onUpdate(newProjects);
  };

  const addOutcome = (projectIndex: number) => {
    const newProjects = [...data];
    newProjects[projectIndex].outcomes.push('');
    onUpdate(newProjects);
  };

  const updateOutcome = (projectIndex: number, outcomeIndex: number, value: string) => {
    const newProjects = [...data];
    newProjects[projectIndex].outcomes[outcomeIndex] = value;
    onUpdate(newProjects);
  };

  const removeOutcome = (projectIndex: number, outcomeIndex: number) => {
    const newProjects = [...data];
    newProjects[projectIndex].outcomes = newProjects[projectIndex].outcomes.filter((_, i) => i !== outcomeIndex);
    onUpdate(newProjects);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-2">Project Portfolio</h2>
      <p className="text-gray-600 mb-8">
        Showcase your best work with detailed project descriptions and outcomes.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {data.map((project, projectIndex) => (
          <div key={projectIndex} className="border border-gray-200 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Project Title</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., E-commerce Platform Redesign"
                  value={project.title}
                  onChange={(e) => updateProject(projectIndex, 'title', e.target.value)}
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Your Role</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g., Lead Frontend Developer"
                  value={project.role}
                  onChange={(e) => updateProject(projectIndex, 'role', e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                className="form-textarea h-24"
                placeholder="Describe the project, the problem it solved, and your approach..."
                value={project.description}
                onChange={(e) => updateProject(projectIndex, 'description', e.target.value)}
                required
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Technologies Used</label>
              {project.technologies.map((tech, techIndex) => (
                <div key={techIndex} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    className="form-input flex-1"
                    placeholder="e.g., React, Node.js, PostgreSQL"
                    value={tech}
                    onChange={(e) => updateTechnology(projectIndex, techIndex, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeTechnology(projectIndex, techIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addTechnology(projectIndex)}
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                + Add Technology
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Key Outcomes & Impact</label>
              {project.outcomes.map((outcome, outcomeIndex) => (
                <div key={outcomeIndex} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    className="form-input flex-1"
                    placeholder="e.g., Increased conversion rate by 25%"
                    value={outcome}
                    onChange={(e) => updateOutcome(projectIndex, outcomeIndex, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeOutcome(projectIndex, outcomeIndex)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <X size={20} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addOutcome(projectIndex)}
                className="text-primary-600 hover:text-primary-700 text-sm"
              >
                + Add Outcome
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium mb-1">Demo URL (Optional)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://project-demo.com"
                  value={project.demoUrl || ''}
                  onChange={(e) => updateProject(projectIndex, 'demoUrl', e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Repository URL (Optional)</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://github.com/username/project"
                  value={project.repoUrl || ''}
                  onChange={(e) => updateProject(projectIndex, 'repoUrl', e.target.value)}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => removeProject(projectIndex)}
              className="text-red-500 hover:text-red-700 flex items-center gap-1"
            >
              <X size={16} /> Remove Project
            </button>
          </div>
        ))}

        <button
          type="button"
          onClick={addProject}
          className="flex items-center gap-2 text-primary-600 hover:text-primary-700"
        >
          <Plus size={16} /> Add Project
        </button>

        <div className="flex gap-4">
          <button type="button" onClick={onBack} className="btn-secondary flex-1">
            Back
          </button>
          <button type="submit" className="btn-primary flex-1">
            Continue to Experience
          </button>
        </div>
      </form>
    </div>
  );
}