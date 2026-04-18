import React, { useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, MapPin, Users, Calendar, ArrowRight, Building2 } from 'lucide-react';
import { companies, CompanyCategory } from '../data/mockData';
import { getCategoryColor } from '../lib/utils';

const Companies = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const categoryFilter = searchParams.get('category') as CompanyCategory | 'All' | null;

  const filteredCompanies = useMemo(() => {
    return companies.filter(c => {
      const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !categoryFilter || categoryFilter === 'All' || c.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categoryFilter]);

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black tracking-tighter text-slate-900">Recruiting Companies</h2>
          <p className="text-slate-500 font-medium">
            {categoryFilter && categoryFilter !== 'All' 
              ? `Showing ${categoryFilter} grade organizations` 
              : 'The full catalog of our recruitment partner network'}
          </p>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 group w-full">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search organizations by name or industry..."
            className="w-full pl-14 pr-6 py-4 bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:bg-white shadow-sm transition-all text-lg font-medium tracking-tight"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {categoryFilter && categoryFilter !== 'All' && (
          <div className={`px-6 py-4 rounded-2xl border flex items-center gap-3 font-bold text-sm shadow-sm backdrop-blur-md ${getCategoryColor(categoryFilter)}`}>
            <Building2 size={18} />
            {categoryFilter}
            <button 
              onClick={() => navigate('/companies')}
              className="ml-3 p-1 hover:bg-black/5 rounded-full transition-colors"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Companies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredCompanies.length > 0 ? filteredCompanies.map((company) => (
          <motion.div
            layout
            key={company.id}
            onClick={() => navigate(`/companies/${company.id}`)}
            className="apple-card p-8 flex flex-col h-full group cursor-pointer"
          >
            <div className="w-20 h-20 bg-white/50 rounded-[1.5rem] mb-6 flex items-center justify-center p-4 border border-white/60 shadow-inner group-hover:scale-110 transition-transform">
              <img 
                src={company.logo} 
                alt={company.name} 
                className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-500" 
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="font-black text-2xl text-slate-900 leading-none group-hover:text-blue-600 transition-colors tracking-tighter">
                  {company.name}
                </h3>
              </div>
              
              <div className="space-y-3 text-[13px] font-bold text-slate-400">
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-md bg-slate-100 text-slate-400">
                    <Calendar size={12} />
                  </div>
                  <span>Est: {company.established}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-md bg-slate-100 text-slate-400">
                    <Building2 size={12} />
                  </div>
                  <span>{company.nature}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="p-1 rounded-md bg-slate-100 text-slate-400">
                    <Users size={12} />
                  </div>
                  <span>{company.employees}</span>
                </div>
                <div className="flex items-center gap-2.5 pt-2">
                  <MapPin size={12} className="text-blue-500" />
                  <span className="truncate text-slate-600">{company.hq}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/20 flex items-center justify-between text-blue-600 font-bold text-xs uppercase tracking-widest">
              <span>Intel Profile</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full py-32 text-center space-y-6 apple-glass rounded-[3rem]">
            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300 shadow-inner border border-white">
              <Search size={40} />
            </div>
            <div className="max-w-md mx-auto">
              <p className="text-2xl font-black text-slate-900 tracking-tight">No organizations matched</p>
              <p className="text-slate-500 font-medium mt-2">Try adjusting your filters or search term to discover other recruiting partners.</p>
              <button 
                onClick={() => { setSearchTerm(''); navigate('/companies'); }}
                className="mt-6 apple-button apple-button-secondary text-sm"
              >
                Reset Exploration
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;
