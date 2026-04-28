'use client';

import { 
  Users, Gavel, Home, Briefcase, ShieldAlert, Heart, ShoppingBag, 
  Car, ShieldCheck, Database, Landmark, Building2, FileText, Globe,
  Scale, Zap, Search, ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const categories = [
  { name: 'Family Lawyer', icon: Users, count: 120, description: 'Divorce, child custody, alimony, and domestic violence matters.' },
  { name: 'Criminal Lawyer', icon: Gavel, count: 85, description: 'Bail, criminal defense, white-collar crimes, and cyber offenses.' },
  { name: 'Civil Lawyer', icon: Briefcase, count: 150, description: 'Property disputes, contract violations, and recovery suits.' },
  { name: 'Property Lawyer', icon: Home, count: 200, description: 'Real estate transactions, title verification, and RERA matters.' },
  { name: 'Divorce Lawyer', icon: Heart, count: 95, description: 'Mutual consent divorce, contested divorce, and maintenance.' },
  { name: 'Consumer Lawyer', icon: ShoppingBag, count: 60, description: 'Deficiency in service, product liability, and consumer forum cases.' },
  { name: 'Traffic Lawyer', icon: Car, count: 40, description: 'Motor accident claims, traffic violations, and RTO matters.' },
  { name: 'Corporate Lawyer', icon: Building2, count: 110, description: 'Company registration, mergers, acquisitions, and compliance.' },
  { name: 'Cyber Crime', icon: Database, count: 75, description: 'Data theft, phishing, cyber stalking, and online fraud cases.' },
  { name: 'Tax Lawyer', icon: Landmark, count: 55, description: 'Income tax, GST, tax litigation, and wealth management.' },
  { name: 'Real Estate', icon: Globe, count: 130, description: 'Commercial property, leasing, and residential projects.' },
  { name: 'Legal Notices', icon: FileText, count: 300, description: 'Drafting and sending legal notices for various disputes.' },
  { name: 'Startup Lawyer', icon: Zap, count: 45, description: 'Founder agreements, IP protection, and funding rounds.' },
  { name: 'Immigration', icon: Globe, count: 35, description: 'Visa assistance, citizenship, and residency matters.' },
  { name: 'Employment', icon: Users, count: 80, description: 'Labor disputes, employment contracts, and workplace harassment.' },
  { name: 'Insurance', icon: ShieldCheck, count: 50, description: 'Claim rejection, policy disputes, and consumer protection.' },
];

const CategoriesPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/5 -skew-x-12 translate-x-1/4" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold">Legal Expertise for Every Need</h1>
            <p className="text-xl text-gray-400">
              Browse our comprehensive list of legal practice areas and find the perfect expert for your case.
            </p>
            
            <div className="bg-white p-2 rounded-2xl shadow-2xl flex items-center max-w-xl mx-auto">
              <Search className="h-5 w-5 text-gray-400 ml-4" />
              <input 
                type="text" 
                placeholder="Search practice areas..." 
                className="flex-1 p-3 outline-none text-primary"
              />
              <button className="btn-secondary px-6 py-3 rounded-xl">Search</button>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:border-secondary transition-all duration-300 group flex flex-col"
            >
              <div className="bg-gray-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:scale-110 transition-all duration-300">
                <cat.icon className="h-8 w-8 text-primary group-hover:text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">{cat.name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1">
                {cat.description}
              </p>
              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{cat.count} Lawyers</span>
                <Link href={`/lawyers?category=${encodeURIComponent(cat.name)}`} className="text-primary hover:text-secondary transition-colors">
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Need Help Section */}
      <div className="container mx-auto px-4 md:px-6 mt-24">
        <div className="bg-primary-light rounded-[3rem] p-12 text-center space-y-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Not sure which category fits your case?</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our AI Legal Assistant can help you categorize your issue and recommend the best lawyers automatically.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="btn-secondary">Ask AI Assistant</button>
              <button className="px-8 py-4 rounded-xl border border-white/20 text-white font-bold hover:bg-white/5 transition-colors">
                Talk to Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoriesPage;
