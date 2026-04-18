import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Lightbulb, Sparkles, Rocket, ArrowRight } from 'lucide-react';
import { companies } from '../data/mockData';

const InnovXHome = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const filtered = companies.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700 pb-20">
      <header className="space-y-2">
        <h2 className="text-4xl font-black tracking-tighter flex items-center gap-4 text-slate-900 leading-tight">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <Lightbulb size={24} />
          </div>
          INNOVX Intelligence
        </h2>
        <p className="text-slate-500 font-medium italic">Strategic innovation matrix & vertical technology alignment analysis</p>
      </header>

      <div className="apple-glass p-12 rounded-[3.5rem] border-white/60 shadow-2xl max-w-5xl mx-auto space-y-12 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-12 text-blue-50/70 -mr-8 -mt-8 transform -rotate-12 group-hover:rotate-0 transition-transform duration-[2000ms]">
           <Rocket size={240} strokeWidth={0.5} />
        </div>
        
        <div className="relative z-10 space-y-10">
          <div className="text-center space-y-3">
            <h3 className="text-4xl font-black tracking-tighter text-slate-900">Catalyze Innovation</h3>
            <p className="text-slate-500 font-medium max-w-lg mx-auto">Explore high-impact student project archetypes and engineering paradigms favored by global industry leaders.</p>
          </div>
          
          <div className="relative max-w-2xl mx-auto group/search">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within/search:text-blue-600 transition-colors" size={24} />
            <input
              type="text"
              placeholder="Filter by organizational innovation hub..."
              className="w-full pl-16 pr-8 py-6 apple-glass border-white/60 rounded-[2.5rem] focus:outline-none focus:ring-8 focus:ring-blue-500/10 focus:bg-white shadow-sm transition-all text-xl font-bold tracking-tight text-slate-900"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {search && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-500">
            {filtered.map(c => (
              <button
                key={c.id}
                onClick={() => navigate(`/companies/${c.id}/innovx`)}
                className="flex items-center gap-6 p-8 apple-glass-secondary bg-white/40 rounded-[2.5rem] border-white/60 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all text-left group/item"
              >
                <div className="w-16 h-16 bg-white/80 rounded-[1.5rem] flex items-center justify-center p-3 border border-white/60 shadow-inner group-hover/item:scale-110 transition-transform">
                  <img src={c.logo} alt={c.name} className="max-w-full max-h-full object-contain filter grayscale group-hover/item:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                </div>
                <div>
                   <p className="font-extrabold text-xl text-slate-900 group-hover/item:text-blue-600 transition-colors tracking-tight uppercase">{c.name}</p>
                   <div className="flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-widest mt-2">
                     <Sparkles size={12} /> Design Hub
                   </div>
                </div>
                <div className="ml-auto w-10 h-10 rounded-full flex items-center justify-center bg-blue-50 text-blue-300 group-hover/item:bg-blue-600 group-hover/item:text-white transition-all shadow-lg shadow-blue-100">
                   <ArrowRight size={18} />
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 pt-12">
        {!search && companies.map(c => (
           <button
            key={c.id}
            onClick={() => navigate(`/companies/${c.id}/innovx`)}
            className="apple-card p-10 flex flex-col items-center text-center space-y-8 group relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-blue-100 opacity-0 group-hover:opacity-100 transition-opacity">
              <Sparkles size={16} />
            </div>
            <div className="w-24 h-24 bg-white/50 rounded-[2rem] flex items-center justify-center p-5 grayscale group-hover:grayscale-0 transition-all group-hover:scale-110 border border-white/60 shadow-inner">
              <img src={c.logo} alt={c.name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
            </div>
            <h4 className="font-black text-slate-900 uppercase tracking-tighter text-sm group-hover:text-blue-600 transition-colors leading-none">{c.name}</h4>
          </button>
        ))}
      </div>
    </div>
  );
};

export default InnovXHome;
