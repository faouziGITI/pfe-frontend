import { useState } from 'react';

export default function Dashboard() {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(175);
  const [water, setWater] = useState(0);

  // BMI Formula: weight (kg) / [height (m)]^2
  const bmi = (weight / ((height / 100) ** 2)).toFixed(1);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-8 py-10 max-w-6xl mx-auto">
      
      {/* BMI Calculator Card */}
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl">
        <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tighter">Nutrition Calculator</h3>
        
        <div className="space-y-6">
          <div>
            <label className="text-xs font-bold text-green-400 uppercase">Weight (kg): {weight}</label>
            <input type="range" min="40" max="150" value={weight} onChange={(e) => setWeight(e.target.value)} className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-green-500 mt-2" />
          </div>
          
          <div>
            <label className="text-xs font-bold text-green-400 uppercase">Height (cm): {height}</label>
            <input type="range" min="140" max="210" value={height} onChange={(e) => setHeight(e.target.value)} className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-green-500 mt-2" />
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <span className="text-sm text-gray-400 font-bold uppercase">Your Current BMI</span>
            <div className="text-6xl font-black text-white mt-2">{bmi}</div>
            <p className="text-green-400 font-bold mt-2">
              {bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy Weight' : 'Overweight'}
            </p>
          </div>
        </div>
      </div>

      {/* Water Intake Tracker Card */}
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl flex flex-col items-center justify-between">
        <div className="text-center w-full">
          <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Hydration Goal</h3>
          <p className="text-gray-400 text-sm font-medium">Daily Target: 8 Glasses</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 my-8">
          {[...Array(8)].map((_, i) => (
            <div 
              key={i} 
              className={`w-12 h-16 rounded-lg border-2 transition-all duration-500 flex items-center justify-center text-2xl
                ${i < water ? 'bg-blue-500 border-blue-400 shadow-lg shadow-blue-500/50 scale-110' : 'border-white/20 text-white/20'}`}
            >
              💧
            </div>
          ))}
        </div>

        <button 
          onClick={() => setWater(prev => Math.min(prev + 1, 8))}
          className="w-full py-4 bg-blue-500 hover:bg-blue-600 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-500/20 active:scale-95"
        >
          {water < 8 ? 'DRINK A GLASS' : 'GOAL REACHED! 🎉'}
        </button>
      </div>

    </div>
  );
}
