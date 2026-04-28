'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Filter, Star, Clock, ShieldCheck, ChevronDown, LayoutGrid, Map as MapIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// Mock categories for filter
const categories = [
  'Family Lawyer', 'Criminal Lawyer', 'Civil Lawyer', 'Property Lawyer', 
  'Divorce Lawyer', 'Consumer Lawyer', 'Traffic Lawyer', 'Corporate Lawyer',
  'Cyber Crime', 'Tax Lawyer', 'Real Estate', 'Legal Notices'
];

const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune'];

const LawyerListings = () => {
  const [view, setView] = useState<'grid' | 'map'>('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Dummy data for listings
  const lawyers = Array(8).fill(null).map((_, i) => ({
    id: `${i + 1}`,
    name: `Adv. ${['Rajesh Kumar', 'Sneha Gupta', 'Vikram Singh', 'Ananya Reddy', 'Amit Shah', 'Priya Iyer'][i % 6]}`,
    category: categories[i % categories.length],
    experience: 10 + i,
    rating: (4.5 + (i % 5) * 0.1).toFixed(1),
    reviews: 45 + i * 10,
    fee: 1500 + i * 500,
    city: cities[i % cities.length],
    photo: `https://i.pravatar.cc/150?u=${i + 10}`,
    verified: true,
    languages: ['English', 'Hindi', 'Marathi']
  }));

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Search Header */}
      <div className="bg-primary pt-12 pb-24 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Find the Right Legal Expert</h1>
          
          <div className="bg-white p-2 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-2">
            <div className="flex-1 flex items-center px-4 py-3 space-x-3 border-b md:border-b-0 md:border-r border-gray-100 w-full">
              <Search className="h-5 w-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by name, expertise or keyword..." 
                className="flex-1 outline-none text-primary placeholder:text-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-3 space-x-3 w-full">
              <MapPin className="h-5 w-5 text-gray-400" />
              <select className="flex-1 outline-none text-primary bg-transparent appearance-none">
                <option value="">All Locations</option>
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <button className="w-full md:w-auto btn-secondary">
              Search Lawyers
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-primary">Filters</h3>
                <button className="text-secondary text-sm font-medium">Reset</button>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Practice Area</h4>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center space-x-3 cursor-pointer group">
                        <input type="checkbox" className="rounded border-gray-300 text-secondary focus:ring-secondary" />
                        <span className="text-gray-600 group-hover:text-primary transition-colors">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <hr className="border-gray-100" />

                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Experience</h4>
                  <select className="w-full p-2 rounded-lg border border-gray-200 text-gray-600 outline-none focus:border-secondary">
                    <option>Any Experience</option>
                    <option>5+ Years</option>
                    <option>10+ Years</option>
                    <option>15+ Years</option>
                    <option>20+ Years</option>
                  </select>
                </div>

                <hr className="border-gray-100" />

                <div>
                  <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Consultation Fee</h4>
                  <div className="space-y-2">
                    {['Free', 'Under ₹1000', '₹1000 - ₹2500', '₹2500+'].map(price => (
                      <label key={price} className="flex items-center space-x-3 cursor-pointer">
                        <input type="radio" name="price" className="text-secondary focus:ring-secondary" />
                        <span className="text-gray-600">{price}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-6">
            {/* View Controls */}
            <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <p className="text-gray-500 font-medium">Showing <span className="text-primary font-bold">{lawyers.length}</span> results</p>
              
              <div className="flex items-center space-x-4">
                <div className="flex bg-gray-100 p-1 rounded-xl">
                  <button 
                    onClick={() => setView('grid')}
                    className={`p-2 rounded-lg transition-all ${view === 'grid' ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}
                  >
                    <LayoutGrid className="h-5 w-5" />
                  </button>
                  <button 
                    onClick={() => setView('map')}
                    className={`p-2 rounded-lg transition-all ${view === 'map' ? 'bg-white shadow-sm text-primary' : 'text-gray-400'}`}
                  >
                    <MapIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Lawyer Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {lawyers.map((lawyer, i) => (
                <motion.div
                  key={lawyer.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="flex gap-6">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                      <img src={lawyer.photo} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="flex items-center text-secondary">
                          <Star className="h-3 w-3 fill-current" />
                          <span className="text-xs font-bold ml-1">{lawyer.rating}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">• {lawyer.reviews} Reviews</span>
                      </div>
                      <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors">{lawyer.name}</h3>
                      <p className="text-sm text-gray-500 font-medium">{lawyer.category} • {lawyer.city}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-xs font-medium">Consultation Fee</p>
                      <p className="text-2xl font-bold text-primary">₹{lawyer.fee}</p>
                    </div>
                    <div className="flex space-x-3">
                      <Link href={`/lawyers/${lawyer.id}`} className="px-6 py-2 rounded-xl font-bold text-primary bg-gray-100 hover:bg-gray-200 transition-colors">
                        Profile
                      </Link>
                      <Link href={`/lawyers/${lawyer.id}`} className="btn-secondary px-6 py-2 rounded-xl">
                        Book
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Pagination Placeholder */}
            <div className="flex justify-center mt-12">
              <button className="bg-white border border-gray-200 px-8 py-3 rounded-xl font-bold text-primary hover:bg-gray-50 transition-colors">
                Load More Lawyers
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Modal */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/50 lg:hidden"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="absolute right-0 top-0 h-full w-full max-w-xs bg-white p-6 shadow-2xl overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-primary">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 bg-gray-100 rounded-full">
                  <X className="h-6 w-6 text-primary" />
                </button>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h4 className="font-bold text-primary mb-4">Practice Area</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {categories.map(cat => (
                      <label key={cat} className="flex items-center space-x-3">
                        <input type="checkbox" className="rounded border-gray-300 text-secondary" />
                        <span className="text-gray-600">{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>
                <button className="btn-primary w-full py-4 mt-6">Apply Filters</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LawyerListings;
