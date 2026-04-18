import React from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Workflow, 
  MapPin, 
  Monitor, 
  Building,
  Brain,
  Code,
  Users,
  MessageSquare
} from 'lucide-react';
import { companies } from '../data/mockData';

const CompanyRounds = () => {
  const { companyId } = useParams();
  const company = companies.find(c => c.id === companyId);
  
  if (!company) return null;

  const getRoundIcon = (type: string) => {
    switch (type) {
      case 'Aptitude': return <Brain size={18} />;
      case 'Coding': return <Code size={18} />;
      case 'Technical': return <Monitor size={18} />;
      case 'HR': return <MessageSquare size={18} />;
      case 'Managerial': return <Users size={18} />;
      default: return <Workflow size={18} />;
    }
  };

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'Online': return <Monitor size={14} />;
      case 'On-Campus': return <MapPin size={14} />;
      default: return <Building size={14} />;
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12 max-w-5xl pb-20">
      <header className="space-y-2">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-100">
            <Workflow size={24} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter text-slate-900">Selection Journey</h2>
        </div>
        <p className="text-slate-500 font-medium">Precision selection stages & assessment rounds at {company.name}</p>
      </header>

      {company.rounds && company.rounds.length > 0 ? (
        <div className="relative pl-12 space-y-16 before:content-[''] before:absolute before:left-[15px] before:top-2 before:bottom-0 before:w-1 before:bg-gradient-to-b before:from-blue-600 before:to-transparent">
          {company.rounds.map((round, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              key={round.id}
              className="relative"
            >
              {/* Timeline Connector */}
              <div className="absolute -left-[2.1rem] top-2 w-8 h-8 rounded-full bg-white border-4 border-blue-600 z-10 shadow-lg shadow-blue-100 flex items-center justify-center font-black text-[10px] text-blue-600">
                {round.id}
              </div>
              
              <div className="apple-glass rounded-[2.5rem] border-white/60 shadow-xl overflow-hidden group">
                <div className="p-8 border-b border-white/40 flex flex-wrap items-center justify-between gap-6 bg-white/40">
                  <div className="space-y-2">
                    <h3 className="text-2xl font-black tracking-tight text-slate-900 leading-none">
                      {round.name}
                    </h3>
                    <div className="flex items-center gap-4 pt-1 font-bold">
                      <span className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-[10px] uppercase tracking-widest shadow-md shadow-blue-100">
                        {getRoundIcon(round.type)} {round.type}
                      </span>
                      <span className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-[10px] uppercase tracking-widest">
                        {getModeIcon(round.mode)} {round.mode}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-10 space-y-10">
                  {round.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-8 animate-in slide-in-from-right duration-500">
                      <div className="flex flex-col md:flex-row md:items-center gap-6">
                        <div className="min-w-[180px]">
                           <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Core Assessment</h4>
                           <p className="text-xl font-black text-slate-900 tracking-tight">{skill.name}</p>
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                          {skill.topics.map(topic => (
                            <span key={topic} className="px-4 py-2 bg-white/60 border border-white/60 rounded-xl text-xs font-bold text-slate-600 shadow-sm">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="apple-glass-dark p-8 rounded-[2rem] border-white/10 shadow-inner relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none -mr-4 -mt-4">
                           <Monitor size={100} />
                        </div>
                        <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em] mb-6">Candidate Inquiry Template</p>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-transparent">
                          {skill.questions.map((q, qIdx) => (
                            <li key={qIdx} className="flex gap-4 p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm shadow-xl transition-all hover:bg-white/10 group/item">
                              <span className="font-black text-blue-500 text-lg leading-none mt-1 select-none opacity-40">Q.</span>
                              <span className="text-slate-200 text-sm font-semibold leading-relaxed group-hover/item:text-white transition-colors">"{q}"</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      {sIdx < round.skills.length - 1 && <div className="h-px w-full bg-white/20" />}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="apple-glass p-20 rounded-[3rem] text-center space-y-4 border-dashed">
          <Workflow className="mx-auto text-slate-200 mb-2" size={64} />
          <p className="text-slate-400 font-bold tracking-tight uppercase text-xs tracking-[0.3em]">Lifecycle Data Refactoring</p>
          <p className="text-slate-500 font-medium">Selection methodology for this organization is currently undergoing a scheduled maintenance. Please check back shortly.</p>
        </div>
      )}
    </div>
  );
};

export default CompanyRounds;
