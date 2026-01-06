
import React from 'react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  onNavigate: (view: 'landing' | 'farmer' | 'buyer' | 'marketplace') => void;
  currentView: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, onNavigate, currentView }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-2">
              <button onClick={() => onNavigate('landing')} className="flex items-center">
                <div className="bg-emerald-600 p-1.5 rounded-lg mr-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <span className="text-xl font-bold text-gray-900 tracking-tight">AgroSource <span className="text-emerald-600">AI</span></span>
              </button>
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <button onClick={() => onNavigate('marketplace')} className={`text-sm font-medium ${currentView === 'marketplace' ? 'text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}>Marketplace</button>
              {user?.role === UserRole.FARMER && (
                <button onClick={() => onNavigate('farmer')} className={`text-sm font-medium ${currentView === 'farmer' ? 'text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}>Farmer Portal</button>
              )}
              {user?.role === UserRole.CORPORATE_BUYER && (
                <button onClick={() => onNavigate('buyer')} className={`text-sm font-medium ${currentView === 'buyer' ? 'text-emerald-600' : 'text-gray-500 hover:text-gray-900'}`}>Buyer Dashboard</button>
              )}
            </div>

            <div className="flex items-center space-x-4">
              {user && (
                <div className="flex items-center space-x-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-gray-900 leading-none">{user.name}</p>
                    <p className="text-xs text-gray-500 mt-1">{user.role === UserRole.FARMER ? 'Farmer' : 'Corporate Buyer'}</p>
                  </div>
                  <button 
                    onClick={onLogout}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <span className="text-2xl font-bold text-white tracking-tight">AgroSource <span className="text-emerald-500">AI</span></span>
              <p className="mt-4 text-gray-400 max-w-sm">
                Empowering Nigeria's food security through intelligent supply chains. Connecting 1 million+ farmers to corporate buyers by 2027.
              </p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Platform</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">How it works</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Marketplace</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Compliance</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-emerald-400 transition-colors">CBN Regulations</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Quality Standards</a></li>
                <li><a href="#" className="hover:text-emerald-400 transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-sm text-center">
            &copy; 2026 AgroSource AI Nigeria Ltd. Built for the future of AgTech.
          </div>
        </div>
      </footer>
    </div>
  );
};
