import { PortfolioData } from '@/types/portfolio';

export function generatePortfolioHTML(data: PortfolioData): string {
  const getColorScheme = () => {
    switch (data.design.colorScheme) {
      case 'blue': return { primary: '#2563eb', secondary: '#1d4ed8', accent: '#3b82f6' };
      case 'purple': return { primary: '#7c3aed', secondary: '#6d28d9', accent: '#8b5cf6' };
      case 'orange': return { primary: '#ea580c', secondary: '#c2410c', accent: '#f97316' };
      case 'grayscale': return { primary: '#374151', secondary: '#1f2937', accent: '#6b7280' };
      default: return { primary: '#2563eb', secondary: '#1d4ed8', accent: '#3b82f6' };
    }
  };

  const colors = getColorScheme();
  const fontFamily = data.design.typography === 'serif' ? 'Georgia, serif' : 
                    data.design.typography === 'mono' ? 'Monaco, monospace' : 
                    'system-ui, sans-serif';

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.hero.fullName} - ${data.hero.title}</title>
    <meta name="description" content="${data.hero.tagline}">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: ${fontFamily};
            line-height: 1.6;
            color: #333;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }
        
        .hero {
            background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary});
            color: white;
            padding: 80px 0;
            text-align: center;
        }
        
        .hero img {
            width: 150px;
            height: 150px;
            border-radius: 50%;
            object-fit: cover;
            border: 4px solid white;
            margin-bottom: 30px;
        }
        
        .hero h1 {
            font-size: 3rem;
            margin-bottom: 10px;
            font-weight: bold;
        }
        
        .hero h2 {
            font-size: 1.5rem;
            margin-bottom: 20px;
            opacity: 0.9;
        }
        
        .hero .location {
            font-size: 1.1rem;
            margin-bottom: 20px;
            opacity: 0.8;
        }
        
        .hero .tagline {
            font-size: 1.2rem;
            margin-bottom: 30px;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }
        
        .cta-button {
            background: white;
            color: ${colors.primary};
            padding: 15px 30px;
            border: none;
            border-radius: 8px;
            font-size: 1.1rem;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.2s;
        }
        
        .cta-button:hover {
            transform: translateY(-2px);
        }
        
        .section {
            padding: 80px 0;
        }
        
        .section:nth-child(even) {
            background: #f8fafc;
        }
        
        .section h3 {
            font-size: 2.5rem;
            margin-bottom: 40px;
            text-align: center;
            color: ${colors.primary};
        }
        
        .about-content {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }
        
        .about-content p {
            font-size: 1.2rem;
            margin-bottom: 40px;
            color: #555;
        }
        
        .highlights {
            text-align: left;
            margin-bottom: 40px;
        }
        
        .highlights ul {
            list-style: none;
        }
        
        .highlights li {
            padding: 10px 0;
            border-left: 3px solid ${colors.accent};
            padding-left: 20px;
            margin-bottom: 10px;
        }
        
        .tags {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            justify-content: center;
            margin-top: 20px;
        }
        
        .tag {
            background: ${colors.primary}20;
            color: ${colors.primary};
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .skills-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            margin-top: 40px;
        }
        
        .skill-category h4 {
            font-size: 1.5rem;
            margin-bottom: 20px;
            color: ${colors.primary};
        }
        
        .skill-item {
            margin-bottom: 15px;
        }
        
        .skill-name {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }
        
        .skill-bar {
            height: 8px;
            background: #e5e7eb;
            border-radius: 4px;
            overflow: hidden;
        }
        
        .skill-progress {
            height: 100%;
            background: ${colors.accent};
            transition: width 0.3s ease;
        }
        
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 30px;
            margin-top: 40px;
        }
        
        .project-card {
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: transform 0.2s;
        }
        
        .project-card:hover {
            transform: translateY(-5px);
        }
        
        .project-card h4 {
            font-size: 1.5rem;
            margin-bottom: 10px;
            color: ${colors.primary};
        }
        
        .project-role {
            color: #666;
            margin-bottom: 15px;
            font-style: italic;
        }
        
        .project-description {
            margin-bottom: 20px;
            color: #555;
        }
        
        .tech-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 20px;
        }
        
        .tech-tag {
            background: #e0f2fe;
            color: #0277bd;
            padding: 4px 12px;
            border-radius: 12px;
            font-size: 0.8rem;
        }
        
        .project-links {
            display: flex;
            gap: 15px;
        }
        
        .project-links a {
            color: ${colors.primary};
            text-decoration: none;
            font-weight: 500;
        }
        
        .experience-timeline {
            max-width: 800px;
            margin: 0 auto;
        }
        
        .experience-item {
            border-left: 3px solid ${colors.primary};
            padding-left: 30px;
            margin-bottom: 40px;
            position: relative;
        }
        
        .experience-item::before {
            content: '';
            width: 12px;
            height: 12px;
            background: ${colors.primary};
            border-radius: 50%;
            position: absolute;
            left: -7.5px;
            top: 0;
        }
        
        .experience-item h4 {
            font-size: 1.5rem;
            color: ${colors.primary};
            margin-bottom: 5px;
        }
        
        .experience-company {
            font-size: 1.2rem;
            color: ${colors.accent};
            margin-bottom: 10px;
        }
        
        .experience-dates {
            color: #666;
            margin-bottom: 15px;
        }
        
        .contact {
            background: linear-gradient(135deg, ${colors.primary}, ${colors.secondary});
            color: white;
            text-align: center;
        }
        
        .contact-links {
            display: flex;
            justify-content: center;
            gap: 30px;
            flex-wrap: wrap;
            margin-top: 30px;
        }
        
        .contact-links a {
            color: white;
            text-decoration: none;
            font-size: 1.1rem;
            padding: 10px 20px;
            border: 2px solid rgba(255,255,255,0.3);
            border-radius: 8px;
            transition: all 0.2s;
        }
        
        .contact-links a:hover {
            background: rgba(255,255,255,0.1);
            border-color: white;
        }
        
        @media (max-width: 768px) {
            .hero h1 { font-size: 2rem; }
            .section { padding: 40px 0; }
            .projects-grid { grid-template-columns: 1fr; }
            .skills-grid { grid-template-columns: 1fr; }
            .contact-links { flex-direction: column; align-items: center; }
        }
    </style>
</head>
<body>
    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            ${data.hero.profilePhoto ? `<img src="${data.hero.profilePhoto}" alt="${data.hero.fullName}">` : ''}
            <h1>${data.hero.fullName}</h1>
            <h2>${data.hero.title}</h2>
            <p class="location">${data.hero.location}</p>
            <p class="tagline">${data.hero.tagline}</p>
            <button class="cta-button">${data.hero.primaryCTA}</button>
        </div>
    </section>

    <!-- About Section -->
    <section class="section">
        <div class="container">
            <h3>About Me</h3>
            <div class="about-content">
                <p>${data.about.summary}</p>
                
                ${data.about.highlights.length > 0 ? `
                <div class="highlights">
                    <h4>Career Highlights</h4>
                    <ul>
                        ${data.about.highlights.map(highlight => `<li>${highlight}</li>`).join('')}
                    </ul>
                </div>
                ` : ''}
                
                <div class="tags">
                    ${data.about.interests.map(interest => `<span class="tag">${interest}</span>`).join('')}
                    ${data.about.values.map(value => `<span class="tag">${value}</span>`).join('')}
                </div>
            </div>
        </div>
    </section>

    ${data.skills.length > 0 ? `
    <!-- Skills Section -->
    <section class="section">
        <div class="container">
            <h3>Skills & Expertise</h3>
            <div class="skills-grid">
                ${['technical', 'soft', 'industry'].map(category => {
                  const categorySkills = data.skills.filter(skill => skill.category === category);
                  if (categorySkills.length === 0) return '';
                  
                  return `
                  <div class="skill-category">
                      <h4>${category === 'technical' ? 'Technical Skills' : 
                            category === 'soft' ? 'Soft Skills' : 'Industry Skills'}</h4>
                      ${categorySkills.map(skill => `
                      <div class="skill-item">
                          <div class="skill-name">
                              <span>${skill.name}</span>
                              <span>${skill.level}</span>
                          </div>
                          <div class="skill-bar">
                              <div class="skill-progress" style="width: ${
                                skill.level === 'expert' ? '100%' : 
                                skill.level === 'advanced' ? '80%' :
                                skill.level === 'intermediate' ? '60%' : '40%'
                              }"></div>
                          </div>
                      </div>
                      `).join('')}
                  </div>
                  `;
                }).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    ${data.projects.length > 0 ? `
    <!-- Projects Section -->
    <section class="section">
        <div class="container">
            <h3>Featured Projects</h3>
            <div class="projects-grid">
                ${data.projects.map(project => `
                <div class="project-card">
                    <h4>${project.title}</h4>
                    <p class="project-role">${project.role}</p>
                    <p class="project-description">${project.description}</p>
                    
                    <div class="tech-tags">
                        ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    
                    ${project.outcomes.length > 0 ? `
                    <ul>
                        ${project.outcomes.map(outcome => `<li>✓ ${outcome}</li>`).join('')}
                    </ul>
                    ` : ''}
                    
                    <div class="project-links">
                        ${project.demoUrl ? `<a href="${project.demoUrl}">Live Demo →</a>` : ''}
                        ${project.repoUrl ? `<a href="${project.repoUrl}">Code →</a>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    ${data.experience.length > 0 ? `
    <!-- Experience Section -->
    <section class="section">
        <div class="container">
            <h3>Professional Experience</h3>
            <div class="experience-timeline">
                ${data.experience.map(exp => `
                <div class="experience-item">
                    <h4>${exp.title}</h4>
                    <p class="experience-company">${exp.company}</p>
                    <p class="experience-dates">${exp.startDate} - ${exp.endDate || 'Present'}</p>
                    
                    ${exp.achievements.length > 0 ? `
                    <ul>
                        ${exp.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                    </ul>
                    ` : ''}
                    
                    ${exp.technologies.length > 0 ? `
                    <div class="tech-tags">
                        ${exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                    </div>
                    ` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}

    <!-- Contact Section -->
    <section class="section contact">
        <div class="container">
            <h3>Get In Touch</h3>
            <p>Let's connect and discuss opportunities</p>
            
            <div class="contact-links">
                <a href="mailto:${data.contact.email}">${data.contact.email}</a>
                ${data.contact.linkedin ? `<a href="${data.contact.linkedin}">LinkedIn</a>` : ''}
                ${data.contact.github ? `<a href="${data.contact.github}">GitHub</a>` : ''}
                ${data.contact.website ? `<a href="${data.contact.website}">Website</a>` : ''}
            </div>
        </div>
    </section>
</body>
</html>`;
}

export function downloadPortfolioHTML(data: PortfolioData) {
  const html = generatePortfolioHTML(data);
  const blob = new Blob([html], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = `${data.hero.fullName.replace(/\s+/g, '_')}_Portfolio.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}