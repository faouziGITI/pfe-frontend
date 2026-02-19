import { useState } from 'react';

export default function NutritionPlanDetail() {
  const [goal, setGoal] = useState('lose'); 
  const [openFaq, setOpenFaq] = useState(null);
  
  // BMI Calculator State
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e) => {
    e.preventDefault();
    if (weight && height) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);
      
      if (bmiValue < 18.5) setStatus('Underweight');
      else if (bmiValue < 25) setStatus('Healthy Weight');
      else if (bmiValue < 30) setStatus('Overweight');
      else setStatus('Obese');
    }
  };

  const goalData = {
    build: { 
      title: "Muscle Building Plan", 
      desc: "Designed for a calorie surplus to fuel hypertrophy and strength gains.",
      calories: "2,600 - 3,000", 
      focus: "High Protein & Surplus" 
    },
    lose: { 
      title: "Fat Loss Strategy", 
      desc: "A structured deficit plan to burn fat while preserving lean muscle mass.",
      calories: "1,700 - 2,100", 
      focus: "Deficit & Retention" 
    },
    gain: { 
      title: "Healthy Weight Gain", 
      desc: "High-density nutrient focus for those struggling to reach a healthy weight.",
      calories: "2,800+", 
      focus: "Density & Fats" 
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fadeIn text-left">
      
      {/* 1. BMI CALCULATOR SECTION (TOP) */}
      <section className="mb-20 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-2xl shadow-2xl">
        <div className="text-center mb-10">
          <h2 className="text-white text-3xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            HEALTH <span className="text-green-500">ANALYSIS</span>
          </h2>
          <p className="text-gray-400">Calculate your BMI to find the perfect plan for your body type.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Form */}
          <form onSubmit={calculateBMI} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-green-400 uppercase tracking-widest ml-1">Weight (kg)</label>
                <input 
                  type="number" placeholder="70" required
                  value={weight} onChange={(e) => setWeight(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-green-400 uppercase tracking-widest ml-1">Height (cm)</label>
                <input 
                  type="number" placeholder="175" required
                  value={height} onChange={(e) => setHeight(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-white outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
              </div>
            </div>
            <button type="submit" className="w-full py-4 bg-green-500 text-black font-black rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-green-500/20">
              CALCULATE MY BMI
            </button>
          </form>

          {/* Result Display */}
          <div className="flex flex-col items-center justify-center border-l border-white/5 pl-0 lg:pl-12">
            {bmi ? (
              <div className="text-center animate-fadeIn">
                <span className="text-gray-400 uppercase font-black text-xs tracking-[0.3em]">Your BMI Result</span>
                <div className="text-7xl md:text-8xl font-black text-white my-2">{bmi}</div>
                <div className={`text-xl font-black uppercase tracking-tighter ${status === 'Healthy Weight' ? 'text-green-400' : 'text-amber-400'}`}>
                  {status}
                </div>
                <p className="text-gray-500 text-sm mt-4 max-w-xs">
                  {status === 'Underweight' ? 'We recommend the "Gain Weight" plan below.' : 
                   status === 'Healthy Weight' ? 'Excellent! We recommend "Build Muscle".' : 
                   'The "Lose Weight" plan is likely your best starting point.'}
                </p>
              </div>
            ) : (
              <div className="text-center opacity-20">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-white font-bold uppercase tracking-widest">Awaiting Data</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 2. PLAN SELECTION (MIDDLE) */}
      <div className="mb-12 text-center pt-10">
        <h2 className="text-white text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6">
          SELECT YOUR <span className="text-green-500">PATH</span>
        </h2>
        
        <div className="flex flex-wrap justify-center gap-3">
          {['build', 'lose', 'gain'].map((g) => (
            <button
              key={g}
              onClick={() => setGoal(g)}
              className={`px-8 py-3 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all border ${
                goal === g 
                ? 'bg-green-500 text-black border-green-500 shadow-xl shadow-green-500/30 scale-105' 
                : 'bg-white/5 text-gray-400 border-white/10 hover:bg-white/10'
              }`}
            >
              {g === 'build' ? 'Build Muscle' : g === 'lose' ? 'Lose Weight' : 'Gain Weight'}
            </button>
          ))}
        </div>
      </div>

      {/* 3. DYNAMIC PLAN CONTENT (BOTTOM) */}
      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-2xl shadow-2xl mb-20">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-10">
          <div>
            <h3 className="text-4xl font-black text-white mb-2 uppercase italic tracking-tighter">{goalData[goal].title}</h3>
            <p className="text-gray-400 max-w-lg">{goalData[goal].desc}</p>
          </div>
          <div className="flex gap-4">
             <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-center min-w-[120px]">
               <p className="text-[10px] font-black text-green-400 uppercase tracking-widest">Calories</p>
               <p className="text-white font-bold">{goalData[goal].calories} kcal</p>
             </div>
             <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-center min-w-[120px]">
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Focus</p>
               <p className="text-white font-bold">{goalData[goal].focus}</p>
             </div>
          </div>
        </div>

        {/* Example Details */}
        <div className="border-t border-white/5 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-white font-black uppercase text-xs tracking-widest mb-4">Sample Strategy</h4>
              <p className="text-gray-400 text-sm">
                {goal === 'build' ? 'Focus on compound movements and a 300kcal surplus.' : 
                 goal === 'lose' ? 'Prioritize high fiber intake and a 500kcal deficit.' : 
                 'Focus on liquid calories and frequent, nutrient-dense meals.'}
              </p>
           </div>
           <div className="p-6 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-white font-black uppercase text-xs tracking-widest mb-4">Daily Tip</h4>
              <p className="text-gray-400 text-sm">
                Always ensure you are getting at least 7-8 hours of sleep to support recovery and hormones.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
}
