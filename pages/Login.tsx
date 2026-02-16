
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, SubscriptionTier } from '../types';

interface LoginProps {
  setUser: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ setUser }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check for admin keyword for demo purposes
    const tier = email.includes('admin') ? SubscriptionTier.ADMIN : SubscriptionTier.FREE;
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: email,
      name: name || 'Explorer',
      tier: tier,
      createdAt: new Date().toISOString(),
      processedCount: 0
    };

    localStorage.setItem('fs_user', JSON.stringify(newUser));
    setUser(newUser);
    navigate('/');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl relative">
        <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-tr from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center text-slate-950 font-black text-2xl rotate-3 shadow-xl">
          FS
        </div>

        <div className="text-center mt-6 mb-10">
          <h2 className="text-3xl font-black mb-2">{isSignup ? 'CREATE ACCOUNT' : 'WELCOME BACK'}</h2>
          <p className="text-slate-500 text-sm">Join the elite network of content seekers.</p>
        </div>

        <form onSubmit={handleAuth} className="space-y-6">
          {isSignup && (
            <div>
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2 ml-1">Full Name</label>
              <input 
                required 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 transition text-sm text-white" 
                placeholder="John Doe"
              />
            </div>
          )}
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2 ml-1">Email Address</label>
            <input 
              required 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 transition text-sm text-white" 
              placeholder="name@example.com"
            />
          </div>
          <div>
            <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 block mb-2 ml-1">Password</label>
            <input 
              required 
              type="password" 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 transition text-sm text-white" 
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="w-full py-4 bg-cyan-500 text-slate-950 font-black rounded-xl hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20 uppercase tracking-widest text-xs">
            {isSignup ? 'Initialize Account' : 'Authenticate'}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center">
          <button 
            onClick={() => setIsSignup(!isSignup)}
            className="text-slate-500 hover:text-cyan-400 text-sm font-bold transition"
          >
            {isSignup ? 'ALREADY REGISTERED? LOG IN' : 'NEW SEEKER? CREATE ACCOUNT'}
          </button>
          <div className="mt-4 text-[10px] text-slate-600">
             Tip: Use "admin" in email to login as administrator.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
