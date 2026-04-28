'use client';

import { 
  Users, Briefcase, Calendar, CreditCard, Shield, 
  BarChart3, Settings, AlertTriangle, CheckCircle, 
  Search, MoreVertical, ArrowUpRight, ArrowDownRight,
  Database, UserPlus, FileText
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminPanel = () => {
  const stats = [
    { label: 'Total Users', value: '12,450', icon: Users, color: 'bg-blue-500', trend: '+15%' },
    { label: 'Verified Lawyers', value: '1,280', icon: Briefcase, color: 'bg-indigo-500', trend: '+5%' },
    { label: 'Total Bookings', value: '45,600', icon: Calendar, color: 'bg-green-500', trend: '+22%' },
    { label: 'Revenue (MTD)', value: '₹12.4L', icon: CreditCard, color: 'bg-secondary', trend: '+18%' },
  ];

  const verificationQueue = [
    { id: '1', name: 'Adv. Meera Iyer', category: 'Family Law', city: 'Chennai', docs: '3/3', status: 'Pending' },
    { id: '2', name: 'Adv. Rohan Mehta', category: 'Corporate Law', city: 'Delhi', docs: '2/3', status: 'In Review' },
    { id: '3', name: 'Adv. Kavita Joshi', category: 'Criminal Law', city: 'Mumbai', docs: '3/3', status: 'Pending' }
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary">Admin Control Center</h1>
            <p className="text-gray-500">Platform overview and management dashboard.</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm text-sm font-bold text-primary flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span>Backup DB</span>
            </button>
            <button className="btn-primary flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
          </div>
        </header>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 bg-gray-50 h-24 w-24 rounded-full group-hover:scale-150 transition-transform duration-500" />
              <div className="relative z-10 space-y-4">
                <div className={`${stat.color} h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-xs font-black uppercase tracking-widest">{stat.label}</p>
                    <span className="text-[10px] font-bold text-green-500 flex items-center">
                      <ArrowUpRight className="h-3 w-3" />
                      <span>{stat.trend}</span>
                    </span>
                  </div>
                  <p className="text-3xl font-black text-primary mt-1">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Area: Tables and Lists */}
          <div className="lg:col-span-2 space-y-8">
            {/* Lawyer Verification Queue */}
            <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-primary">Verification Queue</h3>
                  <p className="text-sm text-gray-400">Lawyers awaiting profile verification.</p>
                </div>
                <div className="bg-gray-50 p-2 rounded-xl flex items-center space-x-2 border border-gray-100">
                  <Search className="h-4 w-4 text-gray-400" />
                  <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-32" />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50/50">
                    <tr>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Lawyer</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Expertise</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Documents</th>
                      <th className="px-8 py-4 text-left text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4 text-right text-[10px] font-black text-gray-400 uppercase tracking-widest">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {verificationQueue.map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-8 py-4">
                          <p className="font-bold text-primary">{item.name}</p>
                          <p className="text-xs text-gray-400">{item.city}</p>
                        </td>
                        <td className="px-8 py-4">
                          <span className="text-xs font-medium text-gray-600 bg-gray-100 px-2 py-1 rounded-lg">{item.category}</span>
                        </td>
                        <td className="px-8 py-4 text-sm font-bold text-primary">{item.docs}</td>
                        <td className="px-8 py-4">
                          <span className={`text-[10px] font-black uppercase tracking-widest ${item.status === 'Pending' ? 'text-yellow-600 bg-yellow-50 px-2 py-1 rounded-lg' : 'text-blue-600 bg-blue-50 px-2 py-1 rounded-lg'}`}>
                            {item.status}
                          </span>
                        </td>
                        <td className="px-8 py-4 text-right">
                          <button className="text-primary hover:bg-gray-200 p-2 rounded-lg transition-colors">
                            <MoreVertical className="h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-gray-50/50 text-center">
                <button className="text-sm font-bold text-secondary hover:underline">View All Requests</button>
              </div>
            </div>

            {/* Platform Health / Chart Simulation */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100">
              <h3 className="text-xl font-bold text-primary mb-8">Booking Trends</h3>
              <div className="h-64 w-full flex items-end justify-between space-x-2">
                {[40, 60, 45, 90, 65, 80, 55, 70, 95, 60, 85, 75].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center group">
                    <div 
                      className="w-full bg-primary/10 rounded-t-lg group-hover:bg-secondary transition-colors relative"
                      style={{ height: `${h}%` }}
                    >
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {h * 10}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-gray-400 mt-2">M{i+1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="space-y-8">
            {/* System Alerts */}
            <div className="bg-red-50 p-8 rounded-[2rem] border border-red-100 space-y-4">
              <div className="bg-red-500 h-12 w-12 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-red-500/20">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-red-900">System Alerts</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                  <p className="text-red-700">Payment gateway latency reported (Stripe/Razorpay).</p>
                </div>
                <div className="flex items-start space-x-3 text-sm">
                  <div className="h-2 w-2 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
                  <p className="text-red-700">5 New support tickets pending response.</p>
                </div>
              </div>
              <button className="w-full bg-red-900 text-white py-3 rounded-xl font-bold text-sm hover:bg-red-950 transition-colors">
                Resolve Issues
              </button>
            </div>

            {/* Quick Management */}
            <div className="bg-primary text-white p-8 rounded-[2rem] space-y-6">
              <h3 className="text-xl font-bold">Quick Management</h3>
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex flex-col items-center space-y-2 transition-all">
                  <UserPlus className="h-6 w-6 text-secondary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Add User</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex flex-col items-center space-y-2 transition-all">
                  <FileText className="h-6 w-6 text-secondary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">CMS/Blog</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex flex-col items-center space-y-2 transition-all">
                  <BarChart3 className="h-6 w-6 text-secondary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Reports</span>
                </button>
                <button className="bg-white/10 hover:bg-white/20 p-4 rounded-2xl flex flex-col items-center space-y-2 transition-all">
                  <Shield className="h-6 w-6 text-secondary" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Security</span>
                </button>
              </div>
            </div>

            {/* Verification Success Stats */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Verification Rate</p>
                <p className="text-3xl font-black text-primary">94.2%</p>
              </div>
              <div className="h-16 w-16 relative">
                <svg className="h-full w-full" viewBox="0 0 36 36">
                  <path className="text-gray-100" strokeDasharray="100, 100" strokeWidth="3" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  <path className="text-secondary" strokeDasharray="94, 100" strokeWidth="3" strokeLinecap="round" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <CheckCircle className="h-5 w-5 text-secondary" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
