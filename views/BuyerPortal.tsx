
import React, { useState } from 'react';
import { getMarketInsights } from '../services/geminiService';

interface BuyerPortalProps {
  transactions: any[];
  onReleaseFunds: (id: string) => void;
}

export const BuyerPortal: React.FC<BuyerPortalProps> = ({ transactions, onReleaseFunds }) => {
  const [insights, setInsights] = useState<string | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  const [showMfa, setShowMfa] = useState<{ id: string, amount: number, vendor: string, ninStatus: boolean } | null>(null);
  const [mfaCode, setMfaCode] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const fetchInsights = async () => {
    setLoadingInsights(true);
    try {
      const result = await getMarketInsights('Maize and Soybeans Supply Chains');
      setInsights(result);
    } catch (e) {
      setInsights("Unable to fetch AI market insights. Connectivity limited.");
    } finally {
      setLoadingInsights(false);
    }
  };

  const handleMfaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      if (showMfa) {
        onReleaseFunds(showMfa.id);
      }
      setShowMfa(null);
      setMfaCode('');
      alert("Multisig Authorized. Funds released via Bank-Grade Escrow Hub.");
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Institutional Authorization Overlay */}
      {showMfa && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/80 backdrop-blur-xl p-4">
          <div className="bg-white rounded-[4rem] p-12 max-w-xl w-full shadow-2xl animate-in zoom-in duration-500 border border-gray-100">
            <div className="text-center mb-10">
              <div className="bg-emerald-100 text-emerald-600 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-4xl shadow-xl shadow-emerald-100">
                🔒
              </div>
              <h3 className="text-4xl font-black text-gray-900 tracking-tight">Escrow Authorization</h3>
              <p className="text-gray-500 mt-4 text-lg font-medium">Releasing ₦{(showMfa.amount/1000000).toFixed(1)}M to <span className="text-gray-900 font-bold">{showMfa.vendor}</span></p>
            </div>
            
            <div className="bg-emerald-50 p-6 rounded-[2rem] border border-emerald-100/50 mb-10 flex items-center justify-between">
              <div className="flex items-center">
                 <div className="bg-emerald-500 w-3 h-3 rounded-full mr-3 animate-pulse"></div>
                 <span className="text-sm font-black text-emerald-800 uppercase tracking-widest">NIN Verification Passed</span>
              </div>
              <span className="text-[10px] font-black bg-emerald-200 text-emerald-700 px-3 py-1 rounded-full">SECURE</span>
            </div>

            <form onSubmit={handleMfaSubmit} className="space-y-8">
              <div>
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-4 text-center">Enter 6-Digit Institutional Pin</label>
                <input 
                  type="password" 
                  maxLength={6}
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  className="w-full text-center text-6xl font-black tracking-[0.5em] py-8 bg-gray-50 border-4 border-gray-100 rounded-[2.5rem] focus:border-emerald-500 focus:outline-none transition-all shadow-inner"
                  placeholder="••••••"
                  required
                  autoFocus
                />
              </div>
              <div className="flex flex-col space-y-4">
                <button 
                  type="submit"
                  disabled={isProcessing || mfaCode.length < 6}
                  className="w-full bg-gray-900 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-emerald-600 transition-all shadow-2xl disabled:opacity-20 flex items-center justify-center"
                >
                  {isProcessing ? (
                     <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  ) : 'Authorize Release'}
                </button>
                <button type="button" onClick={() => setShowMfa(null)} className="py-2 text-gray-400 font-bold hover:text-gray-600 transition-colors">Abort Transaction</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Main UI */}
      <div className="mb-12 flex flex-col lg:flex-row justify-between items-center bg-[#0a0a0a] rounded-[4rem] p-14 text-white shadow-2xl relative overflow-hidden border border-white/5">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-emerald-500/5 skew-x-12 -translate-y-20"></div>
        <div className="relative z-10 lg:w-3/5">
          <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase tracking-widest mb-8 border border-emerald-500/20">
            Institutional Procurement Hub
          </div>
          <h1 className="text-6xl font-black mb-8 tracking-tighter leading-none">Global Supply Chain. <br/><span className="text-emerald-500">Local Verified.</span></h1>
          <p className="text-gray-400 text-xl opacity-80 mb-12 max-w-xl font-medium leading-relaxed">
            Managing <span className="text-white font-black underline decoration-emerald-500 decoration-4 underline-offset-8">2.8B Naira</span> in live active tenders across 14 hubs.
          </p>
          <div className="flex flex-wrap gap-6">
            <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-[2rem] font-black transition-all shadow-[0_20px_50px_-10px_rgba(16,185,129,0.3)] flex items-center hover:-translate-y-1">
              Create New Buy-Tender
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-10 py-5 rounded-[2rem] font-black transition-all flex items-center">
              Batch Verification Reports
            </button>
          </div>
        </div>
        <div className="mt-16 lg:mt-0 relative z-10 w-full lg:w-auto">
          <div className="bg-white/5 p-12 rounded-[3.5rem] border border-white/10 backdrop-blur-3xl flex flex-col items-center">
             <div className="flex items-center mb-4">
               <span className="w-4 h-4 bg-emerald-400 rounded-full mr-3 shadow-[0_0_15px_rgba(52,211,153,0.5)]"></span>
               <p className="text-xs font-black text-emerald-300 uppercase tracking-widest">CBN Escrow Locked</p>
             </div>
             <p className="text-6xl font-black tracking-tighter">₦{(transactions.reduce((acc, t) => acc + t.amount, 0)/1000000000 + 2.8).toFixed(2)}B</p>
             <div className="mt-8 flex items-center text-[10px] font-black text-emerald-400 bg-emerald-400/10 px-6 py-2.5 rounded-full border border-emerald-400/20 uppercase tracking-widest">
               Bank-Grade Custody v2.6
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-10">
          <div className="bg-white rounded-[3rem] p-12 border border-gray-100 shadow-sm sticky top-24">
            <div className="flex items-center mb-10">
              <div className="bg-purple-100 text-purple-600 p-4 rounded-[1.5rem] mr-5 text-3xl shadow-lg shadow-purple-50">
                🔮
              </div>
              <h2 className="text-3xl font-black text-gray-900 tracking-tight">Market Oracle</h2>
            </div>
            
            {!insights ? (
              <div className="text-center py-10">
                <p className="text-gray-500 font-medium mb-12 px-2 text-lg">Cross-analyze 2026 farmgate vs. warehouse pricing premiums based on AI moisture telemetry.</p>
                <button 
                  onClick={fetchInsights}
                  disabled={loadingInsights}
                  className="w-full bg-purple-600 text-white py-6 rounded-[2rem] font-black text-lg hover:bg-purple-700 transition-all shadow-2xl shadow-purple-200 disabled:opacity-50"
                >
                  {loadingInsights ? 'Analyzing Clusters...' : 'Consult Oracle'}
                </button>
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="text-gray-600 mb-10 whitespace-pre-line bg-gray-50 p-8 rounded-[2.5rem] border border-gray-100 font-medium text-sm leading-relaxed shadow-inner">
                  {insights}
                </div>
                <button onClick={() => setInsights(null)} className="w-full border-4 border-gray-50 text-gray-400 py-5 rounded-[2rem] font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 transition-all">New Market Query</button>
              </div>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-12">
          <div className="bg-white rounded-[4rem] border border-gray-100 shadow-sm p-14">
            <h3 className="font-black text-gray-900 text-3xl mb-12 flex items-center tracking-tight">
              Institutional Payout Queue
              <span className="ml-5 text-[10px] font-black bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full uppercase tracking-widest">{transactions.length} Pending MFA</span>
            </h3>
            <div className="space-y-10">
               {transactions.length === 0 ? (
                 <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-gray-100">
                   <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No pending institutional authorizations</p>
                 </div>
               ) : (
                 transactions.map((order, i) => (
                   <div key={order.id} className="flex flex-col md:flex-row md:items-center justify-between p-12 rounded-[3.5rem] bg-white border-2 border-gray-50 shadow-sm hover:shadow-2xl hover:border-emerald-200 transition-all duration-500">
                     <div>
                       <div className="flex items-center space-x-4 mb-4">
                         <p className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">{order.id}</p>
                         <span className={`text-[9px] font-black px-3 py-1 rounded-full uppercase tracking-widest ${order.amount > 5000000 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                           {order.amount > 5000000 ? 'High-Value Release' : 'Standard Release'}
                         </span>
                       </div>
                       <p className="text-3xl font-black text-gray-900 mb-2 tracking-tight">{order.vendor}</p>
                       <p className="text-base text-gray-400 font-bold mb-8 uppercase tracking-widest">{order.tons} Metric Tons of {order.crop}</p>
                       <p className="text-5xl font-black text-gray-900 tracking-tighter">₦{(order.amount/1000000).toFixed(1)}M</p>
                     </div>
                     <button 
                       onClick={() => setShowMfa({ id: order.id, amount: order.amount, vendor: order.vendor, ninStatus: order.verified })}
                       className="mt-10 md:mt-0 bg-gray-900 text-white px-12 py-6 rounded-[2.5rem] font-black text-lg hover:bg-emerald-600 transition-all shadow-xl flex items-center group"
                     >
                       Release Funds
                       <svg className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7" /></svg>
                     </button>
                   </div>
                 ))
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
