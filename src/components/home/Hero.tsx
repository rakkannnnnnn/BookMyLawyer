'use client';

import { useState } from 'react';
import { Search, MapPin, Navigation, ArrowRight, Scale } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleDetectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        // In a real app, we'd use reverse geocoding here
        setLocation("New Delhi, Delhi");
      });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex items-center pt-10 overflow-hidden bg-primary">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/10 -skew-x-12 translate-x-1/4 z-0" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/20 rounded-full blur-3xl z-0" />

      {/* Hero Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Find Trusted Legal Experts <br className="hidden md:block"/> Near You
            </h1>
            <p className="text-xl text-blue-100/80 max-w-2xl mx-auto font-medium">
              Access India's most prestigious legal network. From Supreme Court advocates to corporate consultants.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="bg-white p-3 rounded-[2rem] shadow-2xl flex flex-col md:flex-row items-center gap-3 max-w-4xl mx-auto"
          >
            <div className="flex items-center w-full px-6 border-b md:border-b-0 md:border-r border-slate-100 py-4">
              <Search className="h-6 w-6 text-slate-400 mr-4" />
              <input 
                type="text" 
                placeholder="Name or Specialization" 
                className="w-full border-none focus:ring-0 text-lg text-primary outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center w-full px-6 py-4">
              <MapPin className="h-6 w-6 text-slate-400 mr-4" />
              <input 
                type="text" 
                placeholder="City" 
                className="w-full border-none focus:ring-0 text-lg text-primary outline-none"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
              <button onClick={handleDetectLocation} className="text-secondary hover:text-secondary-dark transition-colors">
                <Navigation className="h-5 w-5" />
              </button>
            </div>
            <button className="w-full md:w-auto btn-secondary whitespace-nowrap px-10 py-5 rounded-2xl text-lg flex items-center justify-center space-x-2">
              <span>Search Now</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </motion.div>

          {/* Quick Stats */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 pt-8"
          >
            {[
              { label: 'Verified Lawyers', value: '10,000+' },
              { label: 'Consultations', value: '500k+' },
              { label: 'Success Rate', value: '98%' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-blue-200 uppercase tracking-widest font-bold">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
