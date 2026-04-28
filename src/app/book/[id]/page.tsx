'use client';

import { useState, Suspense } from 'react';
import { 
  ShieldCheck, Calendar, Clock, Video, CreditCard, 
  ChevronRight, Lock, CheckCircle2, ArrowLeft, Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

const BookingContent = ({ params }: { params: { id: string } }) => {
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const date = searchParams.get('date') || 'Today';
  const time = searchParams.get('time') || '10:00 AM';

  const handlePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* Progress Bar */}
        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                {step > s ? <CheckCircle2 className="h-6 w-6" /> : s}
              </div>
              {s < 3 && <div className={`h-1 w-16 md:w-24 mx-2 rounded-full ${step > s ? 'bg-primary' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {/* Left: Case Details */}
              <div className="md:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                <h2 className="text-2xl font-bold text-primary">Case Description</h2>
                <p className="text-gray-500 text-sm">
                  Provide a brief summary of your legal matter. This helps the lawyer prepare for the consultation.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2">Subject / Title</label>
                    <input type="text" placeholder="e.g. Property dispute in Delhi" className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-primary mb-2">Detailed Description</label>
                    <textarea 
                      rows={6} 
                      placeholder="Describe your case in detail..." 
                      className="w-full p-4 rounded-xl border border-gray-100 bg-gray-50 outline-none focus:border-secondary focus:ring-1 focus:ring-secondary resize-none"
                    ></textarea>
                  </div>
                  <div className="flex items-start space-x-3 bg-blue-50 p-4 rounded-xl border border-blue-100">
                    <Info className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <p className="text-sm text-blue-700">
                      All information shared is strictly confidential and protected under attorney-client privilege.
                    </p>
                  </div>
                </div>

                <div className="pt-6">
                  <button onClick={() => setStep(2)} className="btn-primary w-full py-4 rounded-2xl flex items-center justify-center space-x-2">
                    <span>Continue to Payment</span>
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Right: Summary Card */}
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
                  <h3 className="font-bold text-primary">Booking Summary</h3>
                  <div className="flex items-center space-x-4 pb-4 border-b border-gray-50">
                    <img src="https://i.pravatar.cc/150?u=10" className="h-12 w-12 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-primary text-sm">Adv. Rajesh Kumar</h4>
                      <p className="text-gray-400 text-xs font-medium">Criminal Lawyer</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center space-x-2 text-gray-500"><Calendar className="h-4 w-4" /> <span>Date</span></span>
                      <span className="font-bold text-primary">{date}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center space-x-2 text-gray-500"><Clock className="h-4 w-4" /> <span>Time</span></span>
                      <span className="font-bold text-primary">{time}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center space-x-2 text-gray-500"><Video className="h-4 w-4" /> <span>Mode</span></span>
                      <span className="font-bold text-primary">Video Call</span>
                    </div>
                  </div>
                  <hr className="border-gray-50" />
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary">Total Fee</span>
                    <span className="text-2xl font-black text-secondary">₹2,500</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-gray-100"
            >
              <div className="flex items-center space-x-4 mb-8">
                <button onClick={() => setStep(1)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <ArrowLeft className="h-6 w-6 text-primary" />
                </button>
                <h2 className="text-3xl font-bold text-primary">Secure Checkout</h2>
              </div>

              <div className="space-y-8">
                <div className="bg-secondary/10 p-6 rounded-3xl border border-secondary/20 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="bg-secondary p-3 rounded-2xl">
                      <CreditCard className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-primary opacity-60 uppercase tracking-widest">Total Amount</p>
                      <p className="text-3xl font-black text-primary">₹2,500.00</p>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" className="h-6 grayscale opacity-50" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-primary">Choose Payment Method</h4>
                  <div className="grid grid-cols-1 gap-3">
                    {['Credit / Debit Card', 'UPI (GPay, PhonePe, Paytm)', 'Net Banking'].map((method, i) => (
                      <div key={method} className={`p-4 rounded-2xl border-2 cursor-pointer flex items-center justify-between transition-all ${i === 0 ? 'border-secondary bg-secondary/5' : 'border-gray-100 hover:border-gray-200'}`}>
                        <div className="flex items-center space-x-4">
                          <div className={`h-5 w-5 rounded-full border-2 flex items-center justify-center ${i === 0 ? 'border-secondary' : 'border-gray-300'}`}>
                            {i === 0 && <div className="h-2.5 w-2.5 bg-secondary rounded-full" />}
                          </div>
                          <span className={`font-bold ${i === 0 ? 'text-primary' : 'text-gray-500'}`}>{method}</span>
                        </div>
                        {i === 0 && <CreditCard className="h-5 w-5 text-secondary" />}
                      </div>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full btn-primary py-5 rounded-2xl text-lg flex items-center justify-center space-x-3 shadow-xl shadow-primary/20"
                >
                  {isProcessing ? (
                    <>
                      <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-5 w-5" />
                      <span>Pay ₹2,500 Securely</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center space-x-4 opacity-50 grayscale">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/d1/Visa_Logo.png" className="h-4" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/1280px-Mastercard-logo.svg.png" className="h-6" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" className="h-6" />
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-md mx-auto bg-white p-12 rounded-[3rem] shadow-2xl border border-gray-100 text-center space-y-8"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full" />
                <div className="relative h-24 w-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/40">
                  <CheckCircle2 className="h-12 w-12 text-white" />
                </div>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-primary">Booking Confirmed!</h2>
                <p className="text-gray-500">Your consultation with Adv. Rajesh Kumar has been scheduled successfully.</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-3xl space-y-4 text-left">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Order ID</span>
                  <span className="font-bold text-primary">#BML-2026-8891</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Date & Time</span>
                  <span className="font-bold text-primary">{date}, {time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Consultation Link</span>
                  <span className="font-bold text-secondary">Shared via Email</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <Link href="/dashboard" className="btn-primary py-4 rounded-2xl">
                  Go to Dashboard
                </Link>
                <Link href="/" className="text-gray-500 font-bold hover:text-primary transition-colors">
                  Return to Home
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default function BookingPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingContent params={params} />
    </Suspense>
  );
}
