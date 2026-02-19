import { useState } from 'react';
import Aurora from './Aurora';
import Auth from './Auth';
import Navbar from './Navbar';
import Dashboard from './dashboard';
import WelcomeScreen from './WelcomeScreen';
import NutritionPlanDetail from './NutritionPlanDetail';

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState('market'); // State to control the navbar tabs

  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0a] overflow-hidden">
      {showWelcome && <WelcomeScreen onComplete={() => setShowWelcome(false)} />}

      <div className={`transition-opacity duration-1000 ${showWelcome ? 'opacity-0' : 'opacity-100'}`}>
        <div className="fixed inset-0 z-0">
          <Aurora colorStops={["#22c55e", "#f1f0f5", "#166534"]} blend={0.6} amplitude={1.2} speed={0.8} />
        </div>

        <div className="relative z-10 w-full min-h-screen">
          {!isLoggedIn ? (
            <div className="h-screen flex items-center justify-center px-6">
              <Auth onLogin={() => setIsLoggedIn(true)} />
            </div>
          ) : (
            <div className="pt-24">
              <Navbar 
                activeTab={activeTab} 
                onTabChange={setActiveTab} 
                onLogout={() => setIsLoggedIn(false)} 
              />
              
              <div className="max-w-7xl mx-auto mt-10 text-center pb-20 px-4">
                {/* 1. MARKET / DASHBOARD VIEW */}
                {activeTab === 'market' && (
                  <div className="animate-fadeIn">
                    <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter uppercase mb-10">
                      YOUR <span className="text-green-500">HEALTH HUB</span>
                    </h1>
                    <Dashboard />
                  </div>
                )}

                {/* 2. NUTRITION PLANS VIEW (The interactive part) */}
                {activeTab === 'nutrition' && (
                  <div className="animate-fadeIn">
                    <NutritionPlanDetail />
                  </div>
                )}

                {/* 3. COMMUNITY VIEW (Placeholder) */}
                {activeTab === 'community' && (
                  <div className="h-96 flex items-center justify-center animate-fadeIn">
                    <h2 className="text-white text-3xl font-black italic opacity-20 uppercase tracking-widest">
                      Community Coming Soon
                    </h2>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
