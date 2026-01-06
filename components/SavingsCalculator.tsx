
import React, { useState } from 'react';

export const SavingsCalculator: React.FC = () => {
  const [procurementVolume, setProcurementVolume] = useState(100); // Tons
  const [middlemanCut, setMiddlemanCut] = useState(25); // Percentage

  const totalCost = procurementVolume * 1200000; // Base price approx 1.2M Naira per ton for soy
  const traditionalCost = totalCost * (1 + middlemanCut / 100);
  const agroSourceCost = totalCost * 1.05; // 5% flat fee
  const savings = traditionalCost - agroSourceCost;

  return (
    <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl max-w-2xl mx-auto">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
        <span className="bg-emerald-100 text-emerald-600 p-2 rounded-lg mr-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </span>
        Middleman Loss Calculator
      </h3>

      <div className="space-y-8">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex justify-between">
            Monthly Procurement Volume <span>{procurementVolume} Tons</span>
          </label>
          <input 
            type="range" 
            min="10" 
            max="1000" 
            value={procurementVolume} 
            onChange={(e) => setProcurementVolume(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2 flex justify-between">
            Traditional Middleman Margin <span>{middlemanCut}%</span>
          </label>
          <input 
            type="range" 
            min="5" 
            max="50" 
            value={middlemanCut} 
            onChange={(e) => setMiddlemanCut(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
          />
        </div>

        <div className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-emerald-700 text-sm font-semibold uppercase tracking-wider">Estimated Annual Savings</p>
              <p className="text-4xl font-extrabold text-emerald-900 mt-1">
                ₦{(savings * 12 / 1000000).toFixed(1)}M
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-emerald-600 font-medium">ROI within 3 months</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
