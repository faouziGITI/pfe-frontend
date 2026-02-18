export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-4 flex justify-between items-center bg-white/5 backdrop-blur-lg border-b border-white/10">
      {/* Brand Logo */}
      <div className="text-2xl font-black text-green-500 tracking-tighter">
        NUTRI<span className="text-white">MARKET</span>
      </div>
      
      {/* Navigation Links (Hidden on small screens) */}
      <div className="hidden md:flex gap-8 text-xs font-black text-gray-300 uppercase tracking-widest">
        <a href="#" className="hover:text-white transition-colors">Market</a>
        <a href="#" className="hover:text-white transition-colors">Nutrition Plans</a>
        <a href="#" className="hover:text-white transition-colors">Community</a>
      </div>

      {/* Cart & Profile Area */}
      <div className="flex gap-6 items-center">
        <button className="text-white font-bold hover:text-green-500 transition-colors">
          🛒 <span className="ml-1 text-[10px] bg-green-500 px-1.5 py-0.5 rounded-full text-white">0</span>
        </button>
        <button className="bg-white/10 px-4 py-2 rounded-full text-[10px] font-black text-white hover:bg-white/20 transition-all">
          MY PROFILE
        </button>
      </div>
    </nav>
  );
}
