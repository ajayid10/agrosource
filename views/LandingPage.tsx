import React from 'react';
import { SavingsCalculator } from '../components/SavingsCalculator';

interface LandingPageProps {
  onLogin: (role: 'FARMER' | 'CORPORATE_BUYER') => void;
  onSubmitBid: (tender: any) => void;
}

/**
 * Landing Page - The Conversion Engine
 * Selling "Certainty and Savings" to the 2026 Nigerian Market.
 */
export const LandingPage: React.FC<LandingPageProps> = ({ onLogin, onSubmitBid }) => {
  const tenders = [
    { buyer: 'Nestlé Nigeria', crop: 'Non-GMO Soybeans', qty: '4,500 Tons', deadline: 'Oct 2026', status: 'OPEN' },
    { buyer: 'Olam Grains', crop: 'Yellow Maize (Hub 4)', qty: '12,000 Tons', deadline: 'Sept 2026', status: 'URGENT' },
    { buyer: 'Unilever Hub', crop: 'Palm Oil (Certified)', qty: '2,800 Tons', deadline: 'Dec 2026', status: 'OPEN' }
  ];

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 md:pt-40 md:pb-56 bg-white">
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-emerald-50 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-blue-50 rounded-full blur-3xl opacity-40"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-black uppercase tracking-widest mb-10 border border-emerald-200">
            <span className="mr-2">✨</span> Nigeria’s 2026 Harvest Cycle
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-gray-900 tracking-tighter leading-[0.9] mb-8">
            Procure Raw Materials at <span className="text-emerald-600">20% Less.</span><br className="hidden md:block" />
            Directly from the Source.
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-500 max-w-4xl mx-auto mb-14 leading-relaxed font-medium">
            Nigeria’s first AI-powered procurement platform connecting FMCGs to verified farm clusters. 
            <span className="text-gray-900 font-bold"> Eliminate middlemen, ensure institutional quality, and secure your supply chain.</span>
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => onLogin('CORPORATE_BUYER')}
              className="px-12 py-6 bg-gray-900 text-white rounded-[2rem] font-black text-lg hover:bg-emerald-600 transition-all transform hover:-translate-y-1 shadow-2xl"
            >
              Get a Corporate Demo
            </button>
            <button 
              onClick={() => onLogin('FARMER')}
              className="px-12 py-6 bg-emerald-600 text-white rounded-[2rem] font-black text-lg hover:bg-emerald-700 transition-all transform hover:-translate-y-1 shadow-2xl shadow-emerald-200"
            >
              Join as a Supplier
            </button>
          </div>

          {/* Quick Demo Hint */}
          <div className="mt-8 flex items-center justify-center space-x-4">
             <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Try Demo:</span>
             <span className="text-[10px] font-bold text-gray-500">farmer@demo.ng</span>
             <span className="text-gray-300">|</span>
             <span className="text-[10px] font-bold text-gray-500">buyer@nestle.ng</span>
          </div>

          <div className="mt-28 flex flex-wrap justify-center gap-10 md:gap-20 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
             <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Nestle_logo.svg" alt="Nestle" className="h-6 md:h-8" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/Unilever.svg" alt="Unilever" className="h-8 md:h-10" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/0/06/Dangote_Group_Logo.png" alt="Dangote" className="h-6 md:h-8" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/4/4b/Olam_International_Logo.svg" alt="Olam" className="h-6 md:h-8" />
          </div>
        </div>
      </section>

      {/* Trust Layer / Middleman Calculator */}
      <section className="bg-gray-50 py-32 border-y border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-5xl font-black text-gray-900 mb-8 tracking-tight leading-none">Institutional Trust for the Nigerian Market.</h2>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                Traditional supply chains in Nigeria lose billions to fragmented middleman layers. 
                AgroSource AI provides the <span className="text-emerald-600 font-bold">Verification Infrastructure</span> necessary for million-dollar transactions.
              </p>
              
              <div className="space-y-8">
                {[
                  { title: 'Verified Farm Clusters', desc: 'NIN-validated smallholders aggregated into cooperative hubs.', icon: '🏗️' },
                  { title: 'Edge AI Quality Control', desc: 'Moisture and grade verification at the point of origin.', icon: '🛡️' },
                  { title: 'Transparent Tenders', desc: 'Real-time visibility into FMCG demand and farmgate pricing.', icon: '📊' }
                ].map((item, i) => (
                  <div key={i} className="flex items-start">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-2xl mr-6 border border-gray-100">{item.icon}</div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h4>
                      <p className="text-gray-500 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-[3rem] blur-2xl"></div>
              <SavingsCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Real-time Tenders Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-5xl font-black text-gray-900 tracking-tight leading-none mb-4">Active Procurement Tenders</h2>
              <p className="text-lg text-gray-500 font-medium">Verified demand from Nigeria’s largest FMCGs.</p>
            </div>
            <button className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-black text-sm hover:bg-emerald-600 transition-all">Explore Marketplace</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tenders.map((tender, i) => (
              <div key={i} className="bg-white border-2 border-gray-100 p-8 rounded-[2.5rem] hover:border-emerald-500 transition-all group shadow-sm hover:shadow-xl">
                <div className="flex justify-between items-start mb-6">
                  <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{tender.buyer}</p>
                  <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${tender.status === 'URGENT' ? 'bg-orange-100 text-orange-600' : 'bg-emerald-100 text-emerald-700'}`}>
                    {tender.status}
                  </span>
                </div>
                <h4 className="text-2xl font-black text-gray-900 mb-4">{tender.crop}</h4>
                <div className="flex justify-between items-center text-sm font-bold text-gray-500 mb-8">
                  <span>Volume: <span className="text-gray-900">{tender.qty}</span></span>
                  <span>Closing: <span className="text-gray-900">{tender.deadline}</span></span>
                </div>
                <button 
                  onClick={() => onSubmitBid(tender)}
                  className="w-full bg-gray-50 text-gray-900 py-4 rounded-2xl font-black group-hover:bg-emerald-600 group-hover:text-white transition-all"
                >
                  Submit Supply Bid
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-32 bg-[#0a0a0a] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 skew-x-12"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter leading-none">Bridge the Gap from Farm to Factory.</h2>
          <p className="text-xl text-gray-400 mb-14 leading-relaxed font-medium">
            Join the network powering Nigeria’s food security. Verified, direct, and institutional-ready.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-6">
            <button 
              onClick={() => onLogin('CORPORATE_BUYER')}
              className="px-12 py-6 bg-emerald-600 text-white rounded-[2rem] font-black text-lg hover:bg-emerald-500 transition-all shadow-2xl shadow-emerald-600/20"
            >
              Start Corporate Sourcing
            </button>
            <button 
              onClick={() => onLogin('FARMER')}
              className="px-12 py-6 bg-white/10 border border-white/20 text-white rounded-[2rem] font-black text-lg hover:bg-white/20 transition-all"
            >
              Onboard Your Farm Cluster
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
