'use client';

import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const ContactPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero */}
      <div className="bg-primary text-white py-24 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-bold">Contact Our Team</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto px-4">
          Have questions about our platform or need help finding a lawyer? Our support team is here for you 24/7.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-6 -mt-16 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100">
            <h2 className="text-3xl font-bold text-primary mb-8">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary px-1">Full Name</label>
                  <input type="text" placeholder="Your name" className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-primary px-1">Email Address</label>
                  <input type="email" placeholder="Your email" className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary px-1">Subject</label>
                <select className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all appearance-none">
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Billing Question</option>
                  <option>Join as a Lawyer</option>
                  <option>Media & PR</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-primary px-1">Message</label>
                <textarea rows={6} placeholder="How can we help you?" className="w-full p-4 rounded-2xl bg-gray-50 border border-transparent focus:border-secondary focus:bg-white outline-none transition-all resize-none"></textarea>
              </div>
              <button className="btn-primary w-full py-5 rounded-2xl text-lg flex items-center justify-center space-x-3 shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                <span>Send Message</span>
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-8">
            <div className="bg-primary text-white p-10 rounded-[3rem] space-y-10 relative overflow-hidden">
              <div className="absolute top-0 right-0 h-full w-24 bg-white/5 -skew-x-12 translate-x-12" />
              
              <div className="space-y-6 relative z-10">
                <h3 className="text-2xl font-bold">Contact Info</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 rounded-2xl">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone</p>
                      <p className="text-lg font-bold">+91 98765 43210</p>
                      <p className="text-xs text-gray-400">Mon-Fri, 9am-6pm</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 rounded-2xl">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email</p>
                      <p className="text-lg font-bold">support@bookmylawyer.in</p>
                      <p className="text-xs text-gray-400">24/7 Response Rate</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="bg-secondary p-3 rounded-2xl">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Office</p>
                      <p className="text-lg font-bold">123 Legal Plaza, CP,</p>
                      <p className="text-lg font-bold">New Delhi, 110001</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 relative z-10">
                <h4 className="font-bold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {[Globe, MessageSquare, Phone].map((Icon, i) => (
                    <button key={i} className="bg-white/10 p-3 rounded-xl hover:bg-secondary hover:text-primary transition-all">
                      <Icon className="h-5 w-5" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick FAQ */}
            <div className="bg-secondary p-8 rounded-[3rem] space-y-6">
              <h3 className="text-xl font-bold text-primary">Common Questions</h3>
              <div className="space-y-4">
                <div className="space-y-1">
                  <p className="font-bold text-primary text-sm">How soon can I get a lawyer?</p>
                  <p className="text-primary/60 text-xs">Typically within 10-15 minutes of booking.</p>
                </div>
                <div className="space-y-1">
                  <p className="font-bold text-primary text-sm">Is my data secure?</p>
                  <p className="text-primary/60 text-xs">Yes, we use 256-bit encryption for all data.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
