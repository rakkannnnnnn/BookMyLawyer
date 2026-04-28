'use client';

import { 
  User, Calendar, Clock, Bookmark, Settings, Bell, 
  LogOut, ChevronRight, MessageSquare, Video, FileText,
  Search, Users, BookOpen, ShieldCheck, Scale, Star, ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const UserDashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen pb-32">
      <div className="container mx-auto px-4 md:px-6 py-12 max-w-6xl">
        {/* Hero Welcome */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2 font-display">Namaste, Rakkan</h1>
          <p className="text-xl text-slate-500 font-medium">Welcome back to your legal portal. Your upcoming consultation is tomorrow.</p>
        </header>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Flow: Column 1 & 2 */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Find Lawyer', icon: Search, color: 'bg-blue-50 text-blue-600' },
                { label: 'Case Match', icon: Users, color: 'bg-amber-50 text-amber-600' },
                { label: 'Resources', icon: BookOpen, color: 'bg-emerald-50 text-emerald-600' },
                { label: 'Support', icon: MessageSquare, color: 'bg-purple-50 text-purple-600' }
              ].map((action, i) => (
                <button key={i} className="group flex flex-col items-center justify-center p-6 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-xl transition-all active:scale-95">
                  <div className={`w-14 h-14 ${action.color} rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                    <action.icon className="h-6 w-6" />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-primary">{action.label}</span>
                </button>
              ))}
            </div>

            {/* My Bookings */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-primary font-display">My Bookings</h2>
                <button className="text-secondary font-bold text-sm flex items-center gap-1 hover:underline">
                  View All <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Upcoming Booking */}
                <div className="flex items-center gap-6 p-6 bg-slate-50 rounded-3xl border-l-8 border-secondary transition-all hover:translate-x-1">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-slate-200 shrink-0">
                    <img src="https://i.pravatar.cc/150?u=10" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] bg-secondary/10 text-secondary px-3 py-1 rounded-full font-black uppercase tracking-widest">Upcoming</span>
                      <span className="text-xs text-slate-400 font-bold italic uppercase">Video Call</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary">Adv. Priya Sharma</h3>
                    <p className="text-sm text-slate-500 font-medium flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4 text-secondary" /> Tomorrow, 10:00 AM
                    </p>
                  </div>
                  <button className="btn-primary px-8 py-3 rounded-xl text-sm shadow-md">Join</button>
                </div>

                {/* Completed Booking */}
                <div className="flex items-center gap-6 p-6 bg-white border border-slate-100 rounded-3xl opacity-70">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white border border-slate-200 shrink-0 grayscale">
                    <img src="https://i.pravatar.cc/150?u=11" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-3 py-1 rounded-full font-black uppercase tracking-widest">Completed</span>
                      <span className="text-xs text-slate-400 font-bold italic uppercase">Chat</span>
                    </div>
                    <h3 className="text-xl font-bold text-primary">Adv. Vikram Singh</h3>
                    <p className="text-sm text-slate-500 font-medium flex items-center gap-2 mt-1">
                      <Clock className="h-4 w-4" /> 2 Days Ago
                    </p>
                  </div>
                  <button className="p-3 rounded-full bg-slate-50 text-primary hover:bg-slate-100 transition-colors">
                    <FileText className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Saved Lawyers Scroll */}
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-primary font-display">Saved Lawyers</h2>
                <div className="flex gap-2">
                  <button className="p-2 border border-slate-200 rounded-full hover:bg-slate-100 transition-colors"><ChevronRight className="h-4 w-4 rotate-180" /></button>
                  <button className="p-2 border border-slate-200 rounded-full hover:bg-slate-100 transition-colors"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {[1, 2, 3].map(i => (
                  <div key={i} className="min-w-[220px] bg-white border border-slate-100 rounded-3xl p-4 shadow-sm hover:shadow-xl transition-all group">
                    <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                      <img src={`https://i.pravatar.cc/150?u=${i+20}`} className="w-full h-full object-cover" />
                      <button className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur rounded-full text-secondary shadow-lg">
                        <Bookmark className="h-4 w-4 fill-current" />
                      </button>
                    </div>
                    <h4 className="font-bold text-primary">Adv. Rajesh Khanna</h4>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-1">Corporate Law</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center bg-primary text-secondary text-[10px] px-2 py-0.5 rounded font-black">
                        <Star className="h-3 w-3 fill-current mr-1" /> 4.9
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">(128)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 3: Stats & Status */}
          <div className="space-y-8">
            {/* Case Status Card */}
            <div className="bg-primary rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-12 -bottom-12 opacity-10 group-hover:scale-110 transition-transform duration-500">
                <Scale className="h-48 w-48" />
              </div>
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-10">
                  <div>
                    <p className="text-[10px] text-secondary font-black tracking-[0.2em] mb-2 uppercase">Active Matter</p>
                    <h3 className="text-3xl font-bold font-display">Case #1023</h3>
                  </div>
                  <span className="bg-secondary text-primary px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">In Review</span>
                </div>
                
                <div className="space-y-6">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-blue-200 uppercase tracking-widest text-[10px]">Documentation Progress</span>
                    <span>75%</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-3">
                    <div className="bg-secondary h-full rounded-full w-3/4 shadow-[0_0_15px_rgba(197,160,89,0.5)]"></div>
                  </div>
                  <p className="text-[10px] text-blue-200 font-medium italic mt-2">Last updated: 2 hours ago by Adv. Sharma</p>
                </div>

                <button className="w-full mt-10 bg-white text-primary font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-secondary hover:text-white transition-all shadow-xl">
                  Track Details <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Assurance Card */}
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#001f3f_0.5px,transparent_0.5px)] bg-[length:12px_12px]"></div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center text-secondary shadow-lg">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <div>
                  <p className="text-[10px] text-secondary font-black tracking-widest uppercase">Certified Platform</p>
                  <h4 className="font-bold text-primary text-lg leading-none mt-1">Assurance</h4>
                </div>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed font-medium">
                All consultants are verified legal experts per BCI standards. Your data is encrypted with enterprise-grade security.
              </p>
            </div>

            {/* Activity Log */}
            <div className="bg-slate-100/50 rounded-[2.5rem] p-8 border border-slate-100">
              <h3 className="text-xl font-bold text-primary mb-6 font-display">Activity Log</h3>
              <div className="space-y-6">
                {[
                  { title: 'Document Uploaded', sub: 'Property_Agreement_Draft_V2.pdf', color: 'bg-secondary' },
                  { title: 'Payment Received', sub: '₹1,500 Consultation Fee', color: 'bg-slate-300' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className={`mt-1.5 w-3 h-3 rounded-full ${item.color} shrink-0 shadow-sm`}></div>
                    <div>
                      <p className="text-sm font-bold text-primary">{item.title}</p>
                      <p className="text-xs text-slate-400 font-medium mt-1">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
