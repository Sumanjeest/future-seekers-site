
import React, { useState, useEffect } from 'react';
import { User, SubscriptionTier, SiteStats, Sponsor } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface AdminProps {
  user: User | null;
}

const Admin: React.FC<AdminProps> = ({ user }) => {
  const [announcementText, setAnnouncementText] = useState('');
  const [saveStatus, setSaveStatus] = useState('');
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [newSponsor, setNewSponsor] = useState({ name: '', link: '', imageUrl: '' });

  useEffect(() => {
    const saved = localStorage.getItem('fs_announcement');
    setAnnouncementText(saved || 'नेपाली हामी रहौला कहाँ नेपालै नरहे');
    setSponsors(JSON.parse(localStorage.getItem('fs_sponsors') || '[]'));
  }, []);

  if (!user || user.tier !== SubscriptionTier.ADMIN) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <h2 className="text-3xl font-black mb-4 uppercase">Restricted</h2>
        <p className="text-slate-400">Admin credentials required.</p>
      </div>
    );
  }

  const handleSaveAnnouncement = () => {
    localStorage.setItem('fs_announcement', announcementText);
    setSaveStatus('Success');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  const addSponsor = () => {
    if (!newSponsor.name || !newSponsor.link) return;
    const s: Sponsor = {
      id: Date.now().toString(),
      ...newSponsor,
      startDate: new Date().toISOString(),
      endDate: '',
      isEnabled: true
    };
    const updated = [...sponsors, s];
    setSponsors(updated);
    localStorage.setItem('fs_sponsors', JSON.stringify(updated));
    setNewSponsor({ name: '', link: '', imageUrl: '' });
  };

  const toggleSponsor = (id: string) => {
    const updated = sponsors.map(s => s.id === id ? {...s, isEnabled: !s.isEnabled} : s);
    setSponsors(updated);
    localStorage.setItem('fs_sponsors', JSON.stringify(updated));
  };

  const mockStats: SiteStats = {
    totalUsers: 1250,
    totalProcessed: 54020,
    activeSubscriptions: 340,
    totalEarnings: 1540
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-black mb-12 uppercase tracking-tighter">Command Center</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Announcement Manager */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-cyan-400">Hero Manager</h3>
          <textarea 
            value={announcementText}
            onChange={(e) => setAnnouncementText(e.target.value)}
            className="w-full h-32 bg-slate-950 border border-slate-800 rounded-xl p-4 text-sm outline-none focus:border-cyan-500 mb-4"
          />
          <button onClick={handleSaveAnnouncement} className="px-6 py-2 bg-cyan-600 text-white rounded-lg text-xs font-black uppercase">Update {saveStatus}</button>
        </div>

        {/* Sponsor Manager */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">
          <h3 className="text-lg font-bold mb-6 uppercase tracking-widest text-purple-500">Sponsor Manager</h3>
          <div className="space-y-3 mb-6">
            <input placeholder="Sponsor Name" value={newSponsor.name} onChange={e => setNewSponsor({...newSponsor, name: e.target.value})} className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-xs" />
            <input placeholder="Image URL" value={newSponsor.imageUrl} onChange={e => setNewSponsor({...newSponsor, imageUrl: e.target.value})} className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-xs" />
            <input placeholder="Destination Link" value={newSponsor.link} onChange={e => setNewSponsor({...newSponsor, link: e.target.value})} className="w-full bg-slate-950 border border-slate-800 p-3 rounded-lg text-xs" />
            <button onClick={addSponsor} className="w-full py-3 bg-purple-600 rounded-lg text-xs font-black uppercase">Add Sponsor</button>
          </div>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {sponsors.map(s => (
              <div key={s.id} className="flex items-center justify-between p-3 bg-slate-950 rounded-lg border border-slate-800">
                <span className="text-xs truncate max-w-[150px]">{s.name}</span>
                <button onClick={() => toggleSponsor(s.id)} className={`px-3 py-1 rounded text-[10px] font-black uppercase ${s.isEnabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'}`}>
                  {s.isEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats and Earnings */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
        {Object.entries(mockStats).map(([k, v]) => (
          <div key={k} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
            <span className="text-slate-500 text-[10px] font-bold uppercase block mb-1">{k.replace(/([A-Z])/g, ' $1')}</span>
            <span className="text-2xl font-black text-white">{k === 'totalEarnings' ? `$${v}` : v.toLocaleString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
