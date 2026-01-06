
import React, { useState } from 'react';
import { User, UserRole } from '../types';

const CROP_ICONS: Record<string, string> = {
  'Soybeans': '🫘',
  'Maize': '🌽',
  'Rice': '🌾',
  'Cassava': '🍠',
  'Sorghum': '🌾',
  'Cocoa': '🍫'
};

interface Listing {
  id: number;
  crop: string;
  qty: string;
  price: string;
  grade: string;
  location: string;
  certified: boolean;
  moisture: number;
  ninVerified: boolean;
  protein?: string;
  oilContent?: string;
  insurance?: string;
  hubId?: string;
}

interface MarketplaceProps {
  onInitiateOrder: (listing: Listing) => void;
  user: User | null;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ onInitiateOrder, user }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProcurement, setSelectedProcurement] = useState<Listing | null>(null);
  
  const listings: Listing[] = [
    { 
      id: 1, 
      crop: 'Soybeans', 
      qty: '400 Tons', 
      price: '₦1.2M/t', 
      grade: 'A', 
      location: 'Kano Cluster', 
      certified: true, 
      moisture: 11.5, 
      ninVerified: true,
      protein: '40.2%',
      oilContent: '19.5%',
      insurance: 'Leadway Assurance',
      hubId: 'KANO-7-B'
    },
    { id: 2, crop: 'Maize', qty: '1200 Tons', price: '₦850k/t', grade: 'B+', location: 'Kaduna Hub', certified: true, moisture: 13.2, ninVerified: true, insurance: 'Leadway Assurance', hubId: 'KAD-HUB-4' },
    { id: 3, crop: 'Rice', qty: '800 Tons', price: '₦950k/t', grade: 'A', location: 'Kebbi Farm', certified: true, moisture: 12.0, ninVerified: false, hubId: 'KEB-2' },
    { id: 4, crop: 'Cocoa', qty: '50 Tons', price: '₦4.5M/t', grade: 'A+', location: 'Ondo Cluster', certified: true, moisture: 6.8, ninVerified: true, insurance: 'AXA Mansard', hubId: 'ONDO-S-1' },
    { id: 5, crop: 'Sorghum', qty: '600 Tons', price: '₦720k/t', grade: 'B', location: 'Bauchi Hub', certified: false, moisture: 14.5, ninVerified: false, hubId: 'BAU-9' },
    { id: 6, crop: 'Cassava', qty: '2000 Tons', price: '₦350k/t', grade: 'A', location: 'Oyo Cluster', certified: true, moisture: 22.0, ninVerified: true, hubId: 'OYO-C-4' },
  ];

  const categories = ['All', 'Cereals', 'Legumes', 'Tubers', 'Cash Crops'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Procurement Dossier Modal */}
      {selectedProcurement && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/90 backdrop-blur-2xl p-4 overflow-y-auto">
          <div className="bg-white rounded-[4rem] max-w-4xl w-full shadow-2xl animate-in zoom-in duration-500 overflow-hidden border border-gray-100 my-8">
            <div className="bg-emerald-900 p-12 text-white relative">
              <button 
                onClick={() => setSelectedProcurement(null)}
                className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div>
                  <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 border border-emerald-500/20">
                    Institutional Procurement Dossier
                  </div>
                  <h2 className="text-6xl font-black tracking-tighter mb-2">{selectedProcurement.crop}</h2>
                  <p className="text-emerald-100/60 font-bold flex items-center">
                    <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full mr-3 shadow-[0_0_10px_rgba(52,211,153,0.5)]"></span>
                    Verified Harvest ID: {selectedProcurement.hubId}-{Math.floor(Math.random()*9000)+1000}
                  </p>
                </div>
                <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 backdrop-blur-xl text-center min-w-[200px]">
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 mb-2">Buy Price</p>
                  <p className="text-4xl font-black">{selectedProcurement.price}</p>
                  <p className="text-[10px] text-white/40 mt-1 uppercase">Volume: {selectedProcurement.qty}</p>
                </div>
              </div>
            </div>

            <div className="p-12 grid grid-cols-1 md:grid-cols-3 gap-12 bg-white">
              <div className="md:col-span-2 space-y-10">
                <section>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">AI Laboratory Analysis</h4>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                      <p className="text-xs font-bold text-gray-400 mb-1">Moisture Level</p>
                      <p className={`text-2xl font-black ${selectedProcurement.moisture < 13 ? 'text-emerald-600' : 'text-orange-500'}`}>{selectedProcurement.moisture}%</p>
                      <div className="w-full bg-gray-200 h-1.5 rounded-full mt-3 overflow-hidden">
                        <div className="bg-emerald-500 h-full" style={{ width: `${100 - selectedProcurement.moisture}%` }}></div>
                      </div>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                      <p className="text-xs font-bold text-gray-400 mb-1">Digital Grade</p>
                      <p className="text-2xl font-black text-gray-900">{selectedProcurement.grade}</p>
                      <p className="text-[10px] font-black text-emerald-600 mt-2 uppercase">Premium Quality</p>
                    </div>
                    {selectedProcurement.protein && (
                      <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                        <p className="text-xs font-bold text-gray-400 mb-1">Protein Content</p>
                        <p className="text-2xl font-black text-gray-900">{selectedProcurement.protein}</p>
                      </div>
                    )}
                    {selectedProcurement.oilContent && (
                      <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                        <p className="text-xs font-bold text-gray-400 mb-1">Oil Content</p>
                        <p className="text-2xl font-black text-gray-900">{selectedProcurement.oilContent}</p>
                      </div>
                    )}
                  </div>
                </section>

                <section>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Logistics & Escrow Data</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-6 bg-white border-2 border-gray-50 rounded-[2rem]">
                      <div className="flex items-center">
                        <div className="bg-emerald-100 p-3 rounded-xl mr-4 text-xl">🛡️</div>
                        <div>
                          <p className="font-bold text-gray-900">Escrow Security</p>
                          <p className="text-xs text-gray-400">Locked in CBN-licensed hub</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-black text-emerald-600 uppercase">Active</span>
                    </div>
                    <div className="flex items-center justify-between p-6 bg-white border-2 border-gray-50 rounded-[2rem]">
                      <div className="flex items-center">
                        <div className="bg-blue-100 p-3 rounded-xl mr-4 text-xl">🏗️</div>
                        <div>
                          <p className="font-bold text-gray-900">Pickup Location</p>
                          <p className="text-xs text-gray-400">{selectedProcurement.location} (ID: {selectedProcurement.hubId})</p>
                        </div>
                      </div>
                      <button className="text-[10px] font-black text-blue-600 uppercase hover:underline">View Map</button>
                    </div>
                  </div>
                </section>
              </div>

              <div className="space-y-8">
                <div className="bg-gray-50 rounded-[3rem] p-8 border border-gray-100">
                  <h5 className="text-xs font-black text-gray-900 uppercase tracking-widest mb-6">Security Checks</h5>
                  <ul className="space-y-4">
                    <li className="flex items-center text-sm font-bold text-gray-700">
                      <span className="text-emerald-500 mr-3 text-lg">✓</span> NIN Identity Verified
                    </li>
                    <li className="flex items-center text-sm font-bold text-gray-700">
                      <span className="text-emerald-500 mr-3 text-lg">✓</span> Farm GPS Anchored
                    </li>
                    <li className="flex items-center text-sm font-bold text-gray-700">
                      <span className="text-emerald-500 mr-3 text-lg">✓</span> Non-GMO Certified
                    </li>
                    <li className="flex items-center text-sm font-bold text-gray-700">
                      <span className={`${selectedProcurement.insurance ? 'text-emerald-500' : 'text-gray-300'} mr-3 text-lg`}>✓</span> 
                      {selectedProcurement.insurance ? `Insured by ${selectedProcurement.insurance}` : 'Uninsured Asset'}
                    </li>
                  </ul>
                </div>

                <button 
                  className="w-full bg-emerald-600 text-white py-6 rounded-[2.5rem] font-black text-lg hover:bg-emerald-500 transition-all shadow-2xl shadow-emerald-200"
                  onClick={() => {
                    onInitiateOrder(selectedProcurement);
                    setSelectedProcurement(null);
                  }}
                >
                  Initiate Buy Order
                </button>
                <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">Bank-Grade Transaction Protocol v2.6</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div>
          <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">Active Harvests</h1>
          <p className="text-gray-500 mt-3 text-lg">Cross-verified raw materials for institutional buyers.</p>
        </div>
        <div className="flex bg-white p-2 rounded-2xl border border-gray-100 shadow-sm overflow-x-auto max-w-full">
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeFilter === cat ? 'bg-emerald-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-900'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {listings.map(item => (
          <div key={item.id} className="bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl transition-all group flex flex-col hover:-translate-y-2 duration-300">
            <div className="h-56 bg-gray-50 relative flex items-center justify-center text-8xl group-hover:scale-110 transition-transform duration-500">
              {CROP_ICONS[item.crop] || '📦'}
              <div className="absolute top-6 left-6 flex flex-col space-y-2">
                {item.certified && (
                  <div className="bg-emerald-500 text-white text-[9px] font-black px-3 py-1.5 rounded-full flex items-center shadow-lg uppercase tracking-widest">
                    <svg className="w-3 h-3 mr-1.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Certified
                  </div>
                )}
                {item.ninVerified && (
                  <div className="bg-blue-600 text-white text-[9px] font-black px-3 py-1.5 rounded-full flex items-center shadow-lg uppercase tracking-widest">
                    NIN Verified
                  </div>
                )}
              </div>
              <div className="absolute bottom-4 right-6 bg-white/80 backdrop-blur px-3 py-1 rounded-xl text-xs font-bold text-gray-900 border border-white/20">
                GPS Verified Cluster
              </div>
            </div>
            
            <div className="p-8 flex-grow flex flex-col">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-black text-gray-900">{item.crop}</h3>
                  <p className="text-sm text-gray-400 mt-1 flex items-center">
                    <svg className="w-4 h-4 mr-1 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {item.location}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-emerald-600 leading-none">{item.price}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1">Per Ton</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100/50">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Moisture</p>
                  <p className={`text-lg font-black ${item.moisture < 13 ? 'text-emerald-600' : 'text-orange-500'}`}>{item.moisture}%</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100/50">
                  <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">AI Grade</p>
                  <p className="text-lg font-black text-gray-900">{item.grade}</p>
                </div>
              </div>

              <div className="mb-8">
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2">Available Volume</p>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-3/4 rounded-full"></div>
                </div>
                <p className="text-sm font-bold text-gray-900 mt-2">{item.qty}</p>
              </div>

              <button 
                onClick={() => setSelectedProcurement(item)}
                className="w-full mt-auto bg-gray-900 text-white py-5 rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center shadow-xl shadow-emerald-900/10"
              >
                Access Procurement Data
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
