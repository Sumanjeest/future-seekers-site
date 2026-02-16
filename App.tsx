
import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Library from './pages/Library';
import Pricing from './pages/Pricing';
import Entertainment from './pages/Entertainment';
import Admin from './pages/Admin';
import Login from './pages/Login';
import Policies from './pages/Policies';
import { SubscriptionTier, User } from './types';
import { Icons, CONTACT_EMAIL } from './constants';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedUser = localStorage.getItem('fs_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem('fs_user');
    setUser(null);
  };

  const NavLinks = () => (
    <>
      <Link to="/" className={`text-sm font-bold tracking-widest hover:text-cyan-400 transition ${location.pathname === '/' ? 'text-cyan-400' : 'text-slate-300'}`}>HOME</Link>
      <Link to="/library" className={`text-sm font-bold tracking-widest hover:text-cyan-400 transition ${location.pathname === '/library' ? 'text-cyan-400' : 'text-slate-300'}`}>LIBRARY</Link>
      <Link to="/pricing" className={`text-sm font-bold tracking-widest hover:text-cyan-400 transition ${location.pathname === '/pricing' ? 'text-cyan-400' : 'text-slate-300'}`}>PRICING</Link>
      <Link to="/entertainment" className={`text-sm font-bold tracking-widest hover:text-cyan-400 transition ${location.pathname === '/entertainment' ? 'text-cyan-400' : 'text-slate-300'}`}>FUN ZONE</Link>
      {user?.tier === SubscriptionTier.ADMIN && (
        <Link to="/admin" className={`text-sm font-bold tracking-widest hover:text-purple-400 transition ${location.pathname === '/admin' ? 'text-purple-400' : 'text-slate-300'}`}>ADMIN</Link>
      )}
    </>
  );

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-500 bg-slate-950">
      {/* Top Ad Banner Slot */}
      <div className="w-full bg-slate-900/50 border-b border-white/5 py-2 text-center text-[10px] text-slate-500 tracking-widest uppercase font-black">
        <span className="opacity-50">Advertisement</span>
      </div>

      <nav className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center text-slate-950 font-black text-xl shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">FS</div>
              <span className="text-xl font-black bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent hidden sm:block">
                FUTURE SEEKERS
              </span>
            </Link>

            <div className="hidden lg:flex items-center space-x-10">
              <NavLinks />
            </div>

            <div className="flex items-center space-x-6">
              {user ? (
                <div className="flex items-center space-x-6">
                  <div className="hidden sm:flex flex-col items-end">
                    <span className="text-[10px] font-black text-cyan-500 uppercase tracking-widest">{user.tier} ACCOUNT</span>
                    <span className="text-sm font-bold text-white">{user.name}</span>
                  </div>
                  <button onClick={handleLogout} className="text-xs font-black text-slate-500 hover:text-white transition uppercase tracking-widest border border-slate-800 px-4 py-2 rounded-lg">
                    LOGOUT
                  </button>
                </div>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link to="/login" className="px-6 py-2.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-black tracking-widest hover:bg-cyan-400 transition-all shadow-xl shadow-cyan-500/10">
                    SIGN IN
                  </Link>
                </div>
              )}
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-slate-300 hover:text-white">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="lg:hidden bg-slate-900 border-t border-slate-800 p-6 space-y-6 flex flex-col absolute w-full shadow-2xl">
            <NavLinks />
          </div>
        )}
      </nav>

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route path="/library" element={<Library user={user} />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/entertainment" element={<Entertainment />} />
          <Route path="/admin" element={<Admin user={user} />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/privacy" element={<Policies page="privacy" />} />
          <Route path="/terms" element={<Policies page="terms" />} />
          <Route path="/dmca" element={<Policies page="dmca" />} />
        </Routes>
      </main>

      <footer className="bg-slate-950 border-t border-white/5 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-white text-slate-950 rounded-lg flex items-center justify-center font-black">FS</div>
              <h3 className="text-2xl font-black">FUTURE SEEKERS</h3>
            </div>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              Global AI media remastering web platform. Compliant with international copyright laws and data protection acts.
            </p>
            <div className="flex space-x-6">
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-slate-500 hover:text-cyan-400 transition flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Website Map</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><Link to="/pricing" className="hover:text-cyan-400 transition">Premium Plans</Link></li>
              <li><Link to="/library" className="hover:text-cyan-400 transition">User Library</Link></li>
              <li><Link to="/entertainment" className="hover:text-cyan-400 transition">Entertainment</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em]">Compliance</h4>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><Link to="/privacy" className="hover:text-cyan-400 transition">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-cyan-400 transition">Terms of Service</Link></li>
              <li><Link to="/dmca" className="hover:text-cyan-400 transition">DMCA Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 border-t border-white/5 pt-12 text-center">
          <p className="text-slate-600 text-[10px] uppercase tracking-widest mb-2 font-bold">
            PROUDLY COMPLIANT WITH COPPA, GDPR, AND CCPA
          </p>
          <p className="text-slate-500 text-[10px]">
            © 2024 Future Seekers Global. All trademarks are the property of their respective owners.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
