'use client';

import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Scale, Globe, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Left: Branding & Visual */}
      <div className="hidden md:flex md:w-1/2 bg-primary relative overflow-hidden flex-col justify-between p-16 text-white">
        <div className="absolute top-0 right-0 w-full h-full bg-secondary/5 -skew-x-12 translate-x-1/2" />
        
        <Link href="/" className="flex items-center space-x-2 relative z-10">
          <div className="bg-secondary p-2 rounded-xl">
            <Scale className="h-8 w-8 text-primary" />
          </div>
          <span className="text-3xl font-bold tracking-tight">BookMy<span className="text-secondary">Lawyer</span></span>
        </Link>

        <div className="relative z-10 space-y-8 max-w-lg">
          <h1 className="text-5xl font-bold leading-tight">Secure Access to <br /> <span className="text-secondary">Legal Excellence</span></h1>
          <p className="text-xl text-gray-400">Login to manage your consultations, chat with lawyers, and track your case history in one secure place.</p>
          
          <div className="space-y-6 pt-12">
            {[
              'End-to-end encrypted consultations',
              'Verified lawyers across 50+ categories',
              'Secure payment protection'
            ].map(feature => (
              <div key={feature} className="flex items-center space-x-3">
                <ShieldCheck className="h-6 w-6 text-secondary" />
                <span className="font-bold text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-gray-500 text-sm">
          © 2026 BookMyLawyer India. All rights reserved.
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 bg-gray-50 md:bg-white">
        <div className="w-full max-w-md space-y-12">
          <div className="md:hidden flex flex-col items-center mb-12">
            <div className="bg-secondary p-2 rounded-xl mb-4">
              <Scale className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-primary">BookMyLawyer</h1>
          </div>

          <div className="space-y-2">
            <h2 className="text-4xl font-black text-primary">Login</h2>
            <p className="text-gray-400 font-medium">Welcome back! Please enter your details.</p>
          </div>

          <form className="space-y-6">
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
              <div className="flex items-center justify-between px-1">
                <label className="text-sm font-bold text-primary">Password</label>
                <Link href="/forgot-password" className="text-xs font-bold text-secondary hover:underline">Forgot password?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-secondary transition-colors" />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all font-medium" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-primary"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-3 px-1">
              <input type="checkbox" className="rounded border-gray-300 text-secondary focus:ring-secondary h-4 w-4" />
              <span className="text-sm text-gray-600 font-medium">Remember me for 30 days</span>
            </div>

            <button className="btn-primary w-full py-5 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20 flex items-center justify-center space-x-3">
              <span>Sign In</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest text-gray-400 bg-white px-4">Or continue with</div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button className="flex items-center justify-center space-x-3 border-2 border-gray-50 py-4 rounded-2xl hover:bg-gray-50 hover:border-gray-100 transition-all font-bold text-primary">
              <Globe className="h-5 w-5" />
              <span>Sign in with Google</span>
            </button>
          </div>

          <p className="text-center text-gray-500 font-medium">
            Don't have an account? <Link href="/register" className="text-secondary font-bold hover:underline">Sign up for free</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
