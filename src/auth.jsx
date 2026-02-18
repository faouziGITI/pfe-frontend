import { useState } from 'react';

export default function Auth({ onLogin }) {
  // 1. Toggles between the Login and Sign Up views
  const [isLogin, setIsLogin] = useState(true);

  // 2. This function runs when the user clicks "SIGN IN" or "CREATE ACCOUNT"
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the browser from refreshing
    onLogin();          // This sends a signal back to App.jsx to log in!
  };

  return (
    <div className="p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl w-full max-w-md">
      
      {/* Header Section */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-extrabold text-white tracking-tight">
          {isLogin ? 'Nutri Login' : 'Join the Market'}
        </h2>
        <p className="text-gray-300 mt-2 font-medium">
          {isLogin ? 'Access your health dashboard' : 'Start your nutrition journey'}
        </p>
      </div>

      {/* Form Section */}
      <form className="space-y-5" onSubmit={handleSubmit}>
        
        {/* Only show Full Name during Sign Up */}
        {!isLogin && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-green-400 uppercase ml-1">Full Name</label>
            <input 
              type="text" 
              required 
              className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 focus:ring-green-400 transition-all" 
              placeholder="Enter name" 
            />
          </div>
        )}
        
        <div className="space-y-1">
          <label className="text-xs font-bold text-green-400 uppercase ml-1">Email Address</label>
          <input 
            type="email" 
            required 
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 focus:ring-green-400 transition-all" 
            placeholder="name@email.com" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-green-400 uppercase ml-1">Password</label>
          <input 
            type="password" 
            required 
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 focus:ring-green-400 transition-all" 
            placeholder="••••••••" 
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-4 mt-4 bg-green-500 hover:bg-green-600 text-white font-black rounded-xl shadow-xl transition-all active:scale-95"
        >
          {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
        </button>
      </form>

      {/* Footer / Toggle Section */}
      <div className="mt-8 text-center">
        <button 
          type="button"
          onClick={() => setIsLogin(!isLogin)}
          className="text-sm font-semibold text-gray-300 hover:text-white underline decoration-green-500/50 underline-offset-4"
        >
          {isLogin ? "New to Nutri Market? Sign Up" : "Already a member? Log In"}
        </button>
      </div>

    </div>
  );
}
