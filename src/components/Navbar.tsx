'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Scale, Search, User, Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-md' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-secondary p-1.5 rounded-lg">
              <Scale className="h-6 w-6 text-primary" />
            </div>
            <span className={`text-xl font-bold tracking-tight ${scrolled ? 'text-primary' : 'text-primary'}`}>
              BookMy<span className="text-secondary">Lawyer</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/lawyers" className="text-primary font-medium hover:text-secondary transition-colors">Find Lawyers</Link>
            <Link href="/categories" className="text-primary font-medium hover:text-secondary transition-colors">Categories</Link>
            <Link href="/about" className="text-primary font-medium hover:text-secondary transition-colors">About Us</Link>
            <Link href="/blog" className="text-primary font-medium hover:text-secondary transition-colors">Legal Resources</Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <button className="flex items-center space-x-1 text-primary hover:text-secondary transition-colors">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-medium">Detect Location</span>
            </button>
            <Link href="/login" className="flex items-center space-x-1 text-primary font-semibold hover:text-secondary px-4 py-2">
              <User className="h-5 w-5" />
              <span>Login</span>
            </Link>
            <Link href="/register" className="btn-secondary">
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              <Link href="/lawyers" onClick={() => setIsOpen(false)} className="text-lg font-medium text-primary">Find Lawyers</Link>
              <Link href="/categories" onClick={() => setIsOpen(false)} className="text-lg font-medium text-primary">Categories</Link>
              <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-medium text-primary">About Us</Link>
              <Link href="/blog" onClick={() => setIsOpen(false)} className="text-lg font-medium text-primary">Legal Resources</Link>
              <hr />
              <div className="flex flex-col space-y-4">
                <Link href="/login" onClick={() => setIsOpen(false)} className="text-primary font-semibold text-center py-2">Login</Link>
                <Link href="/register" onClick={() => setIsOpen(false)} className="btn-secondary text-center">Sign Up</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
