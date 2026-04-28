'use client';

import { useState } from 'react';
import { 
  Star, ShieldCheck, MapPin, Clock, Calendar, MessageSquare, 
  Phone, Video, Globe, Award, BookOpen, CheckCircle, ChevronRight, Share2, Heart
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const LawyerProfile = ({ params }: { params: { id: string } }) => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Mock lawyer data based on ID
  const lawyer = {
    id: params?.id || '1',
    name: 'Adv. Rajesh Kumar',
    category: 'Criminal Lawyer',
    specialties: ['White Collar Crimes', 'NDPS Act', 'Cyber Crimes', 'Criminal Litigation'],
    experience: 18,
    rating: 4.9,
    reviewsCount: 156,
    fee: 2500,
    city: 'Mumbai',
    state: 'Maharashtra',
    photo: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=400',
    verified: true,
    languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
    about: 'Advocate Rajesh Kumar is a seasoned criminal defense attorney with over 18 years of practice in the High Court of Bombay and various sessions courts. He has successfully handled numerous high-profile cases involving complex legal issues. His approach is client-centric, focusing on meticulous research and aggressive representation.',
    education: [
      'LL.M. in Criminal Law - University of Mumbai (2008)',
      'LL.B. - Government Law College, Mumbai (2005)'
    ],
    achievements: [
      'Best Criminal Defense Lawyer 2022 - Bar Association',
      'Handled 500+ successful cases',
      'Legal Advisor to multiple MNCs'
    ]
  };

  const timeSlots = ['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'];
  const dates = ['Today', 'Tomorrow', '30 Apr', '01 May', '02 May'];

  return (
    <div className="bg-gray-50 min-h-screen pb-32">
      <div className="bg-white border-b border-slate-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <button onClick={() => window.history.back()} className="p-2 rounded-full hover:bg-slate-50 transition-colors">
          <ChevronRight className="h-6 w-6 text-primary rotate-180" />
        </button>
        <span className="text-primary text-2xl font-bold tracking-tight font-display">LegalCounsel</span>
        <button className="p-2 rounded-full hover:bg-slate-50 transition-colors">
          <Share2 className="h-6 w-6 text-primary" />
        </button>
      </div>

      <main className="container mx-auto max-w-6xl px-4 md:px-6 py-8">
        <section className="bg-white rounded-3xl p-8 mb-10 border border-slate-100 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-5 pointer-events-none bg-[radial-gradient(circle,#001f3f_0.5px,transparent_0.5px)] bg-[length:24px_24px]"></div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
            <div className="relative">
              <img 
                src={lawyer.photo} 
                alt={lawyer.name} 
                className="w-32 h-32 md:w-40 md:h-40 rounded-3xl object-cover border-2 border-secondary"
              />
              <div className="absolute -bottom-2 -right-2 bg-primary text-white p-1.5 rounded-full border-2 border-white shadow-lg">
                <ShieldCheck className="h-4 w-4" />
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left space-y-4">
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <h1 className="text-4xl font-bold text-primary">{lawyer.name}</h1>
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/20">
                  Supreme Court Lawyer
                </span>
              </div>
              
              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="flex text-secondary">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className={`h-5 w-5 ${s <= 4 ? 'fill-current' : 'fill-current opacity-30'}`} />)}
                </div>
                <span className="font-bold text-primary">{lawyer.rating}</span>
                <span className="text-slate-500 text-sm">({lawyer.reviewsCount} reviews)</span>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-2">
                <div className="flex items-center gap-1.5 bg-primary text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                  <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
                  <span>Verified Legal Expert</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8 mt-10 border-t border-slate-50 pt-8">
            <div className="text-center">
              <p className="text-2xl font-black text-primary">{lawyer.experience}+</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Years Exp</p>
            </div>
            <div className="text-center border-x border-slate-100">
              <p className="text-2xl font-black text-primary">2,000+</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cases</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-primary">Top</p>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rated</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-10">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-4">
              <h2 className="text-3xl font-bold text-primary font-display">About</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                {lawyer.about}
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h2 className="text-3xl font-bold text-primary font-display">Recent Reviews</h2>
                <button className="text-secondary font-bold text-sm hover:underline">View All</button>
              </div>
              
              <div className="space-y-4">
                {[1, 2].map(rev => (
                  <div key={rev} className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-4">
                    <div className="flex justify-between items-start">
                      <span className="font-bold text-primary">{rev === 1 ? 'Vikram S.' : 'Anjali M.'}</span>
                      <span className="text-xs text-slate-400 font-medium">{rev === 1 ? '2 days ago' : '1 week ago'}</span>
                    </div>
                    <div className="flex text-secondary">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 fill-current" />)}
                    </div>
                    <p className="text-slate-600 italic leading-relaxed font-medium">
                      "{rev === 1 ? "Exceptionally professional and thorough. He explained complex legal terms in a way that was easy to understand. Highly recommended for civil matters." : "The video consultation was very helpful. He was punctual and provided a clear roadmap for my case."}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl sticky top-28 space-y-8">
              <h2 className="text-3xl font-bold text-primary font-display">Booking</h2>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-bold text-primary mb-4 flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-secondary" />
                    <span className="uppercase text-xs tracking-widest font-black">Select Date</span>
                  </h4>
                  <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                    {dates.map(date => (
                      <button 
                        key={date}
                        onClick={() => setSelectedDate(date)}
                        className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all border-2 ${selectedDate === date ? 'bg-primary text-white border-primary shadow-lg' : 'bg-gray-50 text-gray-500 border-transparent hover:bg-gray-100'}`}
                      >
                        {date}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-primary mb-4 flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-secondary" />
                    <span className="uppercase text-xs tracking-widest font-black">Available Slots</span>
                  </h4>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(time => (
                      <button 
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`p-2 rounded-lg text-[10px] font-bold transition-all border-2 ${selectedTime === time ? 'bg-secondary text-primary border-secondary shadow-md' : 'bg-gray-50 text-gray-500 border-transparent hover:bg-gray-100'}`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <Link 
                  href={`/book/${lawyer.id}?date=${selectedDate}&time=${selectedTime}`} 
                  className={`w-full btn-primary block text-center py-5 rounded-2xl shadow-xl transition-all ${(!selectedDate || !selectedTime) ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                >
                  Confirm Appointment
                </Link>
                
                <p className="text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  Free cancellation up to 2 hours before
                </p>
              </div>

              <div className="bg-primary-light p-6 rounded-3xl text-white space-y-4">
                <h4 className="font-bold text-lg">Need Help?</h4>
                <p className="text-gray-400 text-sm">Talk to our coordinator for faster matching.</p>
                <button className="w-full border border-white/20 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-white/5 transition-colors">
                  <Phone className="h-4 w-4 text-secondary" />
                  <span>Call Support</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LawyerProfile;
