import { useState } from 'react';

// List of temporary email domains to block
const TEMP_DOMAINS = [
  'mailinator.com', 'guerrillamail.com', '10minutemail.com', 'tempmail.org',
  'throwawaymail.com', 'yopmail.com', 'sharklasers.com', 'getnada.com',
  'maildrop.cc', 'fakeinbox.com', 'tempmail.net', 'dispostable.com',
  'mail-temporary.com', 'temp-mail.org', 'guerrillamail.net'
];

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. EXTRACT DOMAIN
    const emailDomain = email.split('@')[1]?.toLowerCase();

    // 2. CHECK FOR TEMP EMAIL
    if (TEMP_DOMAINS.includes(emailDomain)) {
      alert('❌ Please use a real email address. Temporary mail services are not allowed.');
      return; // Stop here! Do not log in.
    }

    // 3. IF VALID, PROCEED
    console.log(`✅ Valid email: ${email}`);
    // Here you would eventually call your backend API
    // For now, we simulate a successful login:
    onLogin({ name: fullName || 'User', email }); 
  };

  return (
    <div className="p-8 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl w-full max-w-md">
      
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-extrabold text-white tracking-tight">
          {isLogin ? 'Nutri Login' : 'Join the Market'}
        </h2>
        <p className="text-gray-300 mt-2 font-medium">
          {isLogin ? 'Access your health dashboard' : 'Start your nutrition journey'}
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={handleSubmit}>
        
        {!isLogin && (
          <div className="space-y-1">
            <label className="text-xs font-bold text-green-400 uppercase ml-1">Full Name</label>
            <input 
              type="text" 
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:ring-2 focus:ring-green-400 transition-all" 
            placeholder="name@email.com" 
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-green-400 uppercase ml-1">Password</label>
          <input 
            type="password" 
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

      {/* Toggle Button */}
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
