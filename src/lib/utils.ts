import { CompanyCategory, companies } from '../data/mockData';

export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

export const getCategoryColor = (category: CompanyCategory) => {
  switch (category) {
    case 'Marquee': return 'bg-purple-500/10 text-purple-600 border-purple-500/20';
    case 'SuperDream': return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
    case 'Dream': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
    case 'Regular': return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
    default: return 'bg-slate-500/10 text-slate-600 border-slate-500/20';
  }
};
