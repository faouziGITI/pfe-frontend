import { useState } from 'react';
import Aurora from './Aurora';
import Auth from './auth';
import Navbar from './navbar';
import Dashboard from './dashboard';

function App() {
  // This state tracks if the user has logged in
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <main className="relative w-full min-h-screen bg-black overflow-x-hidden">
      
      {/* 1. Permanent Aurora Background (Green themed) */}
      <div className="fixed inset-0 z-0">
        <Aurora 
          colorStops={["#22c55e", "#f1f0f5", "#166534"]} 
          blend={0.6} 
          amplitude={1.2} 
          speed={0.8} 
        />
      </div>

      {/* 2. Main Content Wrapper */}
      <div className="relative z-10 w-full min-h-screen">
        
        {/* Check if user is logged in */}
        {!isLoggedIn ? (
          
          // SHOW THIS IF NOT LOGGED IN
          <div className="h-screen flex items-center justify-center px-6">
            <Auth onLogin={() => setIsLoggedIn(true)} />
          </div>

        ) : (
          
          // SHOW THIS AFTER LOGIN
          <div className="pt-24 animate-in fade-in duration-1000">
            <Navbar />
            
            {/* Page Header */}
            <div className="max-w-7xl mx-auto mt-10 text-center">
              <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter uppercase">
                YOUR <span className="text-green-500">HEALTH HUB</span>
              </h1>
              <p className="text-gray-400 mt-4 text-xl font-medium max-w-2xl mx-auto">
                Track your progress, manage your nutrition, and reach your goals.
              </p>
              
              {/* This is the Health Hub logic from Dashboard.jsx */}
              <Dashboard />
            </div>

            {/* Simple Footer */}
            <footer className="mt-20 pb-10 text-center">
              <p className="text-gray-500 text-xs font-bold tracking-widest uppercase">
                © 2026 Nutri Market • Powered by React & Vite
              </p>
            </footer>
          </div>

        )}
      </div>

    </main>
  );
}

export default App;
