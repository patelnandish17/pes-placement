import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { BrainCircuit } from 'lucide-react';
import { companies, SKILL_SETS } from '../data/mockData';

const CompanySkillSets = () => {
  const { companyId } = useParams();
  const company = companies.find(c => c.id === companyId);
  
  if (!company) return null;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-10 pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <BrainCircuit size={24} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900">Preparation Roadmap</h2>
        </div>
        <p className="text-slate-500 font-medium italic">Skill proficiency levels required to unlock opportunities at {company.name}</p>
      </header>

      <div className="apple-glass rounded-[2.5rem] border-white/60 shadow-xl overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-white/40 border-b border-white/40">
                <th className="sticky left-0 z-20 bg-white/60 backdrop-blur-md p-8 text-left border-r border-white/40 min-w-[280px]">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">Competency Cluster</span>
                </th>
                {Array.from({ length: 10 }).map((_, i) => (
                  <th key={i} className="p-6 text-center min-w-[140px] border-r border-white/20 last:border-r-0">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Level {i + 1}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20">
              {SKILL_SETS.map((skill) => (
                <tr key={skill} className="hover:bg-white/40 transition-colors group">
                  <td className="sticky left-0 z-20 bg-white/60 group-hover:bg-white/80 transition-colors p-8 border-r border-white/40 font-black text-sm text-slate-800 tracking-tight">
                    {skill}
                  </td>
                  {Array.from({ length: 10 }).map((_, i) => {
                    const level = i + 1;
                    const topics = company.skills?.[skill]?.[level];
                    
                    return (
                      <td key={i} className="p-4 align-top border-r border-white/10 last:border-r-0">
                        <div className="flex flex-wrap gap-2 justify-center">
                          {topics ? topics.map(topic => (
                            <span key={topic} className="px-3 py-1.5 bg-white/80 border border-white/80 rounded-xl text-[10px] font-bold text-slate-700 shadow-sm transition-transform hover:scale-110 cursor-default">
                              {topic}
                            </span>
                          )) : (
                            <div className="w-1.5 h-1.5 rounded-full bg-slate-100 mt-4 mx-auto" />
                          )}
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
      
      <div className="apple-glass p-8 rounded-[2rem] border-blue-100 flex items-start gap-6 bg-blue-50/40">
        <div className="p-3 bg-white rounded-2xl text-blue-600 shadow-sm border border-blue-100">
          <BrainCircuit size={24} />
        </div>
        <div className="space-y-2">
          <h4 className="font-black text-blue-900 uppercase tracking-widest text-sm">Strategic Utilization Map</h4>
          <p className="text-sm text-blue-700 leading-relaxed font-medium">
            This matrix identifies the precise depth required for each technical domain. Focus on <span className="font-bold underline">Levels 1-5</span> for high-volume screening tests, and master <span className="font-bold underline">Levels 6-10</span> specifically for architectural and direct technical interview rounds.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanySkillSets;
