# Portfolio Generator

A comprehensive, deployment-ready portfolio website generator that systematically collects user information and creates professional portfolio specifications.

## Features

- **Systematic Information Collection**: 9-step process covering all portfolio essentials
- **Professional Background Assessment**: Customized experience based on role and industry
- **Real-time Progress Tracking**: Visual progress bar with step indicators
- **TypeScript + Tailwind CSS**: Modern, type-safe development stack
- **Responsive Design**: Mobile-first approach with accessibility features

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles with Tailwind
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main application
├── components/            # React components
│   ├── ProgressBar.tsx    # Progress indicator
│   └── steps/             # Step components
│       ├── ProfessionalBackgroundStep.tsx
│       └── HeroSectionStep.tsx
├── types/                 # TypeScript interfaces
│   └── portfolio.ts       # Portfolio data types
└── README.md
```

## Data Collection Steps

1. **Professional Background** - Role, industry, experience level, target audience
2. **Hero Section** - Name, title, location, tagline, photo, CTA
3. **About Section** - Summary, highlights, interests, values
4. **Skills & Expertise** - Technical/soft skills with proficiency levels
5. **Project Portfolio** - Projects with descriptions, tech stack, outcomes
6. **Professional Experience** - Work history with achievements
7. **Education & Certifications** - Academic and professional credentials
8. **Contact & Social Links** - Contact information and social profiles
9. **Design Customization** - Color scheme, typography, layout preferences

## Technology Stack

- **Next.js 14** - React framework with app directory
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Modern icon library

## Deployment

The application is ready for deployment on:
- Vercel (recommended)
- Netlify
- Any platform supporting Next.js

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details.