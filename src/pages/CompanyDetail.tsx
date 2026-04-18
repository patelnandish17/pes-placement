import React, { useState } from 'react';
import { useParams, Routes, Route, useNavigate, useLocation, NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Calendar, 
  Users, 
  BrainCircuit, 
  Workflow, 
  Lightbulb, 
  ArrowLeft,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { companies } from '../data/mockData';
import CompanySkillSets from './CompanySkillSets';
import CompanyRounds from './CompanyRounds';
import CompanyInnovX from './CompanyInnovX';

const CompanyDetail = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const company = companies.find(c => c.id === companyId);

  if (!company) {
    return (
      <div className="h-[80vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold">Company Not Found</h2>
        <button onClick={() => navigate('/companies')} className="text-blue-600 font-medium">Back to All Companies</button>
      </div>
    );
  }

  const tabs = Object.keys(company.tabs || {});
  const [activeTab, setActiveTab] = useState(tabs[0] || 'Overview');

  // Common Header component used in sub-pages too
  const CommonHeader = ({ compact = false }: { compact?: boolean }) => (
    <div className={`apple-glass transition-all duration-300 overflow-hidden ${compact ? 'rounded-3xl mb-4' : 'rounded-[2.5rem] p-10 mb-8 border-white/60 shadow-2xl shadow-slate-200/50'}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="flex items-center gap-8">
          <div className={`${compact ? 'w-16 h-16 p-3' : 'w-32 h-32 p-6'} bg-white/80 border border-white/60 rounded-[1.5rem] flex items-center justify-center shadow-inner group-hover:rotate-3 transition-transform`}>
            <img src={company.logo} alt={company.name} className="max-w-full max-h-full object-contain" referrerPolicy="no-referrer" />
          </div>
          <div>
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/companies')} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/40 hover:bg-white/80 text-slate-400 hover:text-blue-600 transition-all border border-white/40">
                <ArrowLeft size={18} />
              </button>
              <h1 className={`${compact ? 'text-2xl' : 'text-5xl'} font-black tracking-tighter text-slate-900`}>{company.name}</h1>
            </div>
            <div className={`flex flex-wrap items-center gap-x-8 gap-y-3 mt-4 text-slate-500 font-bold ${compact ? 'text-xs' : 'text-sm'}`}>
              <div className="flex items-center gap-2"><MapPin size={16} className="text-blue-500" /> {company.hq}</div>
              <div className="flex items-center gap-2"><Calendar size={16} className="text-blue-500" /> Est. {company.established}</div>
              <div className="flex items-center gap-2"><Users size={16} className="text-blue-500" /> {company.employees} Global Staff</div>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="flex items-center gap-3">
            <NavLink to={`/companies/${company.id}/skills`} className="apple-button apple-button-secondary border border-white flex items-center gap-2 py-3">
              <BrainCircuit size={18} /> Skill Map
            </NavLink>
            <NavLink to={`/companies/${company.id}/process`} className="apple-button apple-button-secondary border border-white flex items-center gap-2 py-3">
              <Workflow size={18} /> Rounds
            </NavLink>
            <NavLink to={`/companies/${company.id}/innovx`} className="apple-button apple-button-primary flex items-center gap-2 py-3">
              <Lightbulb size={18} /> Insights
            </NavLink>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
      <Routes>
        <Route index element={
          <>
            <CommonHeader />
            
            {/* Tabs Navigation */}
            <div className="flex border-b border-gray-200 mb-8 overflow-x-auto gap-8 no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold transition-all relative ${activeTab === tab ? 'text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              ))}
            </div>

            {/* Content Area */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="apple-glass p-12 rounded-[2.5rem] border-white/60 shadow-xl min-h-[500px]"
              >
                <div className="max-w-4xl space-y-10">
                  <header className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner">
                      <ChevronRight size={28} />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight text-slate-900">{activeTab}</h2>
                  </header>
                  
                  <div className="text-xl text-slate-600 leading-relaxed prose prose-blue font-medium">
                    {company.tabs[activeTab]}
                  </div>

                  {/* Visual Intelligence Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
                     <div className="p-8 bg-white/40 rounded-[2rem] border border-white/60 shadow-inner">
                        <div className="flex items-center gap-3 mb-6 font-black text-slate-900 uppercase tracking-widest text-sm">
                          <Building2 className="text-blue-500" size={20} />
                          Quick Insights
                        </div>
                        <ul className="space-y-4">
                          <li className="flex items-center gap-3 text-sm font-bold text-slate-600">
                            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-200" />
                            Global HQ: {company.hq}
                          </li>
                          <li className="flex items-center gap-3 text-sm font-bold text-slate-600">
                            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-lg shadow-blue-200" />
                            Market Size: Large (Tier 1)
                          </li>
                        </ul>
                     </div>
                     <div className="p-8 bg-white/40 rounded-[2rem] border border-white/60 shadow-inner flex flex-col justify-between group">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Official Resources</p>
                          <h4 className="font-black text-2xl mt-2 tracking-tighter text-slate-900">Connect with {company.name}</h4>
                        </div>
                        <div className="flex gap-6 mt-8">
                           <button className="flex items-center gap-2 text-blue-600 font-black hover:translate-x-1 transition-transform uppercase tracking-widest text-[10px]">
                              Website <ExternalLink size={14} />
                           </button>
                           <button className="flex items-center gap-2 text-blue-600 font-black hover:translate-x-1 transition-transform uppercase tracking-widest text-[10px]">
                              Careers <ExternalLink size={14} />
                           </button>
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </>
        } />
        
        {/* Dynamic Context Header for Sub-pages */}
        <Route path="*" element={
          <div className="space-y-6">
            <div className="sticky top-0 z-40">
              <CommonHeader compact />
              <div className="bg-white border-b border-gray-100 px-6 py-2 flex items-center gap-8 text-sm font-bold text-gray-400">
                <NavLink to={`/companies/${companyId}/skills`} className={({isActive}) => isActive ? 'text-blue-600 border-b-2 border-blue-600 py-2' : 'hover:text-gray-600 py-2'}>Skill Sets</NavLink>
                <NavLink to={`/companies/${companyId}/process`} className={({isActive}) => isActive ? 'text-blue-600 border-b-2 border-blue-600 py-2' : 'hover:text-gray-600 py-2'}>Hiring Rounds</NavLink>
                <NavLink to={`/companies/${companyId}/innovx`} className={({isActive}) => isActive ? 'text-blue-600 border-b-2 border-blue-600 py-2' : 'hover:text-gray-600 py-2'}>INNOVX</NavLink>
              </div>
            </div>
            
            <Routes>
              <Route path="skills" element={<CompanySkillSets />} />
              <Route path="process" element={<CompanyRounds />} />
              <Route path="innovx" element={<CompanyInnovX />} />
            </Routes>
          </div>
        } />
      </Routes>
    </div>
  );
};

export default CompanyDetail;
