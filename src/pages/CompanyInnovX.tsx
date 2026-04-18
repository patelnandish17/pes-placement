import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Lightbulb, 
  TrendingUp, 
  LayoutGrid, 
  Map, 
  Rocket,
  ShieldAlert,
  Target,
  FlaskConical,
  Zap,
  Sparkles
} from 'lucide-react';
import { companies } from '../data/mockData';

const CompanyInnovX = () => {
  const { companyId } = useParams();
  const company = companies.find(c => c.id === companyId);
  
  if (!company) return null;
  const data = company.innovx;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-16 pb-24">
      {/* Trends Section */}
      <section className="space-y-8">
        <header className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <TrendingUp size={24} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 leading-tight">Industry Trends</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.trends.length > 0 ? data.trends.map((trend, i) => (
            <motion.div 
              whileHover={{ y: -8, scale: 1.02 }}
              key={i} 
              className="apple-glass p-10 rounded-[2.5rem] border-white/60 shadow-xl space-y-6 group"
            >
              <div className="w-14 h-14 bg-white/60 text-blue-600 rounded-2xl flex items-center justify-center border border-white/60 shadow-inner group-hover:scale-110 transition-transform">
                <Zap size={24} />
              </div>
              <h3 className="font-black text-2xl text-slate-900 tracking-tight leading-none group-hover:text-blue-600 transition-colors">{trend.title}</h3>
              <p className="text-slate-500 font-medium leading-relaxed italic">"{trend.description}"</p>
            </motion.div>
          )) : <div className="col-span-3 text-slate-400 py-16 text-center apple-glass rounded-[3rem] border-dashed">No trends meta-data available</div>}
        </div>
      </section>

      {/* Competitors */}
      <section className="space-y-8">
        <header className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <ShieldAlert size={24} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 leading-tight">Competitive Landscape</h2>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {data.competitors.length > 0 ? data.competitors.map((comp, i) => (
            <div key={i} className="apple-glass-secondary p-8 rounded-[2rem] border-white/40 hover:bg-white hover:shadow-2xl hover:-translate-y-2 transition-all group">
               <div className="flex items-center gap-4 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/60 border border-white/60 shadow-inner" />
                  <h4 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors tracking-tight">{comp.name}</h4>
               </div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Key Focus</p>
               <p className="text-sm font-bold text-slate-600">{comp.focus}</p>
            </div>
          )) : <div className="col-span-4 text-slate-400 py-12 text-center apple-glass rounded-[2rem] border-dashed">No landscape intel detected</div>}
        </div>
      </section>

      {/* Roadmap */}
      <section className="space-y-8">
        <header className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <Map size={24} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900 leading-tight">Innovation Roadmap</h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {data.roadmap.length > 0 ? data.roadmap.map((item, i) => (
            <div key={i} className="apple-glass p-12 rounded-[3rem] border-white/60 shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-10 text-blue-50/70 group-hover:text-blue-100/70 transition-colors -mr-4 -mt-4 transform -rotate-12 group-hover:rotate-0 transition-transform duration-1000">
                  <Target size={120} strokeWidth={0.5} />
               </div>
               <h3 className="text-3xl font-black text-slate-900 mb-4 relative z-10 tracking-tighter leading-none">{item.title}</h3>
               <p className="text-slate-500 font-medium leading-relaxed mb-8 relative z-10 max-w-md italic">"{item.narrative}"</p>
               <ul className="space-y-4 relative z-10">
                 {item.bullets.map((b, bi) => (
                   <li key={bi} className="flex items-center gap-3 text-sm font-black text-slate-700 tracking-tight">
                     <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-100" />
                     {b}
                   </li>
                 ))}
               </ul>
            </div>
          )) : <div className="col-span-2 text-slate-400 py-16 text-center apple-glass rounded-[3rem] border-dashed">No roadmap visualization available</div>}
        </div>
      </section>

      {/* Projects Tiered Section */}
      <section className="space-y-20">
        <header className="text-center space-y-4">
          <div className="inline-block px-4 py-1.5 apple-glass border-blue-100 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] rounded-full shadow-lg shadow-blue-100">Student Innovation Hub</div>
          <h2 className="text-5xl font-black tracking-tighter text-slate-900">Prototype the Future</h2>
          <p className="text-slate-500 max-w-xl mx-auto italic font-medium">Build high-impact projects specifically aligned with {company.name}'s strategic roadmap for 2026 and beyond.</p>
        </header>

        <div className="space-y-32">
          {[
            { tier: 'Foundational', icon: Rocket, data: data.projects.tier1, color: 'text-blue-600', bg: 'bg-blue-50/50' },
            { tier: 'Advanced', icon: FlaskConical, data: data.projects.tier2, color: 'text-purple-600', bg: 'bg-purple-50/50' },
            { tier: 'Breakthrough', icon: Sparkles, data: data.projects.tier3, color: 'text-amber-600', bg: 'bg-amber-50/50' }
          ].map((t) => (
            <div key={t.tier} className="space-y-12 animate-in fade-in duration-700">
               <div className="flex items-center gap-6">
                  <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center border shadow-xl shadow-slate-100 ${t.bg} ${t.color}`}>
                    <t.icon size={32} />
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter text-slate-900">{t.tier} Clusters</h3>
               </div>
               
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                 {t.data.length > 0 ? t.data.map((proj, pi) => (
                   <div key={pi} className="apple-glass rounded-[2.5rem] border-white/60 shadow-2xl hover:shadow-blue-200/50 hover:-translate-y-3 transition-all p-12 flex flex-col h-full space-y-10 group bg-white/40">
                      <div className="space-y-6">
                        <h4 className="font-black text-2xl text-slate-900 group-hover:text-blue-600 transition-colors leading-tight tracking-tight">{proj.title}</h4>
                        <div className="p-6 apple-glass-secondary border-slate-100 rounded-3xl text-sm font-bold text-slate-500 leading-relaxed italic shadow-inner">
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2 leading-none">Problem Context</p>
                          "{proj.problem}"
                        </div>
                      </div>
                      
                      <div className="flex-1 space-y-8 mt-auto">
                        <div className="space-y-3">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 leading-none">Architectural Stack</p>
                          <div className="flex flex-wrap gap-2.5">
                             {proj.tech.map(tag => (
                               <span key={tag} className="px-3 py-1.5 bg-white/80 border border-white/60 rounded-xl text-[10px] font-black text-slate-700 shadow-sm uppercase tracking-tight">{tag}</span>
                             ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500 leading-none">Strategic Impact</p>
                          <p className="text-lg font-black text-slate-900 tracking-tighter">{proj.impact}</p>
                        </div>
                      </div>
                   </div>
                 )) : <div className="col-span-3 py-20 text-center apple-glass rounded-[3rem] text-slate-400 font-bold uppercase tracking-widest italic border-dashed">Research path currently in definition</div>}
               </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CompanyInnovX;
