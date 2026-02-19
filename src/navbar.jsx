export default function Navbar({ onLogout, activeTab, onTabChange }) {
  const tabs = [
    { id: 'market', label: 'Market' },
    { id: 'nutrition', label: 'Nutrition Plans' },
    { id: 'community', label: 'Community' }
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('market')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-700 flex items-center justify-center text-black font-black text-xl shadow-lg shadow-green-500/40">
            N
          </div>
          <div className="hidden sm:block">
            <h2 className="text-white font-black text-sm uppercase tracking-widest leading-none">Nutri Market</h2>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">Professional Performance</span>
          </div>
        </div>

        {/* Original Navigation Tabs */}
        <nav className="flex items-center gap-2 md:gap-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`text-sm font-bold transition-all px-4 py-2 rounded-xl ${
                activeTab === tab.id 
                ? 'text-green-400 bg-white/5 shadow-sm' 
                : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <button 
          onClick={onLogout}
          className="px-5 py-2 rounded-full text-xs font-black bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all active:scale-95"
        >
          LOGOUT
        </button>
      </div>
    </header>
  );
}
