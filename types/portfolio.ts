export interface ProfessionalBackground {
  role: string;
  industry: string;
  experience: 'entry' | 'mid' | 'senior';
  targetAudience: 'employers' | 'clients' | 'collaborators' | 'branding';
}

export interface HeroSection {
  fullName: string;
  title: string;
  location: string;
  tagline: string;
  profilePhoto?: string;
  primaryCTA: string;
}

export interface AboutSection {
  summary: string;
  highlights: string[];
  interests: string[];
  values: string[];
}

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'technical' | 'soft' | 'industry';
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  role: string;
  outcomes: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface Experience {
  company: string;
  title: string;
  startDate: string;
  endDate: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  type: 'degree' | 'certification' | 'course';
}

export interface ContactInfo {
  email: string;
  linkedin?: string;
  github?: string;
  website?: string;
  other?: Record<string, string>;
}

export interface DesignPreferences {
  colorScheme: 'blue' | 'purple' | 'grayscale' | 'orange' | 'custom';
  typography: 'sans' | 'serif' | 'mono';
  layout: 'grid' | 'single' | 'sidebar';
  animations: 'minimal' | 'subtle' | 'dynamic';
  theme: 'light' | 'dark' | 'auto';
}

export interface PortfolioData {
  background: ProfessionalBackground;
  hero: HeroSection;
  about: AboutSection;
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  contact: ContactInfo;
  design: DesignPreferences;
}

export const defaultPortfolioData: PortfolioData = {
  background: {
    role: '',
    industry: '',
    experience: 'entry',
    targetAudience: 'employers'
  },
  hero: {
    fullName: '',
    title: '',
    location: '',
    tagline: '',
    primaryCTA: ''
  },
  about: {
    summary: '',
    highlights: [],
    interests: [],
    values: []
  },
  skills: [],
  projects: [],
  experience: [],
  education: [],
  contact: {
    email: '',
    other: {}
  },
  design: {
    colorScheme: 'blue',
    typography: 'sans',
    layout: 'grid',
    animations: 'subtle',
    theme: 'light'
  }
};