import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Building2, 
  BrainCircuit, 
  Workflow, 
  Lightbulb 
} from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
    { name: 'Companies', icon: Building2, path: '/companies' },
    { name: 'Hiring Skill Set', icon: BrainCircuit, path: '/skill-sets' },
    { name: 'Hiring Process', icon: Workflow, path: '/hiring-rounds' },
    { name: 'INNOVX', icon: Lightbulb, path: '/innovx' },
  ];

  return (
    <aside className="w-64 fixed left-6 top-6 bottom-6 z-50 overflow-y-auto apple-glass rounded-[2rem] p-4 flex flex-col">
      <div className="p-4 mb-4">
        <h1 className="text-xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-slate-200">P</div>
          <div className="leading-none">
            <span className="block text-xs uppercase tracking-[0.2em] text-blue-600 font-black mb-1">PES Portals</span>
            Analytics
          </div>
        </h1>
      </div>
      
      <nav className="flex-1 space-y-1.5 px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 text-sm font-semibold
              ${isActive 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-[1.02]' 
                : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'}
            `}
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                {item.name}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="mt-auto pt-6 px-2">
        <div className="p-4 rounded-3xl bg-white/40 border border-white/40 backdrop-blur-sm">
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">User Session</p>
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 border-2 border-white shadow-sm" />
             <div className="min-w-0">
               <p className="text-xs font-bold text-slate-700 truncate">Nandish Patel</p>
               <p className="text-[10px] text-slate-400 truncate">Administrator</p>
             </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
