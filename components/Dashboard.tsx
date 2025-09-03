'use client';

import { useState, useEffect } from 'react';
import { Eye, Edit, Trash2, Plus, X } from 'lucide-react';
import { PortfolioData } from '@/types/portfolio';

interface SavedPortfolio {
  id: string;
  name: string;
  data: PortfolioData;
  createdAt: string;
  updatedAt: string;
}

interface DashboardProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: any;
  onLoadPortfolio: (data: PortfolioData) => void;
  onCreateNew: () => void;
}

export default function Dashboard({ isOpen, onClose, currentUser, onLoadPortfolio, onCreateNew }: DashboardProps) {
  const [savedPortfolios, setSavedPortfolios] = useState<SavedPortfolio[]>([]);
  const [showNameModal, setShowNameModal] = useState(false);
  const [portfolioName, setPortfolioName] = useState('');
  const [editingPortfolio, setEditingPortfolio] = useState<SavedPortfolio | null>(null);

  useEffect(() => {
    if (currentUser && isOpen) {
      loadSavedPortfolios();
    }
  }, [currentUser, isOpen]);

  const loadSavedPortfolios = () => {
    const saved = localStorage.getItem(`portfolios_${currentUser.id}`);
    if (saved) {
      setSavedPortfolios(JSON.parse(saved));
    }
  };

  const savePortfolios = (portfolios: SavedPortfolio[]) => {
    localStorage.setItem(`portfolios_${currentUser.id}`, JSON.stringify(portfolios));
    setSavedPortfolios(portfolios);
  };

  const handleSavePortfolio = (data: PortfolioData, name?: string) => {
    const portfolioName = name || `Portfolio ${savedPortfolios.length + 1}`;
    const newPortfolio: SavedPortfolio = {
      id: Date.now().toString(),
      name: portfolioName,
      data,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updated = [...savedPortfolios, newPortfolio];
    savePortfolios(updated);
  };

  const handleUpdatePortfolio = (id: string, data: PortfolioData, name?: string) => {
    const updated = savedPortfolios.map(p => 
      p.id === id 
        ? { ...p, data, name: name || p.name, updatedAt: new Date().toISOString() }
        : p
    );
    savePortfolios(updated);
  };

  const handleDeletePortfolio = (id: string) => {
    if (confirm('Are you sure you want to delete this portfolio?')) {
      const updated = savedPortfolios.filter(p => p.id !== id);
      savePortfolios(updated);
    }
  };

  const handleRenamePortfolio = (portfolio: SavedPortfolio) => {
    setEditingPortfolio(portfolio);
    setPortfolioName(portfolio.name);
    setShowNameModal(true);
  };

  const handleSaveRename = () => {
    if (editingPortfolio && portfolioName.trim()) {
      handleUpdatePortfolio(editingPortfolio.id, editingPortfolio.data, portfolioName.trim());
      setShowNameModal(false);
      setEditingPortfolio(null);
      setPortfolioName('');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[85vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-primary-50 to-primary-100">
          <div>
            <h2 className="text-2xl font-bold text-primary-800">Portfolio Dashboard</h2>
            <p className="text-sm text-primary-600 mt-1">Manage your saved portfolios</p>
          </div>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 p-2 hover:bg-white rounded-lg transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto max-h-[70vh]">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">Your Portfolios</h3>
              <p className="text-sm text-gray-600">{savedPortfolios.length} portfolio{savedPortfolios.length !== 1 ? 's' : ''} saved</p>
            </div>
            <button 
              onClick={onCreateNew}
              className="btn-primary flex items-center gap-2 whitespace-nowrap"
            >
              <Plus size={16} /> Create New Portfolio
            </button>
          </div>

          {savedPortfolios.length === 0 ? (
            <div className="text-center py-16">
              <div className="bg-gray-50 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
                <Plus size={32} className="text-gray-400" />
              </div>
              <h4 className="text-xl font-semibold text-gray-700 mb-2">No portfolios yet</h4>
              <p className="text-gray-500 mb-6">Create your first portfolio to get started!</p>
              <button 
                onClick={onCreateNew}
                className="btn-primary"
              >
                Create Your First Portfolio
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {savedPortfolios.map((portfolio) => (
                <div key={portfolio.id} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-200 hover:border-primary-200">
                  <div className="mb-4">
                    <h4 className="font-bold text-lg mb-2 text-gray-800 line-clamp-1">{portfolio.name}</h4>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-gray-700">
                        {portfolio.data.hero.fullName || 'Unnamed Portfolio'}
                      </p>
                      <p className="text-sm text-gray-500">
                        {portfolio.data.hero.title || 'No title set'}
                      </p>
                      <p className="text-xs text-gray-400">
                        Last updated: {new Date(portfolio.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {portfolio.data.projects.length} Projects
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      {portfolio.data.skills.length} Skills
                    </span>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      {portfolio.data.experience.length} Jobs
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => {
                          onLoadPortfolio(portfolio.data);
                          onClose();
                        }}
                        className="flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 text-sm font-medium transition-colors"
                      >
                        <Eye size={14} /> Preview
                      </button>
                      <button
                        onClick={() => {
                          onLoadPortfolio(portfolio.data);
                          onClose();
                        }}
                        className="flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 text-sm font-medium transition-colors"
                      >
                        <Edit size={14} /> Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleRenamePortfolio(portfolio)}
                        className="px-3 py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 text-sm font-medium transition-colors"
                      >
                        Rename
                      </button>
                      <button
                        onClick={() => handleDeletePortfolio(portfolio.id)}
                        className="flex items-center justify-center gap-2 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 text-sm font-medium transition-colors"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Rename Modal */}
      {showNameModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">Rename Portfolio</h3>
              <p className="text-sm text-gray-600">Give your portfolio a memorable name</p>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter portfolio name..."
                value={portfolioName}
                onChange={(e) => setPortfolioName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && portfolioName.trim() && handleSaveRename()}
                autoFocus
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowNameModal(false);
                  setEditingPortfolio(null);
                  setPortfolioName('');
                }}
                className="btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveRename}
                className="btn-primary flex-1"
                disabled={!portfolioName.trim()}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}