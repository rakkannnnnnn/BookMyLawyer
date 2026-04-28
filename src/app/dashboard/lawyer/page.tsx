'use client';

import { 
  Users, DollarSign, Calendar, Star, TrendingUp, 
  Clock, CheckCircle, XCircle, Bell, Settings, Edit3, 
  Upload, ChevronRight, MessageCircle, Phone, Video
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LawyerDashboard = () => {
  const stats = [
    { label: 'Total Earnings', value: '₹1,24,500', icon: DollarSign, color: 'bg-green-500', trend: '+12.5%' },
    { label: 'Total Clients', value: '48', icon: Users, color: 'bg-blue-500', trend: '+8.2%' },
    { label: 'Avg. Rating', value: '4.9', icon: Star, color: 'bg-yellow-500', trend: '0.0%' },
    { label: 'Appointments', value: '15', icon: Calendar, color: 'bg-indigo-500', trend: '+4.1%' },
  ];

  const requests = [
    {
      id: '1',
      client: 'Sunita Sharma',
      matter: 'Property Dispute',
      urgency: 'High',
      date: 'Today, 2:30 PM',
      mode: 'Video',
      amount: '₹2,500'
    },
    {
      id: '2',
      client: 'Karan Mehra',
      matter: 'Lease Agreement',
      urgency: 'Medium',
      date: 'Tomorrow, 11:00 AM',
      mode: 'Chat',
      amount: '₹1,500'
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary">Lawyer Dashboard</h1>
            <p className="text-gray-500">Welcome back, Adv. Rajesh. You have 3 new appointment requests.</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 bg-green-100 text-green-600 px-4 py-2 rounded-xl text-sm font-bold">
              <span className="h-2 w-2 bg-green-600 rounded-full animate-pulse" />
              <span>Accepting New Clients</span>
            </div>
            <button className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm relative">
              <Bell className="h-5 w-5 text-primary" />
              <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full" />
            </button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <div className="flex items-center justify-between">
                <div className={`${stat.color} p-3 rounded-2xl text-white`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-bold text-green-500 bg-green-50 px-2 py-1 rounded-lg flex items-center space-x-1">
                  <TrendingUp className="h-3 w-3" />
                  <span>{stat.trend}</span>
                </span>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-black text-primary">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* New Requests */}
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                <h3 className="text-xl font-bold text-primary">New Client Requests</h3>
                <button className="text-secondary text-sm font-bold">View History</button>
              </div>
              <div className="divide-y divide-gray-50">
                {requests.map((req) => (
                  <div key={req.id} className="p-6 space-y-4 hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center space-x-4">
                        <div className="h-12 w-12 rounded-2xl bg-gray-100 flex items-center justify-center font-bold text-primary">
                          {req.client.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-bold text-primary">{req.client}</h4>
                          <p className="text-gray-400 text-xs font-medium">Matter: {req.matter}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-6">
                        <div className="text-right">
                          <p className="text-sm font-bold text-primary">{req.date}</p>
                          <p className="text-xs text-gray-400">{req.mode} Consultation</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-secondary">{req.amount}</p>
                          <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Fee</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-end space-x-3 pt-2">
                      <button className="p-2 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                        <XCircle className="h-5 w-5" />
                      </button>
                      <button className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-transform flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-secondary" />
                        <span>Accept Request</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule Overview */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-primary">Today's Schedule</h3>
                <div className="flex bg-gray-50 p-1 rounded-xl">
                  <button className="px-4 py-2 bg-white shadow-sm rounded-lg text-sm font-bold text-primary">Day</button>
                  <button className="px-4 py-2 text-sm font-bold text-gray-400">Week</button>
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { time: '10:00 AM', client: 'Rahul Mehra', type: 'Video', status: 'Upcoming' },
                  { time: '11:30 AM', client: 'Priya Verma', type: 'Voice', status: 'In Progress' },
                  { time: '02:00 PM', client: 'Amit Singh', type: 'Video', status: 'Pending' }
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-6 relative">
                    <div className="w-20 text-xs font-bold text-gray-400">{item.time}</div>
                    <div className={`flex-1 p-4 rounded-2xl border-l-4 ${item.status === 'In Progress' ? 'bg-secondary/5 border-secondary' : 'bg-gray-50 border-gray-200'}`}>
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-primary">{item.client}</h4>
                        <span className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'In Progress' ? 'text-secondary' : 'text-gray-400'}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-8">
            {/* Profile Management */}
            <div className="bg-primary text-white p-8 rounded-3xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-24 bg-white/5 -skew-x-12 translate-x-12" />
              <div className="flex items-center space-x-4 relative z-10">
                <img src="https://i.pravatar.cc/150?u=10" className="h-16 w-16 rounded-2xl object-cover border-2 border-white/20" />
                <div>
                  <h4 className="font-bold text-lg">Adv. Rajesh Kumar</h4>
                  <p className="text-secondary text-xs font-bold uppercase tracking-widest">Criminal Lawyer</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm py-4 border-y border-white/10 relative z-10">
                <div className="text-center">
                  <p className="text-xl font-bold">18</p>
                  <p className="text-gray-400 text-[10px] uppercase">Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold">4.9</p>
                  <p className="text-gray-400 text-[10px] uppercase">Rating</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold">₹2.5k</p>
                  <p className="text-gray-400 text-[10px] uppercase">Fee</p>
                </div>
              </div>
              <button className="w-full bg-secondary text-primary py-3 rounded-xl font-bold flex items-center justify-center space-x-2 relative z-10 hover:scale-105 transition-transform">
                <Edit3 className="h-4 w-4" />
                <span>Edit Profile</span>
              </button>
            </div>

            {/* Availability */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
              <h3 className="font-bold text-primary">Availability</h3>
              <div className="space-y-4">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(day => (
                  <div key={day} className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-600">{day}</span>
                    <div className="h-6 w-12 bg-green-500 rounded-full relative p-1 cursor-pointer">
                      <div className="h-4 w-4 bg-white rounded-full ml-auto shadow-sm" />
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full border-2 border-gray-100 py-3 rounded-xl text-primary font-bold text-sm hover:border-secondary transition-colors">
                Manage Slots
              </button>
            </div>

            {/* Documents */}
            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100 space-y-4">
              <div className="bg-blue-600 h-10 w-10 rounded-xl flex items-center justify-center text-white">
                <Upload className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-primary">Verification Documents</h4>
              <p className="text-sm text-blue-700">Bar Council certificate and ID proof verified.</p>
              <button className="text-blue-600 text-sm font-bold flex items-center space-x-1 hover:underline">
                <span>Update Documents</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;
