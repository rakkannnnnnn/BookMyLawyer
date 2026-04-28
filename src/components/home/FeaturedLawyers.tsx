'use client';

import { Star, ShieldCheck, MapPin, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const lawyers = [
  {
    id: '1',
    name: 'Adv. Rajesh Kumar',
    category: 'Criminal Lawyer',
    experience: 15,
    rating: 4.9,
    reviews: 124,
    fee: 2500,
    city: 'Mumbai',
    photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '2',
    name: 'Adv. Sneha Gupta',
    category: 'Family Lawyer',
    experience: 10,
    rating: 4.8,
    reviews: 89,
    fee: 1500,
    city: 'Delhi',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '3',
    name: 'Adv. Vikram Singh',
    category: 'Property Lawyer',
    experience: 12,
    rating: 4.7,
    reviews: 156,
    fee: 3000,
    city: 'Bangalore',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    verified: true
  },
  {
    id: '4',
    name: 'Adv. Ananya Reddy',
    category: 'Corporate Lawyer',
    experience: 8,
    rating: 4.9,
    reviews: 45,
    fee: 5000,
    city: 'Hyderabad',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    verified: true
  }
];

const FeaturedLawyers = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold text-primary mb-4">Top Rated Lawyers</h2>
            <p className="text-gray-600 text-lg">
              Our most recommended legal experts based on client feedback and case success rates.
            </p>
          </div>
          <Link href="/lawyers" className="flex items-center space-x-2 text-secondary font-bold hover:translate-x-2 transition-transform">
            <span>View All Experts</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {lawyers.map((lawyer, index) => (
            <motion.div
              key={lawyer.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={lawyer.photo} 
                  alt={lawyer.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary flex items-center space-x-1">
                  <Star className="h-3 w-3 text-secondary fill-secondary" />
                  <span>{lawyer.rating}</span>
                </div>
              </div>

              <div className="p-8 space-y-6 flex-grow flex flex-col">
                <div className="flex items-center gap-3">
                  <span className="bg-primary text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest">
                    {lawyer.experience}+ Years Exp
                  </span>
                  <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    <ShieldCheck className="h-3.5 w-3.5 text-blue-800" />
                    <span className="text-[10px] font-black text-blue-800 uppercase tracking-widest">Verified</span>
                  </div>
                </div>

                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors leading-tight">
                    {lawyer.name}
                  </h3>
                  <p className="text-gray-500 font-medium">{lawyer.category} • {lawyer.city}</p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Consultation Fee</p>
                    <p className="text-2xl font-black text-primary">₹{lawyer.fee}</p>
                  </div>
                  <Link href={`/lawyers/${lawyer.id}`}>
                    <button className="bg-secondary text-white px-8 py-3 rounded-xl text-sm hover:opacity-90 transition-opacity">
                      Book Now
                    </button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedLawyers;
