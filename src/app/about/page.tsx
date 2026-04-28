'use client';

import { Scale, Users, ShieldCheck, Globe, Trophy, Zap, Heart, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const AboutPage = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-gray-50">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-1/4" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-primary leading-tight">
                Our Mission is to <br /> <span className="text-secondary">Democratize Justice</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                BookMyLawyer was founded with a simple vision: to make expert legal advice accessible, transparent, and affordable for every citizen in India.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Verified Lawyers', value: '10,000+' },
              { label: 'Consultations Done', value: '500k+' },
              { label: 'Cities Covered', value: '50+' },
              { label: 'Success Rate', value: '98%' },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <p className="text-4xl font-black text-primary">{stat.value}</p>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&q=80&w=1000" 
                className="rounded-[3rem] shadow-2xl relative z-10" 
                alt="Our Story"
              />
              <div className="absolute -bottom-10 -right-10 bg-secondary p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <Scale className="h-12 w-12 text-primary" />
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-primary">The BookMyLawyer Story</h2>
              <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
                <p>
                  In a country as vast as India, navigating the legal system can be overwhelming. Traditional ways of finding a lawyer through word-of-mouth are often unreliable and lack transparency in pricing and expertise.
                </p>
                <p>
                  We saw an opportunity to bridge this gap using technology. By creating a platform where lawyers are verified, reviews are authentic, and pricing is upfront, we've empowered thousands of people to take control of their legal matters.
                </p>
                <p>
                  Today, BookMyLawyer is India's most trusted legal marketplace, connecting individuals and businesses with top-tier legal talent across the country.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-6 pt-6">
                {[
                  'Verified Profiles', 'Transparent Fees', 'Expert Support', 'Secure Communication'
                ].map(item => (
                  <div key={item} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-secondary" />
                    <span className="font-bold text-primary">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-primary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6">Our Core Values</h2>
            <p className="text-gray-400 text-lg">The principles that guide everything we do at BookMyLawyer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Integrity', icon: ShieldCheck, desc: 'We maintain the highest standards of ethics and transparency in all our dealings.' },
              { title: 'Accessibility', icon: Globe, desc: 'Quality legal counsel should be available to everyone, regardless of location or budget.' },
              { title: 'Innovation', icon: Zap, desc: 'We continuously push the boundaries of legal-tech to simplify complex processes.' }
            ].map((value, i) => (
              <div key={i} className="bg-primary-light p-10 rounded-[2.5rem] border border-white/5 space-y-6 text-center group hover:border-secondary transition-all">
                <div className="bg-secondary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-secondary transition-all">
                  <value.icon className="h-8 w-8 text-secondary group-hover:text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
