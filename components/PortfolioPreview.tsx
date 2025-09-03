'use client';

import { PortfolioData } from '@/types/portfolio';
import { Download, Eye, Edit } from 'lucide-react';

interface PortfolioPreviewProps {
  data: PortfolioData;
  onEdit: () => void;
  onDownload: () => void;
}

export default function PortfolioPreview({ data, onEdit, onDownload }: PortfolioPreviewProps) {
  const getColorScheme = () => {
    switch (data.design.colorScheme) {
      case 'blue': return 'from-blue-600 to-blue-800';
      case 'purple': return 'from-purple-600 to-purple-800';
      case 'orange': return 'from-orange-600 to-orange-800';
      case 'grayscale': return 'from-gray-600 to-gray-800';
      default: return 'from-blue-600 to-blue-800';
    }
  };

  const getFontClass = () => {
    switch (data.design.typography) {
      case 'serif': return 'font-serif';
      case 'mono': return 'font-mono';
      default: return 'font-sans';
    }
  };

  return (
    <div className={`max-w-6xl mx-auto ${getFontClass()}`}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Portfolio Preview</h2>
          <p className="text-gray-600 mt-1">Review your portfolio before downloading</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button onClick={onEdit} className="btn-secondary flex items-center justify-center gap-2 flex-1 sm:flex-none">
            <Edit size={16} /> Edit
          </button>
          <button onClick={onDownload} className="btn-primary flex items-center justify-center gap-2 flex-1 sm:flex-none">
            <Download size={16} /> Download HTML
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-xl overflow-hidden border border-gray-200">
        {/* Hero Section */}
        <div className={`bg-gradient-to-r ${getColorScheme()} text-white p-12 text-center`}>
          {data.hero.profilePhoto && (
            <img 
              src={data.hero.profilePhoto} 
              alt={data.hero.fullName}
              className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-white"
            />
          )}
          <h1 className="text-4xl font-bold mb-2">{data.hero.fullName}</h1>
          <h2 className="text-xl mb-4 opacity-90">{data.hero.title}</h2>
          <p className="text-lg mb-2 opacity-80">{data.hero.location}</p>
          <p className="text-lg mb-6 max-w-2xl mx-auto">{data.hero.tagline}</p>
          <button className="bg-white text-gray-800 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            {data.hero.primaryCTA}
          </button>
        </div>

        {/* About Section */}
        <div className="p-12">
          <h3 className="text-3xl font-bold mb-6">About Me</h3>
          <p className="text-lg text-gray-700 mb-8 leading-relaxed">{data.about.summary}</p>
          
          {data.about.highlights.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4">Career Highlights</h4>
              <ul className="space-y-2">
                {data.about.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-primary-600 mt-2">•</span>
                    <span className="text-gray-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.about.interests.length > 0 && (
              <div>
                <h4 className="text-xl font-semibold mb-4">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {data.about.interests.map((interest, index) => (
                    <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {data.about.values.length > 0 && (
              <div>
                <h4 className="text-xl font-semibold mb-4">Core Values</h4>
                <div className="flex flex-wrap gap-2">
                  {data.about.values.map((value, index) => (
                    <span key={index} className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm">
                      {value}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Skills Section */}
        {data.skills.length > 0 && (
          <div className="bg-gray-50 p-12">
            <h3 className="text-3xl font-bold mb-6">Skills & Expertise</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['technical', 'soft', 'industry'].map(category => {
                const categorySkills = data.skills.filter(skill => skill.category === category);
                if (categorySkills.length === 0) return null;
                
                return (
                  <div key={category}>
                    <h4 className="text-xl font-semibold mb-4 capitalize">
                      {category === 'technical' ? 'Technical Skills' : 
                       category === 'soft' ? 'Soft Skills' : 'Industry Skills'}
                    </h4>
                    <div className="space-y-3">
                      {categorySkills.map((skill, index) => (
                        <div key={index}>
                          <div className="flex justify-between mb-1">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-sm text-gray-600 capitalize">{skill.level}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ 
                                width: skill.level === 'expert' ? '100%' : 
                                       skill.level === 'advanced' ? '80%' :
                                       skill.level === 'intermediate' ? '60%' : '40%'
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Projects Section */}
        {data.projects.length > 0 && (
          <div className="p-12">
            <h3 className="text-3xl font-bold mb-6">Featured Projects</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.projects.map((project, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                  <p className="text-gray-600 mb-3">{project.role}</p>
                  <p className="text-gray-700 mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {project.outcomes.length > 0 && (
                    <ul className="text-sm text-gray-600 mb-4">
                      {project.outcomes.map((outcome, outcomeIndex) => (
                        <li key={outcomeIndex} className="flex items-start gap-2">
                          <span className="text-green-600 mt-1">✓</span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex gap-2">
                    {project.demoUrl && (
                      <a href={project.demoUrl} className="text-primary-600 hover:text-primary-700 text-sm">
                        Live Demo →
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} className="text-gray-600 hover:text-gray-700 text-sm">
                        Code →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Experience Section */}
        {data.experience.length > 0 && (
          <div className="bg-gray-50 p-12">
            <h3 className="text-3xl font-bold mb-6">Professional Experience</h3>
            <div className="space-y-8">
              {data.experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-primary-600 pl-6">
                  <h4 className="text-xl font-semibold">{exp.title}</h4>
                  <p className="text-lg text-primary-600 mb-2">{exp.company}</p>
                  <p className="text-gray-600 mb-4">
                    {exp.startDate} - {exp.endDate || 'Present'}
                  </p>
                  
                  {exp.achievements.length > 0 && (
                    <ul className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-2">
                          <span className="text-primary-600 mt-2">•</span>
                          <span className="text-gray-700">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="bg-gray-200 px-2 py-1 rounded text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Section */}
        <div className={`bg-gradient-to-r ${getColorScheme()} text-white p-12 text-center`}>
          <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
          <p className="text-lg mb-6">Let's connect and discuss opportunities</p>
          
          <div className="flex justify-center gap-6 flex-wrap">
            <a href={`mailto:${data.contact.email}`} className="text-white hover:text-gray-200">
              {data.contact.email}
            </a>
            {data.contact.linkedin && (
              <a href={data.contact.linkedin} className="text-white hover:text-gray-200">
                LinkedIn
              </a>
            )}
            {data.contact.github && (
              <a href={data.contact.github} className="text-white hover:text-gray-200">
                GitHub
              </a>
            )}
            {data.contact.website && (
              <a href={data.contact.website} className="text-white hover:text-gray-200">
                Website
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}