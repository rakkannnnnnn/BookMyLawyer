'use client';

import { useState } from 'react';
import { User, Mail, Lock, Scale, ArrowRight, ShieldCheck, CheckCircle, Briefcase } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const RegisterPage = () => {
  const [role, setRole] = useState<'user' | 'lawyer'>('user');

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left: Branding & Benefits */}
      <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden flex-col justify-between p-16 text-white">
        <div className="absolute bottom-0 left-0 w-full h-full bg-secondary/5 skew-x-12 -translate-x-1/2" />
        
        <Link href="/" className="flex items-center space-x-2 relative z-10">
          <div className="bg-secondary p-2 rounded-xl">
            <Scale className="h-8 w-8 text-primary" />
          </div>
          <span className="text-3xl font-bold tracking-tight">BookMy<span className="text-secondary">Lawyer</span></span>
        </Link>

        <div className="relative z-10 space-y-8 max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">Start Your <br /> <span className="text-secondary">Legal Journey</span></h1>
          <p className="text-xl text-gray-400">Join India's most trusted legal marketplace today. Whether you need help or want to provide it, we have you covered.</p>
          
          <div className="space-y-6 pt-12">
            {[
              'Quick and easy registration process',
              'Access to top legal experts nationwide',
              'Integrated case management tools'
            ].map(feature => (
              <div key={feature} className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-secondary" />
                <span className="font-bold text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-gray-500 text-sm">
          Protected by industry-standard encryption.
        </div>
      </div>

      {/* Right: Register Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 bg-gray-50 md:bg-white overflow-y-auto">
        <div className="w-full max-w-md space-y-10 py-12">
          <div className="space-y-2">
            <h2 className="text-4xl font-black text-primary">Create Account</h2>
            <p className="text-gray-400 font-medium">Join our community of legal seekers and experts.</p>
          </div>

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setRole('user')}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center space-y-2 transition-all ${role === 'user' ? 'border-secondary bg-secondary/5 text-primary shadow-lg shadow-secondary/10' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
            >
              <User className={`h-6 w-6 ${role === 'user' ? 'text-secondary' : ''}`} />
              <span className="text-sm font-bold">Client / User</span>
            </button>
            <button 
              onClick={() => setRole('lawyer')}
              className={`p-4 rounded-2xl border-2 flex flex-col items-center space-y-2 transition-all ${role === 'lawyer' ? 'border-secondary bg-secondary/5 text-primary shadow-lg shadow-secondary/10' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
            >
              <Briefcase className={`h-6 w-6 ${role === 'lawyer' ? 'text-secondary' : ''}`} />
              <span className="text-sm font-bold">Lawyer / Expert</span>
            </button>
          </div>

          <form className="space-y-5">
            <div className="space-y-2">
              <label className="text-sm font-bold text-primary px-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-secondary transition-colors" />
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all font-medium" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-primary px-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-secondary transition-colors" />
                <input 
                  type="email" 
                  placeholder="name@company.com" 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all font-medium" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-primary px-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-secondary transition-colors" />
                <input 
                  type="password" 
                  placeholder="Create a strong password" 
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all font-medium" 
                />
              </div>
            </div>

            {role === 'lawyer' && (
              <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                <label className="text-sm font-bold text-primary px-1">Bar Council ID</label>
                <div className="relative group">
                  <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-secondary transition-colors" />
                  <input 
                    type="text" 
                    placeholder="e.g. BC/123/2020" 
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all font-medium" 
                  />
                </div>
              </div>
            )}

            <div className="space-y-4 pt-2">
              <p className="text-xs text-gray-500 text-center">
                By signing up, you agree to our <Link href="/terms" className="text-secondary font-bold hover:underline">Terms of Service</Link> and <Link href="/privacy" className="text-secondary font-bold hover:underline">Privacy Policy</Link>.
              </p>
              <button className="btn-primary w-full py-5 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 flex items-center justify-center space-x-3">
                <span>Create Account</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </form>

          <p className="text-center text-gray-500 font-medium">
            Already have an account? <Link href="/login" className="text-secondary font-bold hover:underline">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
