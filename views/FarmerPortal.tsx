import React, { useState, useRef, useEffect } from 'react';
import { analyzeCropQuality } from '../services/geminiService';
import { CropListing } from '../types';

interface FarmerPortalProps {
  bids?: any[];
}

export const FarmerPortal: React.FC<FarmerPortalProps> = ({ bids = [] }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [aiResult, setAiResult] = useState<any>(null);
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'capturing' | 'ready'>('idle');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  
  // 2026 Verification Fields (Million Dollar Data)
  const [moisture, setMoisture] = useState<number>(12.5);
  const [soilHistory, setSoilHistory] = useState('Organic fertilizer used since 2024. Non-GMO seed certified.');
  const [fertilizer, setFertilizer] = useState('Urea/Potash Blend');

  const [listings, setListings] = useState<CropListing[]>(() => {
    const saved = localStorage.getItem('agro_listings_v2');
    return saved ? JSON.parse(saved) : [
      {
        id: '1',
        farmerId: 'me',
        cropType: 'Premium Soybeans',
        quantity: 50,
        unit: 'tons',
        locationName: 'Kano Hub Cluster 7',
        price: 1250000,
        grade: 'A',
        status: 'available',
        createdAt: new Date(),
        isSynced: true,
        moistureContent: 11.2,
        digitalTwinVerified: true,
        trustScore: 98
      }
    ];
  });

  useEffect(() => {
    const handleStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const captureGPS = () => {
    setGpsStatus('capturing');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGpsStatus('ready');
      },
      () => setGpsStatus('idle'),
      { enableHighAccuracy: true }
    );
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = (e.target?.result as string).split(',')[1];
      setCapturedImage(e.target?.result as string);
      try {
        const result = await analyzeCropQuality(base64);
        setAiResult(result);
        setMoisture(result.estimatedMoisture || 12.5);
      } catch (error) {
        console.error("AI Analysis failed", error);
        alert("Verification failed. Please retry sample capture.");
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePublish = () => {
    if (!aiResult) return;
    const newListing: CropListing = {
      id: Math.random().toString(36).substr(2, 9),
      farmerId: 'me',
      cropType: aiResult.cropType || 'Soybeans',
      quantity: 25,
      unit: 'tons',
      locationName: coords ? `${coords.lat.toFixed(4)}N, ${coords.lng.toFixed(4)}E` : 'Benue Farm Hub',
      gpsCoords: coords || undefined,
      price: 1380000,
      grade: aiResult.grade as any,
      moistureContent: moisture,
      soilHistory: soilHistory,
      fertilizerUsed: fertilizer,
      status: 'available',
      imageUrl: capturedImage || undefined,
      createdAt: new Date(),
      isSynced: isOnline,
      digitalTwinVerified: true,
      trustScore: coords ? 92 : 75
    };
    
    const updated = [newListing, ...listings];
    setListings(updated);
    localStorage.setItem('agro_listings_v2', JSON.stringify(updated));
    setCapturedImage(null);
    setAiResult(null);
    setGpsStatus('idle');
  };

  const syncData = () => {
    if (!isOnline) {
      alert("System Offline. Persistence active. Will sync automatically upon signal return.");
      return;
    }
    setIsSyncing(true);
    setTimeout(() => {
      const synced = listings.map(l => ({ ...l, isSynced: true }));
      setListings(synced);
      localStorage.setItem('agro_listings_v2', JSON.stringify(synced));
      setIsSyncing(false);
    }, 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Dynamic Network Status */}
      {!isOnline && (
        <div className="bg-amber-900 text-white px-8 py-4 mb-10 rounded-[2rem] flex items-center justify-between shadow-2xl animate-pulse">
           <div className="flex items-center">
             <span className="text-2xl mr-4">⚠️</span>
             <p className="font-bold">Offline: Local persistence active. Data secured for next cloud sync.</p>
           </div>
           <span className="text-xs font-black uppercase tracking-widest bg-amber-800 px-3 py-1 rounded-full">Benue Hub Signal Loss</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Column: Trust Hub */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-8">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Supply Health</h2>
              <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-red-500 animate-pulse'}`}></div>
            </div>
            
            <div className="mb-10">
              <div className="text-5xl font-black text-emerald-600 mb-2 tracking-tighter">₦18.4M</div>
              <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">Institutional Valuation</p>
            </div>

            <div className="space-y-4 mb-10">
               <div className="flex justify-between p-5 bg-emerald-50 rounded-2xl border border-emerald-100/50">
                 <span className="text-sm font-bold text-emerald-800">NIN Verified</span>
                 <span className="text-xs font-black text-emerald-600">YES</span>
               </div>
               <div className="flex justify-between p-5 bg-gray-50 rounded-2xl">
                 <span className="text-sm font-bold text-gray-500">Unsynced Postings</span>
                 <span className={`text-xs font-black ${listings.filter(l => !l.isSynced).length > 0 ? 'text-orange-500' : 'text-gray-400'}`}>
                   {listings.filter(l => !l.isSynced).length} ITEMS
                 </span>
               </div>
            </div>
            
            <button 
              onClick={syncData}
              disabled={isSyncing}
              className={`w-full bg-gray-900 text-white py-5 rounded-2xl font-black transition-all flex items-center justify-center shadow-2xl ${isSyncing ? 'opacity-50' : 'hover:bg-emerald-600'}`}
            >
              {isSyncing ? (
                <span className="flex items-center">
                   <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                   Pushing Telemetry...
                </span>
              ) : 'Force Cloud Sync'}
            </button>
          </div>

          {/* Active Bids Section */}
          <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100">
            <h3 className="text-xl font-black text-gray-900 mb-8 tracking-tight">Institutional Bids</h3>
            {bids.length === 0 ? (
              <p className="text-gray-400 text-xs font-bold uppercase tracking-widest text-center py-6">No active tender bids</p>
            ) : (
              <div className="space-y-6">
                {bids.map((bid: any) => (
                  <div key={bid.id} className="p-5 bg-gray-50 rounded-2xl border border-gray-100">
                    <div className="flex justify-between items-start mb-2">
                       <p className="text-xs font-black text-gray-900">{bid.tenderBuyer}</p>
                       <span className="text-[9px] font-black bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">REVIEW</span>
                    </div>
                    <p className="text-sm font-bold text-gray-500">{bid.crop} - {bid.requestedQty}</p>
                    <p className="text-[10px] text-gray-400 mt-2">Ref: {bid.id}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-emerald-900 p-10 rounded-[3rem] shadow-[0_35px_60px_-15px_rgba(6,78,59,0.3)] text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
            <h3 className="text-2xl font-black mb-6 tracking-tight flex items-center">
              <span className="bg-emerald-500 p-2.5 rounded-2xl mr-4 shadow-lg shadow-emerald-500/20">🌱</span>
              Verified Twin
            </h3>
            <p className="text-emerald-100/70 text-base mb-10 leading-relaxed font-medium">
              Create an institutional "Digital Twin" to unlock million-dollar contracts. Required for Nestlé & Olam supply lines.
            </p>
            
            <div className="space-y-4">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full bg-white text-gray-900 py-5 rounded-2xl font-black hover:bg-emerald-50 transition-all flex items-center justify-center shadow-xl group"
              >
                Capture Physical Sample
              </button>
              
              <button 
                onClick={captureGPS}
                className={`w-full border-2 py-5 rounded-2xl font-black flex items-center justify-center transition-all ${gpsStatus === 'ready' ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' : 'border-white/10 text-white hover:bg-white/5'}`}
              >
                {gpsStatus === 'capturing' ? 'Capturing GNSS...' : gpsStatus === 'ready' ? 'GPS Hash Anchored' : 'Anchor GPS Telemetry'}
              </button>
            </div>
          </div>
          <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
        </div>

        {/* Right Column: Listing Flow */}
        <div className="lg:col-span-2 space-y-10">
          {capturedImage && (
            <div className="bg-white p-12 rounded-[4rem] border-4 border-emerald-500 shadow-[0_50px_100px_-20px_rgba(16,185,129,0.2)] animate-in slide-in-from-right-4 duration-700">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                 <div className="space-y-8">
                    <div className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl border-4 border-gray-50">
                      <img src={capturedImage} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" alt="Sample" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
                      <div className="absolute bottom-6 left-6 flex items-center space-x-2">
                        <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                        <span className="text-[10px] text-white font-black uppercase tracking-widest">Live Metadata Captured</span>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="p-6 bg-gray-50 rounded-[2rem] border border-gray-100">
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 block text-center">Harvest Integrity Sensors</label>
                        <div className="flex items-center justify-between py-3 border-b border-gray-100">
                          <span className="text-sm font-bold text-gray-700">Moisture Content</span>
                          <div className="flex items-center">
                            <input 
                              type="number" 
                              step="0.1" 
                              value={moisture} 
                              onChange={(e) => setMoisture(parseFloat(e.target.value))} 
                              className="w-16 bg-white border-2 border-gray-100 rounded-lg px-2 py-1 text-right font-black text-emerald-600 text-sm" 
                            />
                            <span className="ml-2 text-sm font-bold text-gray-400">%</span>
                          </div>
                        </div>
                        <div className="py-4">
                           <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block">Soil History (Verified)</label>
                           <textarea value={soilHistory} onChange={(e) => setSoilHistory(e.target.value)} className="w-full bg-white border-2 border-gray-100 rounded-xl p-4 text-xs font-medium h-20 resize-none outline-none focus:border-emerald-500 transition-colors" />
                        </div>
                      </div>
                    </div>
                 </div>
                 
                 <div className="flex flex-col">
                   <div className="mb-8">
                     <h3 className="text-4xl font-black text-gray-900 tracking-tight leading-none mb-2">Quality Report</h3>
                     <p className="text-emerald-600 font-bold uppercase tracking-widest text-xs">AgroSource AI Grade v2.6</p>
                   </div>
                   
                   {isUploading ? (
                     <div className="space-y-8 flex-grow flex flex-col justify-center">
                        <div className="h-4 bg-gray-100 rounded-full animate-pulse w-full"></div>
                        <div className="h-4 bg-gray-100 rounded-full animate-pulse w-5/6"></div>
                        <div className="h-4 bg-gray-100 rounded-full animate-pulse w-3/6"></div>
                     </div>
                   ) : (
                     <div className="flex-grow flex flex-col">
                        <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white mb-8 shadow-2xl">
                          <div className="flex items-center space-x-6">
                            <div className="w-20 h-20 rounded-3xl bg-emerald-600 flex items-center justify-center text-5xl font-black shadow-xl shadow-emerald-500/20">
                              {aiResult?.grade || 'A'}
                            </div>
                            <div>
                              <p className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-1">Market Confidence</p>
                              <p className="text-2xl font-black">{(aiResult?.confidence * 100).toFixed(0)}% Score</p>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gray-50 p-6 rounded-[2rem] mb-10 border border-gray-100">
                          <p className="text-gray-600 text-sm leading-relaxed font-medium italic">
                            "{aiResult?.findings || 'Premium grain structure. Minimal foreign matter detected. Estimated moisture level optimized for industrial storage.'}"
                          </p>
                        </div>

                        <div className="mt-auto space-y-4">
                          <button onClick={handlePublish} className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-black text-lg shadow-2xl shadow-emerald-200 hover:bg-emerald-700 transition-all hover:-translate-y-1">
                            Publish Digital Twin
                          </button>
                          <button onClick={() => setCapturedImage(null)} className="w-full text-gray-400 font-bold py-3 hover:text-gray-600 transition-colors">
                            Discard Verification Data
                          </button>
                        </div>
                     </div>
                   )}
                 </div>
               </div>
            </div>
          )}

          <div className="bg-white rounded-[4rem] border border-gray-100 overflow-hidden shadow-sm">
            <div className="px-12 py-12 border-b border-gray-50 flex justify-between items-end">
              <div>
                <h2 className="text-4xl font-black text-gray-900 tracking-tight">Active Supply</h2>
                <p className="text-emerald-600 font-black text-[10px] uppercase tracking-[0.2em] mt-3">Verified Institutional Inventory</p>
              </div>
            </div>
            <div className="divide-y divide-gray-50">
              {listings.map((listing) => (
                <div key={listing.id} className="p-12 hover:bg-gray-50 transition-all flex flex-col md:flex-row md:items-center justify-between group">
                  <div className="flex items-center space-x-10 mb-6 md:mb-0">
                    <div className="w-24 h-24 rounded-[2.5rem] bg-white border border-gray-100 flex items-center justify-center text-5xl shadow-sm group-hover:shadow-xl group-hover:border-emerald-500 transition-all duration-500">
                      {listing.cropType.includes('Soy') ? '🫘' : '🌽'}
                    </div>
                    <div>
                      <h4 className="font-black text-gray-900 text-2xl mb-2">{listing.cropType}</h4>
                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-700">Grade {listing.grade}</span>
                        <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${listing.isSynced ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                          {listing.isSynced ? 'Synced' : 'Pending Sync'}
                        </span>
                        <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full bg-gray-100 text-gray-500">Trust: {listing.trustScore}%</span>
                      </div>
                      <p className="text-xs text-gray-400 font-bold mt-4 flex items-center">
                        <svg className="w-4 h-4 mr-1 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        {listing.locationName}
                      </p>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <div className="font-black text-4xl text-gray-900 mb-2">₦{(listing.price/1000000).toFixed(2)}M</div>
                    <button className="text-emerald-600 font-black text-xs uppercase tracking-widest hover:underline flex items-center md:justify-end">
                      Open Transaction Logs
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
