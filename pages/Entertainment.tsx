
import React, { useState } from 'react';
import { FUN_QUOTES } from '../constants';

const Entertainment: React.FC = () => {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);

  const nextQuote = () => setActiveQuoteIdx((prev) => (prev + 1) % FUN_QUOTES.length);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center space-x-4 mb-12">
        <div className="w-12 h-12 bg-gradient-to-tr from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center text-slate-950 font-black">
          EZ
        </div>
        <h1 className="text-4xl font-black">ENTERTAINMENT <span className="text-cyan-400 neon-text">ZONE</span></h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quote Section */}
        <div className="lg:col-span-1 space-y-8">
           <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl relative overflow-hidden h-[350px] flex flex-col">
             <div className="absolute top-0 right-0 p-4 opacity-5">
               <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.89543 14.9124 3 16.017 3H19.017C21.2261 3 23.017 4.79086 23.017 7V15C23.017 18.3137 20.3307 21 17.017 21H14.017ZM1.017 21L1.017 18C1.017 16.8954 1.91243 16 3.017 16H6.017C6.56928 16 7.017 15.5523 7.017 15V9C7.017 8.44772 6.56928 8 6.017 8H3.017C1.91243 8 1.017 7.10457 1.017 6V5C1.017 3.89543 1.91243 3 3.017 3H6.017C8.22614 3 10.017 4.79086 10.017 7V15C10.017 18.3137 7.33071 21 4.017 21H1.017Z"/></svg>
             </div>
             <h3 className="text-xs font-black text-cyan-400 mb-6 uppercase tracking-widest">Thought of the day</h3>
             <div className="flex-grow flex items-center">
               <p className="text-2xl font-light italic leading-relaxed text-slate-200">
                 "{FUN_QUOTES[activeQuoteIdx].text}"
               </p>
             </div>
             <div className="mt-6 flex items-center justify-between">
               <span className="text-sm text-slate-500 font-bold">— {FUN_QUOTES[activeQuoteIdx].author}</span>
               <button onClick={nextQuote} className="p-2 rounded-full border border-slate-700 hover:border-cyan-400 hover:text-cyan-400 transition">
                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
               </button>
             </div>
           </div>

           <div className="bg-gradient-to-br from-purple-900/30 to-slate-900 border border-purple-500/20 p-8 rounded-3xl">
             <h3 className="text-lg font-black mb-4">REFER & EARN</h3>
             <p className="text-sm text-slate-400 mb-6">Share your link and get free months of Standard service.</p>
             <div className="flex p-1 bg-slate-950 rounded-xl border border-slate-800">
               <input readOnly value="futureseekers.com/ref/user123" className="bg-transparent text-xs p-2 flex-grow outline-none text-slate-500" />
               <button className="px-4 py-2 bg-purple-600 text-white rounded-lg text-xs font-bold hover:bg-purple-500 transition">COPY</button>
             </div>
           </div>
        </div>

        {/* Mini Game Section */}
        <div className="lg:col-span-2 space-y-8">
           <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
             <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-black">MINI GAMES</h3>
               <span className="text-[10px] bg-cyan-500 text-slate-950 px-2 py-0.5 rounded-full font-black">BROWSER READY</span>
             </div>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-slate-800 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-700 hover:scale-105 transition-all group overflow-hidden relative">
                    <img src={`https://picsum.photos/seed/game${i}/200/200`} className="absolute inset-0 object-cover opacity-20 group-hover:opacity-40 transition" alt="Game" />
                    <div className="relative z-10 text-center">
                      <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-2 text-white">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                      </div>
                      <span className="text-xs font-black uppercase text-white">Game {i}</span>
                    </div>
                  </div>
                ))}
             </div>
             <p className="mt-8 text-center text-slate-500 text-sm italic">New games arriving every weekend.</p>
           </div>

           {/* Trending Section */}
           <div>
             <h3 className="text-xl font-black mb-6">TRENDING SHORTS</h3>
             <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="aspect-[9/16] bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden relative group cursor-pointer">
                    <img src={`https://picsum.photos/seed/short${i}/300/533`} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" alt="Short" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="flex items-center space-x-2 mb-2">
                         <div className="w-6 h-6 bg-cyan-400 rounded-full"></div>
                         <span className="text-xs font-bold text-white">@creator_{i}</span>
                      </div>
                      <p className="text-[10px] text-slate-300 line-clamp-1">Amazing neon aesthetic video #future #seekers</p>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                       <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                         <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/></svg>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Entertainment;
