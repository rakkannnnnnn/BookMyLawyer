'use client';

import { 
  Users, Gavel, Home, Briefcase, ShieldAlert, Heart, ShoppingBag, 
  Car, ShieldCheck, Database, Landmark, Building2, FileText, Globe 
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const areas = [
  { name: 'Family Lawyer', icon: Users, color: 'bg-blue-500' },
  { name: 'Criminal Lawyer', icon: Gavel, color: 'bg-red-500' },
  { name: 'Civil Lawyer', icon: Briefcase, color: 'bg-indigo-500' },
  { name: 'Property Lawyer', icon: Home, color: 'bg-green-500' },
  { name: 'Divorce Lawyer', icon: Heart, color: 'bg-pink-500' },
  { name: 'Consumer Lawyer', icon: ShoppingBag, color: 'bg-orange-500' },
  { name: 'Traffic Lawyer', icon: Car, color: 'bg-yellow-500' },
  { name: 'Corporate Lawyer', icon: Building2, color: 'bg-cyan-500' },
  { name: 'Cyber Crime', icon: Database, color: 'bg-slate-700' },
  { name: 'Tax Lawyer', icon: Landmark, color: 'bg-emerald-600' },
  { name: 'Real Estate', icon: Globe, color: 'bg-teal-500' },
  { name: 'Legal Notices', icon: FileText, color: 'bg-violet-500' },
];

const PracticeAreas = () => {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto -mt-10 relative z-20 overflow-hidden">
      <div className="flex overflow-x-auto gap-4 scrollbar-hide pb-8 px-2">
        {areas.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="flex-shrink-0 flex flex-col items-center gap-3 bg-white rounded-3xl p-6 shadow-xl w-32 border border-slate-100 hover:border-secondary hover:shadow-2xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 rounded-full bg-slate-50 flex items-center justify-center text-primary group-hover:bg-secondary group-hover:text-white transition-all shadow-inner">
              <cat.icon className="h-6 w-6" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary text-center leading-tight">
              {cat.name.split(' ')[0]}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PracticeAreas;
