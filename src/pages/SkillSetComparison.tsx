import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BrainCircuit, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  Filter, 
  ArrowUpDown,
  Search,
  Info
} from 'lucide-react';
import { globalSkillMatrix, SKILL_SETS, BLOOM_CODES } from '../data/mockData';
import { getCategoryColor } from '../lib/utils';

const SkillSetComparison = () => {
  const navigate = useNavigate();
  const [selectedSkills, setSelectedSkills] = useState<string[]>(SKILL_SETS.slice(0, 6));
  const [rowsPerPage, setRowsPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSkill = (skill: string) => {
    setSelectedSkills(prev => 
      prev.includes(skill) 
        ? prev.filter(s => s !== skill) 
        : [...prev, skill]
    );
  };

  const filteredData = globalSkillMatrix.filter(item => 
    item.companyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const bloomColors: Record<keyof typeof BLOOM_CODES, string> = {
    CO: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    AP: 'bg-blue-50 text-blue-700 border-blue-100',
    AN: 'bg-indigo-50 text-indigo-700 border-indigo-100',
    EV: 'bg-purple-50 text-purple-700 border-purple-100',
    CR: 'bg-rose-50 text-rose-700 border-rose-100'
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-24">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tighter text-slate-900">Expertise Benchmark</h2>
          <p className="text-slate-500 font-medium">Cross-organizational skill requirement matrix with Bloom's depth analysis</p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 px-4 py-2 apple-glass rounded-2xl text-[10px] font-black text-slate-400">
            <span className="uppercase tracking-widest leading-none">Dataset size</span>
            <select 
              value={rowsPerPage} 
              onChange={(e) => setRowsPerPage(Number(e.target.value))}
              className="bg-transparent focus:outline-none text-slate-900"
            >
              <option value={20}>20</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center apple-glass rounded-xl text-slate-400 hover:text-blue-600 transition-all disabled:opacity-30 disabled:hover:text-slate-400" disabled>
              <ChevronLeft size={20} />
            </button>
            <div className="apple-glass px-4 h-10 flex items-center justify-center rounded-xl text-xs font-black text-slate-900">
              {currentPage}
            </div>
            <button className="w-10 h-10 flex items-center justify-center apple-glass rounded-xl text-slate-400 hover:text-blue-600 transition-all disabled:opacity-30 disabled:hover:text-slate-400" disabled>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Skill Selector Panel */}
      <div className="apple-glass p-8 rounded-[2rem] border-white/60 shadow-xl space-y-6">
        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 flex items-center gap-3">
          <Filter size={16} className="text-blue-500" /> Visibility Configuration
        </h3>
        <div className="flex flex-wrap gap-3">
          {SKILL_SETS.map(skill => (
            <button
              key={skill}
              onClick={() => toggleSkill(skill)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border ${
                selectedSkills.includes(skill)
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-200 scale-105'
                  : 'apple-glass-secondary bg-white/40 text-slate-400 border-white/40 hover:border-blue-200 hover:text-blue-500 hover:bg-white/60'
              }`}
            >
              {skill}
            </button>
          ))}
          <div className="h-6 w-px bg-slate-200 mx-2 self-center opacity-50" />
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSelectedSkills(SKILL_SETS)}
              className="text-[10px] font-black text-blue-600 hover:underline uppercase tracking-widest"
            >
              Show All
            </button>
            <button 
              onClick={() => setSelectedSkills([SKILL_SETS[0]])}
              className="text-[10px] font-black text-slate-400 hover:underline uppercase tracking-widest"
            >
              Isolate
            </button>
          </div>
        </div>
      </div>

      <div className="relative group max-w-xl">
        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
        <input
          type="text"
          placeholder="Filter organizations by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-14 pr-6 py-4 apple-glass rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white shadow-sm text-lg font-medium tracking-tight"
        />
      </div>

      {/* Main Grid */}
      <div className="apple-glass rounded-[2.5rem] border-white/60 shadow-2xl overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white/40 border-b border-white/40">
                <th className="sticky left-0 z-30 bg-white/60 backdrop-blur-xl p-8 text-left border-r border-white/40 min-w-[240px]">
                  <div className="flex items-center justify-between text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">
                    Entity
                    <ArrowUpDown size={14} className="text-blue-400" />
                  </div>
                </th>
                {selectedSkills.map(skill => (
                  <th key={skill} className="p-8 text-center min-w-[180px] border-r border-white/20 last:border-r-0 group bg-white/20">
                    <div className="flex flex-col items-center justify-center gap-2 text-[10px] font-black text-slate-700 uppercase tracking-tight group-hover:text-blue-600 transition-colors leading-tight">
                      {skill}
                      <Info size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity cursor-help" />
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20">
              {filteredData.map((item) => (
                <tr key={item.companyId} className="hover:bg-white/60 transition-colors group">
                  <td className="sticky left-0 z-20 bg-white/60 group-hover:bg-white/80 transition-colors p-8 border-r border-white/40">
                    <button 
                      onClick={() => navigate(`/companies/${item.companyId}`)}
                      className="text-left space-y-1 group/btn"
                    >
                      <p className="font-extrabold text-slate-900 group-hover/btn:text-blue-600 transition-colors text-lg tracking-tighter uppercase">{item.companyName}</p>
                      <span className={`text-[9px] uppercase font-black px-2 py-0.5 rounded-md border inline-block tracking-tighter ${getCategoryColor(item.category as any)}`}>
                        {item.category}
                      </span>
                    </button>
                  </td>
                  {selectedSkills.map(skill => {
                    const skillData = (item.skills as any)[skill];
                    if (!skillData) return <td key={skill} className="p-6 border-r border-white/10 last:border-r-0 text-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-100 mx-auto" />
                    </td>;
                    
                    return (
                      <td key={skill} className="p-8 text-center border-r border-white/10 last:border-r-0 group/cell relative">
                        <div className="flex flex-col items-center justify-center gap-2 group-hover:scale-110 transition-transform duration-300">
                          <span className={`text-3xl font-black tracking-tighter ${skillData.rating >= 8 ? 'text-slate-900' : 'text-slate-400'}`}>
                            {skillData.rating}
                          </span>
                          <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black border tracking-[0.1em] ${bloomColors[skillData.bloom as keyof typeof BLOOM_CODES]} shadow-sm`}>
                            {skillData.bloom}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Legend */}
      <div className="apple-glass p-8 rounded-[2rem] border-white/60 shadow-lg flex flex-col md:flex-row gap-8 items-center justify-between bg-white/40">
         <div className="flex flex-col gap-3">
           <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">Taxonomy Architecture</span>
           <div className="flex flex-wrap gap-4">
             {Object.entries(BLOOM_CODES).map(([code, label]) => (
               <div key={code} className="flex items-center gap-3">
                 <span className={`px-2.5 py-1 rounded-lg text-[9px] font-black border tracking-widest ${bloomColors[code as keyof typeof BLOOM_CODES]} shadow-sm`}>{code}</span>
                 <span className="text-xs text-slate-500 font-bold">{label}</span>
               </div>
             ))}
           </div>
         </div>
      </div>
    </div>
  );
;
};

export default SkillSetComparison;
