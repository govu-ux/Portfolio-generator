'use client';

import { useState, useEffect } from 'react';
import { User, LogOut, RotateCcw, Eye, Download, Edit, Plus } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import AuthModal from '@/components/AuthModal';
import ProfessionalBackgroundStep from '@/components/steps/ProfessionalBackgroundStep';
import HeroSectionStep from '@/components/steps/HeroSectionStep';
import AboutSectionStep from '@/components/steps/AboutSectionStep';
import SkillsStep from '@/components/steps/SkillsStep';
import ProjectsStep from '@/components/steps/ProjectsStep';
import ExperienceStep from '@/components/steps/ExperienceStep';
import EducationStep from '@/components/steps/EducationStep';
import ContactStep from '@/components/steps/ContactStep';
import DesignStep from '@/components/steps/DesignStep';
import { PortfolioData, defaultPortfolioData } from '@/types/portfolio';
import { createUser, findUser, savePortfolio, getPortfolio, User as AuthUser } from '@/lib/auth';
import PortfolioPreview from '@/components/PortfolioPreview';
import Dashboard from '@/components/Dashboard';
import { downloadPortfolioHTML } from '@/lib/portfolioGenerator';

const STEPS = [
  'Background',
  'Hero',
  'About',
  'Skills',
  'Projects',
  'Experience',
  'Education',
  'Contact',
  'Design'
];

export default function Home() {
  const [currentStep, setCurrentStep] = useState(0);
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(defaultPortfolioData);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem('portfolio_current_user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
        
        const savedPortfolio = getPortfolio(userData.id);
        if (savedPortfolio) {
          setPortfolioData(savedPortfolio);
          
          let step = 0;
          if (savedPortfolio.background?.role) step = Math.max(step, 1);
          if (savedPortfolio.hero?.fullName) step = Math.max(step, 2);
          if (savedPortfolio.about?.summary) step = Math.max(step, 3);
          if (savedPortfolio.skills?.length > 0) step = Math.max(step, 4);
          if (savedPortfolio.projects?.length > 0) step = Math.max(step, 5);
          if (savedPortfolio.experience?.length > 0) step = Math.max(step, 6);
          if (savedPortfolio.education?.length > 0) step = Math.max(step, 7);
          if (savedPortfolio.contact?.email) step = Math.max(step, 8);
          
          setCurrentStep(Math.min(step, 8));
          
          const isComplete = savedPortfolio.hero?.fullName && 
                           savedPortfolio.contact?.email && 
                           savedPortfolio.design?.colorScheme;
          if (isComplete) {
            setIsComplete(true);
          }
        }
      } catch (error) {
        localStorage.removeItem('portfolio_current_user');
      }
    }
  }, []);

  const handleLogin = async (email: string, password: string) => {
    try {
      const user = await findUser(email, password);
      if (user) {
        setUser(user);
        localStorage.setItem('portfolio_current_user', JSON.stringify(user));
        
        const savedPortfolio = getPortfolio(user.id);
        if (savedPortfolio) {
          setPortfolioData(savedPortfolio);
          const isComplete = savedPortfolio.hero?.fullName && savedPortfolio.contact?.email;
          if (isComplete) {
            setIsComplete(true);
          }
        }
        
        setShowAuthModal(false);
        alert(`Welcome back, ${user.name}!`);
      } else {
        alert('Invalid email or password. Please check your credentials.');
      }
    } catch (error) {
      alert('Login failed. Please try again.');
    }
  };

  const handleSignup = async (email: string, password: string, name: string) => {
    try {
      const user = await createUser(email, password, name);
      setUser(user);
      localStorage.setItem('portfolio_current_user', JSON.stringify(user));
      setShowAuthModal(false);
      alert(`Account created successfully! Welcome, ${user.name}!`);
    } catch (error: any) {
      if (error.message === 'User already exists with this email') {
        alert('An account with this email already exists. Please login instead.');
      } else {
        alert('Error creating account. Please try again.');
      }
    }
  };

  const handleLogout = () => {
    if (user) {
      savePortfolio(user.id, portfolioData);
    }
    
    setUser(null);
    localStorage.removeItem('portfolio_current_user');
    setPortfolioData(defaultPortfolioData);
    setCurrentStep(0);
    setIsComplete(false);
    setShowPreview(false);
    alert('Logged out successfully!');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
      setPortfolioData(defaultPortfolioData);
      setCurrentStep(0);
      setIsComplete(false);
      if (user) {
        savePortfolio(user.id, defaultPortfolioData);
      }
    }
  };

  const saveData = () => {
    if (user) {
      savePortfolio(user.id, portfolioData);
      const portfolioName = portfolioData.hero.fullName 
        ? `${portfolioData.hero.fullName} - ${new Date().toLocaleDateString()}`
        : `Portfolio - ${new Date().toLocaleDateString()}`;
      updateSavedPortfoliosList(portfolioData, portfolioName);
    }
  };
  
  const updateSavedPortfoliosList = (data: PortfolioData, name: string) => {
    if (!user) return;
    
    const saved = localStorage.getItem(`portfolios_${user.id}`);
    let portfolios = saved ? JSON.parse(saved) : [];
    
    const existingIndex = portfolios.findIndex((p: any) => p.name === name);
    const portfolioEntry = {
      id: existingIndex >= 0 ? portfolios[existingIndex].id : Date.now().toString(),
      name,
      data,
      createdAt: existingIndex >= 0 ? portfolios[existingIndex].createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    if (existingIndex >= 0) {
      portfolios[existingIndex] = portfolioEntry;
    } else {
      portfolios.push(portfolioEntry);
    }
    
    localStorage.setItem(`portfolios_${user.id}`, JSON.stringify(portfolios));
  };

  const nextStep = () => {
    setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
    saveData();
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
    saveData();
  };

  const handleComplete = () => {
    setIsComplete(true);
    saveData();
    // Auto-save portfolio with timestamp
    if (user) {
      const portfolioName = `${portfolioData.hero.fullName || 'Portfolio'} - ${new Date().toLocaleDateString()}`;
      savePortfolioToList(portfolioData, portfolioName);
    }
  };

  const savePortfolioToList = (data: PortfolioData, name: string) => {
    if (!user) return;
    
    const saved = localStorage.getItem(`portfolios_${user.id}`);
    const portfolios = saved ? JSON.parse(saved) : [];
    
    const newPortfolio = {
      id: Date.now().toString(),
      name,
      data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    portfolios.push(newPortfolio);
    localStorage.setItem(`portfolios_${user.id}`, JSON.stringify(portfolios));
  };

  if (isComplete && !showPreview) {
    return (
      <main className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4 text-green-600">Portfolio Complete! 🎉</h1>
          <p className="text-xl text-gray-600 mb-8">
            Your portfolio has been generated and saved successfully.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <div className="text-2xl mb-3">📊</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">Sections</h3>
              <p className="text-3xl font-bold text-blue-600 mb-1">{[
                portfolioData.background ? 1 : 0,
                portfolioData.hero.fullName ? 1 : 0,
                portfolioData.about.summary ? 1 : 0,
                portfolioData.skills.length > 0 ? 1 : 0,
                portfolioData.projects.length > 0 ? 1 : 0,
                portfolioData.experience.length > 0 ? 1 : 0,
                portfolioData.education.length > 0 ? 1 : 0,
                portfolioData.contact.email ? 1 : 0
              ].reduce((a, b) => a + b, 0)}/8</p>
              <p className="text-sm text-gray-500">Completed</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <div className="text-2xl mb-3">🚀</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">Projects</h3>
              <p className="text-3xl font-bold text-green-600 mb-1">{portfolioData.projects.length}</p>
              <p className="text-sm text-gray-500">Featured</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <div className="text-2xl mb-3">💼</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">Experience</h3>
              <p className="text-3xl font-bold text-purple-600 mb-1">{portfolioData.experience.length}</p>
              <p className="text-sm text-gray-500">Positions</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 text-center">
              <div className="text-2xl mb-3">🎓</div>
              <h3 className="text-lg font-semibold mb-2 text-gray-800">Skills</h3>
              <p className="text-3xl font-bold text-orange-600 mb-1">{portfolioData.skills.length}</p>
              <p className="text-sm text-gray-500">Listed</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => setShowPreview(true)}
                className="btn-primary flex items-center justify-center gap-2 min-w-[160px]"
              >
                <Eye size={16} /> Preview Portfolio
              </button>
              <button 
                onClick={() => downloadPortfolioHTML(portfolioData)}
                className="btn-primary flex items-center justify-center gap-2 min-w-[160px] bg-green-600 hover:bg-green-700"
              >
                <Download size={16} /> Download HTML
              </button>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => setIsComplete(false)} 
                className="btn-secondary flex items-center justify-center gap-2 min-w-[140px]"
              >
                <Edit size={16} /> Edit Portfolio
              </button>
              <button 
                onClick={handleReset} 
                className="btn-secondary flex items-center justify-center gap-2 min-w-[140px]"
              >
                <Plus size={16} /> Create New
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }
  
  if (showPreview) {
    return (
      <main className="min-h-screen py-8 px-4">
        <PortfolioPreview 
          data={portfolioData}
          onEdit={() => {
            setShowPreview(false);
            setIsComplete(false);
          }}
          onDownload={() => downloadPortfolioHTML(portfolioData)}
        />
        <div className="text-center mt-8">
          <button 
            onClick={() => setShowPreview(false)}
            className="btn-secondary px-8 py-3"
          >
            ← Back to Summary
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold mb-4">Portfolio Generator</h1>
            <p className="text-xl text-gray-600">
              Create a professional portfolio website in minutes
            </p>
          </div>
          
          <div className="flex justify-center items-center gap-4">
            {user && (
              <button
                onClick={() => setShowDashboard(true)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-100 border border-gray-200"
                title="Portfolio Dashboard"
              >
                📊 Dashboard
              </button>
            )}
            
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-100 border border-gray-200"
              title="Reset All Data"
            >
              <RotateCcw size={20} /> Reset
            </button>
            
            {user ? (
              <div className="flex items-center gap-3 px-4 py-2 bg-green-50 rounded-lg border border-green-200">
                <span className="text-sm text-green-700 font-medium">Welcome, {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-green-600 hover:text-green-800 px-2 py-1 rounded hover:bg-green-100"
                  title="Logout"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-2 btn-primary"
              >
                <User size={20} />
                Login / Sign Up
              </button>
            )}
          </div>
        </div>

        <ProgressBar 
          currentStep={currentStep} 
          totalSteps={STEPS.length} 
          stepLabels={STEPS} 
        />

        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          {currentStep === 0 && (
            <ProfessionalBackgroundStep
              data={portfolioData.background}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, background: data }))}
              onNext={nextStep}
            />
          )}
          
          {currentStep === 1 && (
            <HeroSectionStep
              data={portfolioData.hero}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, hero: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 2 && (
            <AboutSectionStep
              data={portfolioData.about}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, about: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 3 && (
            <SkillsStep
              data={portfolioData.skills}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, skills: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 4 && (
            <ProjectsStep
              data={portfolioData.projects}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, projects: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 5 && (
            <ExperienceStep
              data={portfolioData.experience}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, experience: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 6 && (
            <EducationStep
              data={portfolioData.education}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, education: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 7 && (
            <ContactStep
              data={portfolioData.contact}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, contact: data }))}
              onNext={nextStep}
              onBack={prevStep}
            />
          )}

          {currentStep === 8 && (
            <DesignStep
              data={portfolioData.design}
              onUpdate={(data) => setPortfolioData(prev => ({ ...prev, design: data }))}
              onComplete={handleComplete}
              onBack={prevStep}
            />
          )}
        </div>
      </div>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
      
      <Dashboard
        isOpen={showDashboard}
        onClose={() => setShowDashboard(false)}
        currentUser={user}
        onLoadPortfolio={(data) => {
          setPortfolioData(data);
          setCurrentStep(0);
          setIsComplete(false);
          setShowPreview(false);
        }}
        onCreateNew={() => {
          handleReset();
          setShowDashboard(false);
        }}
      />
    </main>
  );
}