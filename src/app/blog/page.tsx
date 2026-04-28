'use client';

import { Search, Calendar, User, ArrowRight, Tag, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const posts = [
  {
    id: 1,
    title: 'Understanding RERA: A Guide for Homebuyers in India',
    excerpt: 'The Real Estate Regulation and Development Act (RERA) was introduced to protect home buyers. Here is what you need to know...',
    category: 'Property Law',
    author: 'Adv. Sneha Gupta',
    date: 'Apr 20, 2026',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 2,
    title: '5 Common Legal Mistakes Startups Make (And How to Avoid Them)',
    excerpt: 'Starting a company is exciting, but legal pitfalls can derail your growth. From co-founder agreements to IP protection...',
    category: 'Corporate Law',
    author: 'Adv. Vikram Singh',
    date: 'Apr 18, 2026',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 3,
    title: 'New Digital Personal Data Protection Act: What it means for you',
    excerpt: 'The DPDP Act 2023 is a landmark legislation in India. It changes how businesses handle your data and what rights you have...',
    category: 'Cyber Crime',
    author: 'Adv. Rajesh Kumar',
    date: 'Apr 15, 2026',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 4,
    title: 'Mutual Consent Divorce in India: Process and Timeline',
    excerpt: 'Divorce is a difficult time. Mutual consent divorce is the fastest and least traumatic way to legally part ways...',
    category: 'Family Law',
    author: 'Adv. Meera Iyer',
    date: 'Apr 12, 2026',
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600'
  }
];

const BlogPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      {/* Header */}
      <div className="bg-primary text-white py-20">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold">Legal Resources & Insights</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Stay informed with the latest legal updates, guides, and expert opinions from top Indian lawyers.
          </p>
          
          <div className="bg-white p-2 rounded-2xl shadow-2xl flex items-center max-w-xl mx-auto">
            <Search className="h-5 w-5 text-gray-400 ml-4" />
            <input 
              type="text" 
              placeholder="Search articles, guides..." 
              className="flex-1 p-3 outline-none text-primary"
            />
            <button className="btn-secondary px-6 py-3 rounded-xl">Search</button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-secondary text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>
                  <div className="p-8 space-y-4">
                    <div className="flex items-center space-x-4 text-xs font-bold text-gray-400 uppercase tracking-widest">
                      <span className="flex items-center space-x-1"><Calendar className="h-3.5 w-3.5" /> <span>{post.date}</span></span>
                      <span className="flex items-center space-x-1"><User className="h-3.5 w-3.5" /> <span>{post.author}</span></span>
                    </div>
                    <h3 className="text-2xl font-bold text-primary group-hover:text-secondary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    <p className="text-gray-500 line-clamp-3 text-sm leading-relaxed">
                      {post.excerpt}
                    </p>
                    <Link href={`/blog/${post.id}`} className="inline-flex items-center space-x-2 text-primary font-bold hover:text-secondary transition-colors">
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="flex justify-center">
              <button className="bg-white border border-gray-200 px-12 py-4 rounded-2xl font-bold text-primary hover:bg-gray-50 transition-colors shadow-sm">
                Load More Articles
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Newsletter */}
            <div className="bg-secondary p-8 rounded-[2.5rem] space-y-6">
              <h3 className="text-2xl font-bold text-primary">Join our Newsletter</h3>
              <p className="text-primary/70 text-sm font-medium leading-relaxed">
                Get weekly legal updates and guides delivered straight to your inbox.
              </p>
              <div className="space-y-3">
                <input type="email" placeholder="Your email address" className="w-full p-4 rounded-xl bg-white/20 border border-primary/10 placeholder:text-primary/40 text-primary outline-none focus:bg-white/30" />
                <button className="w-full btn-primary py-4 rounded-xl">Subscribe Now</button>
              </div>
            </div>

            {/* Popular Categories */}
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-primary flex items-center space-x-2">
                <Tag className="h-5 w-5 text-secondary" />
                <span>Categories</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Property Law', 'Criminal Law', 'Family Law', 'Corporate', 'Taxation', 'Cyber Crime', 'Labor Law'].map(cat => (
                  <button key={cat} className="bg-gray-50 px-4 py-2 rounded-xl text-sm font-bold text-gray-500 hover:bg-secondary hover:text-primary transition-all">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Legal Guides CTA */}
            <div className="bg-primary text-white p-8 rounded-[2.5rem] space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-24 bg-white/5 -skew-x-12 translate-x-12" />
              <div className="relative z-10 space-y-4">
                <div className="bg-secondary p-3 rounded-2xl w-fit">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h4 className="text-xl font-bold">Download Legal Guide 2026</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A comprehensive handbook on navigating the Indian legal system.
                </p>
                <button className="text-secondary font-bold flex items-center space-x-2 hover:underline">
                  <span>Download PDF</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
