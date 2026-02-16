
import React, { useState, useEffect } from 'react';
import { User, ProcessedFile, SubscriptionTier } from '../types';
import { Link } from 'react-router-dom';

interface LibraryProps {
  user: User | null;
}

const Library: React.FC<LibraryProps> = ({ user }) => {
  const [files, setFiles] = useState<ProcessedFile[]>([]);

  useEffect(() => {
    if (user) {
      const saved = localStorage.getItem(`fs_history_${user.id}`);
      if (saved) setFiles(JSON.parse(saved));
    }
  }, [user]);

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="w-20 h-20 bg-slate-900 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-slate-800">
          <svg className="w-10 h-10 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 className="text-3xl font-black mb-4">ACCESS DENIED</h2>
        <p className="text-slate-400 mb-8 max-w-sm mx-auto">Please login to access your persistent library and see previously processed content.</p>
        <Link to="/login" className="px-8 py-3 bg-cyan-500 text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition">
          GO TO LOGIN
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
        <div>
          <h1 className="text-4xl font-black mb-2">MY LIBRARY</h1>
          <p className="text-slate-400">
            {user.tier === SubscriptionTier.STANDARD ? '12-Month' : '3-Month'} retention active.
          </p>
        </div>
        <div className="mt-4 md:mt-0 px-4 py-2 bg-slate-900 rounded-lg border border-slate-800 flex items-center space-x-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">{files.length} ASSETS PROCESSED</span>
        </div>
      </div>

      {files.length === 0 ? (
        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-16 text-center">
          <p className="text-slate-500 italic mb-6">Your library is currently empty.</p>
          <Link to="/" className="text-cyan-400 hover:underline font-bold">Start Processing Content →</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {files.map((file) => (
            <div key={file.id} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden group hover:border-cyan-500/30 transition-all duration-300">
              <div className="aspect-video bg-slate-800 relative flex items-center justify-center">
                 <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(https://picsum.photos/seed/${file.id}/400/225)` }}></div>
                 <button className="relative z-10 w-12 h-12 bg-cyan-500 text-slate-950 rounded-full flex items-center justify-center scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
                 </button>
                 <div className="absolute top-2 right-2 px-2 py-1 bg-slate-950/80 backdrop-blur rounded text-[10px] font-bold text-cyan-400">
                   {file.quality}
                 </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-white truncate mb-1">{file.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-slate-500 uppercase font-mono tracking-tighter">
                    Expires: {file.expiresAt}
                  </span>
                  <div className="flex space-x-2">
                    <button className="p-2 bg-slate-800 rounded hover:text-cyan-400 transition" title="Download">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    </button>
                    <button className="p-2 bg-slate-800 rounded hover:text-red-400 transition" title="Delete">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;
