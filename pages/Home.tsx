
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, SubscriptionTier, ProcessedFile, Sponsor } from '../types';
import { analyzeContent } from '../services/gemini';
import { Icons } from '../constants';

interface HomeProps {
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ user }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<ProcessedFile | null>(null);
  const [analysis, setAnalysis] = useState<any>(null);
  const [announcement, setAnnouncement] = useState<string>('');
  const [activeSponsor, setActiveSponsor] = useState<Sponsor | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedAnnouncement = localStorage.getItem('fs_announcement');
    setAnnouncement(savedAnnouncement || 'नेपाली हामी रहौला कहाँ नेपालै नरहे');

    const sponsors = JSON.parse(localStorage.getItem('fs_sponsors') || '[]');
    const currentSponsor = sponsors.find((s: Sponsor) => s.isEnabled);
    if (currentSponsor) setActiveSponsor(currentSponsor);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult(null);
      setAnalysis(null);
    }
  };

  const processFile = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(10);

    const report = await analyzeContent(file.name, file.type.includes('video') ? 'video' : 'image');
    setAnalysis(report);
    
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + Math.random() * 15;
      });
    }, 600);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      
      const newResult: ProcessedFile = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: file.type.includes('video') ? 'video' : 'image',
        originalUrl: URL.createObjectURL(file),
        processedUrl: URL.createObjectURL(file),
        createdAt: new Date().toISOString(),
        expiresAt: user ? (user.tier === SubscriptionTier.STANDARD ? '12 months' : '3 months') : 'Immediate',
        quality: user?.tier === SubscriptionTier.STANDARD ? '1080p' : (user?.tier === SubscriptionTier.BASIC ? '720p' : 'HD'),
      };

      if (user) {
        const history = JSON.parse(localStorage.getItem(`fs_history_${user.id}`) || '[]');
        localStorage.setItem(`fs_history_${user.id}`, JSON.stringify([newResult, ...history]));
      }

      setResult(newResult);
      setIsProcessing(false);
    }, 4000);
  };

  const renderAnnouncement = (text: string) => {
    if (!text) return "Welcome to Future Seekers";
    return text.split('\n').map((line, i) => (
      <span key={i} dangerouslySetInnerHTML={{ __html: line }}></span>
    )).reduce((acc: any[], curr) => acc.length === 0 ? [curr] : [...acc, <br key={Math.random()}/>, curr], []);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      {/* Header Ad Slot */}
      <div className="ad-slot">Header Billboard Advertisement (970x90)</div>

      <div className="text-center mb-20 fade-in-up">
        <h2 className="text-xs font-black text-cyan-500 mb-6 tracking-[0.5em] uppercase opacity-60">Professional AI Remastering</h2>
        <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight max-w-4xl mx-auto">
          <span className="bg-gradient-to-b from-white to-slate-500 bg-clip-text text-transparent">
            {renderAnnouncement(announcement)}
          </span>
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto font-light mb-12">
          Securely enhance your owned media using our proprietary neural engine. No scraping, strictly policy compliant.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-3">
          {!user && (
            <div className="mb-8 p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl flex items-center space-x-4 text-amber-200/80 text-xs">
              <Icons.Shield />
              <span>
                <strong>Compliance Notice:</strong> Please ensure you have legal rights to the files you upload. 
                <Link to="/dmca" className="font-bold underline ml-1">Learn more.</Link>
              </span>
            </div>
          )}

          <div className="bg-slate-900/40 border border-white/5 rounded-[32px] p-8 backdrop-blur-xl relative overflow-hidden group">
            {!file && !isProcessing && (
              <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-slate-800 hover:border-cyan-500/40 rounded-2xl py-20 text-center cursor-pointer transition-all hover:bg-white/5">
                <div className="w-16 h-16 bg-slate-950 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-500 group-hover:text-cyan-400">
                  <Icons.Upload />
                </div>
                <h3 className="text-xl font-black text-white mb-2 uppercase tracking-widest">Select Media</h3>
                <p className="text-slate-500 text-sm">Upload video or image for neural processing</p>
                <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="video/*,image/*" />
              </div>
            )}

            {file && !isProcessing && !result && (
              <div className="text-center p-4">
                <div className="bg-slate-950 p-6 rounded-2xl mb-8 border border-white/5">
                  <h4 className="text-lg font-black truncate mb-2">{file.name}</h4>
                  <p className="text-slate-500 text-xs">{(file.size / (1024 * 1024)).toFixed(2)} MB • Ready for processing</p>
                </div>
                <div className="flex space-x-4 justify-center">
                  <button onClick={() => setFile(null)} className="px-6 py-3 rounded-xl border border-slate-800 text-xs font-black uppercase">Cancel</button>
                  <button onClick={processFile} className="px-8 py-3 rounded-xl bg-cyan-500 text-slate-950 text-xs font-black uppercase">Enhance Media</button>
                </div>
              </div>
            )}

            {isProcessing && (
              <div className="text-center py-12">
                <div className="w-24 h-24 border-4 border-slate-800 border-t-cyan-400 rounded-full animate-spin mx-auto mb-8"></div>
                <h3 className="text-xl font-black mb-2">{Math.round(progress)}% Complete</h3>
                <p className="text-slate-500 text-sm italic">Initializing neural filters...</p>
              </div>
            )}

            {result && (
              <div className="animate-fade-in space-y-8">
                <div className="aspect-video bg-slate-950 rounded-2xl flex items-center justify-center border border-white/5 relative overflow-hidden">
                   <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
                   <button className="relative z-10 p-4 bg-white/5 border border-white/10 rounded-full text-white"><Icons.Play /></button>
                </div>
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                  <p className="text-emerald-400 text-xs font-bold mb-1">AI REMOVAL REPORT</p>
                  <p className="text-sm text-slate-400 italic">"{analysis?.summary}"</p>
                </div>
                <div className="flex space-x-4">
                  <button className="flex-grow py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black rounded-xl text-xs uppercase tracking-widest">Download Remastered</button>
                  <button onClick={() => {setFile(null); setResult(null);}} className="p-4 border border-slate-800 rounded-xl"><Icons.Upload /></button>
                </div>
              </div>
            )}
          </div>

          {/* Inline Content Ad Slot */}
          <div className="ad-slot">Content Native Ad Unit (600x250)</div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Sponsor Section */}
          {activeSponsor && (
            <div className="bg-slate-900/40 border border-white/5 rounded-3xl p-6 relative group overflow-hidden">
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-cyan-500/10 text-cyan-400 text-[8px] font-black uppercase tracking-widest rounded">Sponsored</span>
              <img src={activeSponsor.imageUrl} alt={activeSponsor.name} className="w-full h-40 object-cover rounded-xl mb-4 grayscale group-hover:grayscale-0 transition-all" />
              <h4 className="font-black text-sm mb-2 uppercase">{activeSponsor.name}</h4>
              <a href={activeSponsor.link} target="_blank" rel="noopener noreferrer" className="block w-full py-3 bg-white text-slate-950 text-center text-[10px] font-black uppercase rounded-lg">Visit Website</a>
            </div>
          )}

          <div className="ad-slot">Sidebar Square Ad (300x250)</div>

          <div className="bg-slate-900/50 p-6 rounded-3xl border border-white/5">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Content Guidelines</h4>
            <ul className="space-y-3 text-[11px] text-slate-400 leading-relaxed">
              <li className="flex items-start"><span className="text-cyan-400 mr-2">•</span> Do not upload adult or sensitive content.</li>
              <li className="flex items-start"><span className="text-cyan-400 mr-2">•</span> User assumes all copyright responsibility.</li>
              <li className="flex items-start"><span className="text-cyan-400 mr-2">•</span> We do not scrape external servers directly.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
