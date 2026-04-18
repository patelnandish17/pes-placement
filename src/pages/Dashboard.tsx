import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building, 
  Search, 
  ArrowUpRight, 
  Trophy, 
  Zap, 
  Sparkles, 
  Briefcase 
} from 'lucide-react';
import { companies } from '../data/mockData';
import { getCategoryColor } from '../lib/utils';

const Dashboard = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const stats = [
    { title: 'Total Companies', value: 116, category: 'All', icon: Building, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Marquee', value: 18, category: 'Marquee', icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Super Dream', value: 24, category: 'SuperDream', icon: Zap, color: 'text-cyan-600', bg: 'bg-cyan-50' },
    { title: 'Dream', value: 38, category: 'Dream', icon: Trophy, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Regular', value: 36, category: 'Regular', icon: Briefcase, color: 'text-gray-600', bg: 'bg-gray-50' },
  ];

  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 5);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <header className="space-y-1">
        <h2 className="text-4xl font-black tracking-tighter text-slate-900">Placement Dashboard</h2>
        <p className="text-slate-500 font-medium">Real-time recruitment intelligence & ecosystem health</p>
      </header>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {stats.map((stat) => (
          <motion.button
            whileHover={{ y: -8, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            key={stat.title}
            onClick={() => navigate(`/companies?category=${stat.category}`)}
            className="apple-card p-6 text-left group flex flex-col justify-between h-full"
          >
            <div>
              <div className={`p-3 w-fit rounded-2xl ${stat.bg} ${stat.color} mb-6 shadow-sm`}>
                <stat.icon size={24} />
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-[0.15em]">{stat.title}</p>
              <div className="flex items-end justify-between mt-2">
                <span className="text-4xl font-black text-slate-900 leading-none">{stat.value}</span>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
              View All <ArrowUpRight size={14} />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Search Section */}
      <div className="apple-glass p-12 rounded-[2.5rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 text-blue-500/5 -mr-8 -mt-8 pointer-events-none">
           <Building size={200} strokeWidth={1} />
        </div>

        <div className="max-w-2xl mx-auto space-y-8 relative z-10">
          <div className="text-center space-y-3">
            <h3 className="text-3xl font-black tracking-tight text-slate-900">Quick Access Hub</h3>
            <p className="text-slate-500 font-medium italic">Search through {stats[0].value} recruitment partners instantly</p>
          </div>
          
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
              <Search className="text-slate-400 group-focus-within:text-blue-600 transition-colors" size={24} />
            </div>
            <input
              type="text"
              className="w-full pl-16 pr-8 py-6 bg-white/50 border border-white/50 backdrop-blur-md rounded-3xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white transition-all text-xl font-medium tracking-tight shadow-inner"
              placeholder="Enter company name (e.g. Google, Amazon)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            
            <AnimatePresence>
              {search && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute top-full left-0 right-0 mt-4 apple-glass rounded-[2rem] shadow-2xl z-50 overflow-hidden divide-y divide-white/20 border-white/60"
                >
                  {filteredCompanies.length > 0 ? filteredCompanies.map(c => (
                    <button
                      key={c.id}
                      onClick={() => navigate(`/companies/${c.id}`)}
                      className="w-full flex items-center gap-5 p-5 hover:bg-white/60 transition-all text-left group"
                    >
                      <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center p-3 border border-white/40 shadow-sm group-hover:scale-110 transition-transform">
                        <img src={c.logo} alt={c.name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-slate-900 uppercase tracking-tighter text-lg">{c.name}</p>
                        <div className="flex items-center gap-2 mt-0.5">
                          <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${getCategoryColor(c.category)}`}>
                            {c.category}
                          </span>
                          <p className="text-[10px] text-slate-400 font-bold">{c.nature}</p>
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 opacity-0 group-hover:opacity-100 transition-all mr-2">
                        <ArrowUpRight size={18} />
                      </div>
                    </button>
                  )) : (
                    <div className="p-12 text-center text-slate-400">
                      <p className="text-lg font-bold">No results for "{search}"</p>
                      <p className="text-sm">Check spelling or try a broader term</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
