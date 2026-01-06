import React, { useState, useEffect } from 'react';
import { User, UserRole } from './types';
import { Layout } from './components/Layout';
import { LandingPage } from './views/LandingPage';
import { FarmerPortal } from './views/FarmerPortal';
import { BuyerPortal } from './views/BuyerPortal';
import { Marketplace } from './views/Marketplace';
import { supabase } from './lib/supabase';

/**
 * AgroSource AI - Main Application Gatekeeper
 * Manages institutional auth states and session persistence
 * for the 2026 Nigerian AgTech ecosystem.
 */
const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'farmer' | 'buyer' | 'marketplace' | 'auth'>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState(false);
  const [session, setSession] = useState<any>(null);
  
  // Transaction State for the Procurement Queue (Buyer Side)
  const [transactions, setTransactions] = useState<any[]>(() => {
    const saved = localStorage.getItem('agrosource_transactions_v1');
    return saved ? JSON.parse(saved) : [
      { id: 'PROC-8829', vendor: 'Northern Soy Cooperative', amount: 85000000, tons: 64, verified: true, status: 'MFA_PENDING', crop: 'Soybeans' },
      { id: 'PROC-9102', vendor: 'Kano Grains Hub Cluster', amount: 142000000, tons: 120, verified: true, status: 'MFA_PENDING', crop: 'Maize' },
    ];
  });

  // Bid State for the Supply Queue (Farmer Side)
  const [bids, setBids] = useState<any[]>(() => {
    const saved = localStorage.getItem('agrosource_bids_v1');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('agrosource_transactions_v1', JSON.stringify(transactions));
    localStorage.setItem('agrosource_bids_v1', JSON.stringify(bids));
  }, [transactions, bids]);

  // 1️⃣ Auth State Management (The Gatekeeper System)
  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        syncProfile(session.user);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session?.user) {
          syncProfile(session.user);
        } else {
          setCurrentUser(null);
          if (['farmer', 'buyer'].includes(currentView)) {
            setCurrentView('landing');
          }
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const syncProfile = async (authData: any) => {
    const savedProfile = localStorage.getItem('agrosource_profile_v3');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setCurrentUser(profile);
      if (currentView === 'landing' || currentView === 'auth') {
        setCurrentView(profile.role === UserRole.FARMER ? 'farmer' : 'buyer');
      }
    } else if (authData.email === 'farmer@demo.ng' || authData.email === 'buyer@nestle.ng') {
      handleCompleteAuth({ email: authData.email, skipSupabase: true });
    }
  };

  const handleStartAuth = (role: 'FARMER' | 'CORPORATE_BUYER', mode: 'login' | 'register' = 'login') => {
    setPendingRole(role === 'FARMER' ? UserRole.FARMER : UserRole.CORPORATE_BUYER);
    setAuthMode(mode);
    setCurrentView('auth');
  };

  const handleCompleteAuth = async (details: any) => {
    setIsAuthenticating(true);
    try {
      setTimeout(() => {
        const isDemoFarmer = details.email === 'farmer@demo.ng';
        const isDemoBuyer = details.email === 'buyer@nestle.ng';
        const role = isDemoFarmer ? UserRole.FARMER : (isDemoBuyer ? UserRole.CORPORATE_BUYER : pendingRole!);

        const mockUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          name: isDemoFarmer ? 'Musa Ibrahim (Demo)' : (isDemoBuyer ? 'Procurement Lead (Nestlé)' : details.name || 'Agro Partner'),
          email: details.email,
          phone: details.phone || '08012345678',
          role: role,
          organization: isDemoBuyer ? 'Nestlé Nigeria PLC' : details.org,
          ninNumber: details.nin || '12345678901',
          rcNumber: details.rc || 'RC-998877',
          ninVerified: true,
          rcVerified: true,
          isMfaEnabled: role === UserRole.CORPORATE_BUYER,
          biometricActive: true,
          joinedAt: new Date()
        };
        
        setCurrentUser(mockUser);
        localStorage.setItem('agrosource_profile_v3', JSON.stringify(mockUser));
        setCurrentView(role === UserRole.FARMER ? 'farmer' : 'buyer');
        setIsAuthenticating(false);
      }, 1000);
    } catch (err: any) {
      alert(`Login Failed: ${err.message || "Please check your details or connection."}`);
      setIsAuthenticating(false);
    }
  };

  const handleLogout = async () => {
    setCurrentUser(null);
    localStorage.removeItem('agrosource_profile_v3');
    setCurrentView('landing');
  };

  const handleInitiateOrder = (listing: any) => {
    if (!currentUser || currentUser.role !== UserRole.CORPORATE_BUYER) {
      alert("Only Corporate Buyers can initiate institutional buy orders.");
      return;
    }

    const priceNumeric = parseFloat(listing.price.replace(/[^\d.]/g, '')) * 1000;
    const newTransaction = {
      id: `PROC-${Math.floor(1000 + Math.random() * 9000)}`,
      vendor: listing.location,
      amount: priceNumeric * parseInt(listing.qty),
      tons: parseInt(listing.qty),
      verified: listing.ninVerified,
      status: 'MFA_PENDING',
      crop: listing.crop,
      timestamp: new Date()
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setCurrentView('buyer');
  };

  const handleOnSubmitBid = (tender: any) => {
    if (!currentUser) {
      handleStartAuth('FARMER', 'login');
      return;
    }
    
    if (currentUser.role !== UserRole.FARMER) {
      alert("Institutional tenders are reserved for verified farm clusters. Please log in as a Farmer.");
      return;
    }

    const newBid = {
      id: `BID-${Math.floor(1000 + Math.random() * 9000)}`,
      tenderBuyer: tender.buyer,
      crop: tender.crop,
      requestedQty: tender.qty,
      status: 'UNDER_REVIEW',
      submittedAt: new Date()
    };

    setBids(prev => [newBid, ...prev]);
    setCurrentView('farmer');
    alert(`Institutional Bid for ${tender.crop} submitted to ${tender.buyer} procurement desk.`);
  };

  const handleReleaseFunds = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return <LandingPage onLogin={(role) => handleStartAuth(role, 'login')} onSubmitBid={handleOnSubmitBid} />;
      case 'auth':
        return renderAuth();
      case 'farmer':
        return <FarmerPortal bids={bids} />;
      case 'buyer':
        return <BuyerPortal transactions={transactions} onReleaseFunds={handleReleaseFunds} />;
      case 'marketplace':
        return <Marketplace onInitiateOrder={handleInitiateOrder} user={currentUser} />;
      default:
        return <LandingPage onLogin={(role) => handleStartAuth(role, 'login')} onSubmitBid={handleOnSubmitBid} />;
    }
  };

  const renderAuth = () => (
    <div className="min-h-[90vh] flex items-center justify-center bg-[#f8fafc] px-4 py-12">
      <div className="bg-white rounded-[3.5rem] p-12 max-w-xl w-full shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-10">
          <div className="bg-emerald-600 text-white w-20 h-20 rounded-[2.5rem] flex items-center justify-center mx-auto mb-6 text-3xl shadow-xl shadow-emerald-200">
            {pendingRole === UserRole.FARMER ? '🚜' : '🏢'}
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">
            {authMode === 'register' ? 'Join the Network' : 'Secure Sign-In'}
          </h2>
          <p className="text-gray-500 mt-3 text-lg font-medium">
            {pendingRole === UserRole.FARMER 
              ? 'Cluster Access for Verified Farmers' 
              : 'Institutional Procurement Gateway'}
          </p>
        </div>

        <div className="mb-8 p-6 bg-emerald-50 rounded-3xl border border-emerald-100">
          <p className="text-[10px] font-black bg-emerald-600 text-white px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-4">Quick Access</p>
          <div className="grid grid-cols-1 gap-3">
            <button 
              type="button"
              onClick={() => handleCompleteAuth({ email: 'farmer@demo.ng', password: 'password123' })}
              className="text-left p-4 bg-white rounded-2xl border border-emerald-200 hover:border-emerald-500 transition-all shadow-sm group"
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-gray-900">🚜 Farmer Account</span>
                <span className="text-[10px] font-bold text-emerald-600">CLICK TO TEST</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Email: farmer@demo.ng</p>
            </button>
            <button 
              type="button"
              onClick={() => handleCompleteAuth({ email: 'buyer@nestle.ng', password: 'password123' })}
              className="text-left p-4 bg-white rounded-2xl border border-emerald-200 hover:border-emerald-500 transition-all shadow-sm group"
            >
              <div className="flex justify-between items-center">
                <span className="text-sm font-black text-gray-900">🏢 Corporate Buyer</span>
                <span className="text-[10px] font-bold text-emerald-600">CLICK TO TEST</span>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Email: buyer@nestle.ng</p>
            </button>
          </div>
        </div>

        <form onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          handleCompleteAuth(Object.fromEntries(formData.entries()));
        }} className="space-y-6">
          {authMode === 'register' && (
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Primary Representative</label>
              <input name="name" required className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all font-medium" placeholder="Full legal name" />
            </div>
          )}

          <div className="grid grid-cols-1 gap-6">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Work Email Address</label>
              <input name="email" type="email" required className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all font-medium" placeholder="name@company.ng" />
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-2">Security Password</label>
              <input name="password" type="password" required className="w-full px-6 py-4 bg-gray-50 border-2 border-gray-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all font-medium" placeholder="••••••••" />
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              disabled={isAuthenticating}
              className="w-full bg-gray-900 text-white py-5 rounded-[2rem] font-black text-lg hover:bg-emerald-600 transition-all shadow-2xl disabled:opacity-50 flex items-center justify-center"
            >
              {isAuthenticating ? (
                <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              ) : authMode === 'register' ? 'Register Institutional Account' : 'Secure Vault Login'}
            </button>
            <button 
              type="button"
              onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
              className="w-full mt-6 text-gray-400 font-bold hover:text-emerald-600 transition-colors"
            >
              {authMode === 'login' ? "New member? Join the 2026 Cycle" : "Existing member? Sign In"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <Layout 
      user={currentUser} 
      onLogout={handleLogout} 
      onNavigate={setCurrentView}
      currentView={currentView}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
