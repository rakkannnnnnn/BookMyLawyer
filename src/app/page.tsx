import Hero from '@/components/home/Hero';
import PracticeAreas from '@/components/home/PracticeAreas';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FeaturedLawyers from '@/components/home/FeaturedLawyers';
import { Star, Quote, ArrowRight, Phone, MessageSquare, Video } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      
      <WhyChooseUs />
      
      <PracticeAreas />
      
      <FeaturedLawyers />

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 text-lg">Trusted by thousands of individuals and businesses across India.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Anil Kapoor",
                role: "Business Owner",
                text: "Finding a corporate lawyer was always a challenge until I found BookMyLawyer. The consultation was seamless and the expertise was top-notch.",
                image: "https://i.pravatar.cc/150?u=anil"
              },
              {
                name: "Sunita Sharma",
                role: "Home Maker",
                text: "I needed urgent advice on a property matter. I booked a video call and got all my doubts cleared within 30 minutes. Highly recommended!",
                image: "https://i.pravatar.cc/150?u=sunita"
              },
              {
                name: "Rahul Mehra",
                role: "Software Engineer",
                text: "The platform is very transparent about fees and lawyer experience. I could choose exactly who I wanted for my legal notice requirement.",
                image: "https://i.pravatar.cc/150?u=rahul"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative">
                <Quote className="absolute top-6 right-6 h-10 w-10 text-secondary/10" />
                <div className="flex items-center space-x-1 mb-4">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="h-4 w-4 text-secondary fill-secondary" />)}
                </div>
                <p className="text-gray-600 mb-8 italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={testimonial.image} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-primary">{testimonial.name}</h4>
                    <p className="text-gray-400 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-primary-light rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
            
            <div className="flex-1 space-y-8 z-10 text-white">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Get Legal Help <br /> <span className="text-secondary">On The Go</span>
              </h2>
              <p className="text-gray-300 text-lg max-w-md">
                Download the BookMyLawyer app for faster bookings, real-time case updates, and instant legal advice.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-4 hover:scale-105 transition-transform border border-white/10">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Play Store" className="h-10" />
                </button>
                <button className="bg-black text-white px-8 py-4 rounded-2xl flex items-center space-x-4 hover:scale-105 transition-transform border border-white/10">
                  <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-10" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative z-10">
              <div className="relative mx-auto w-[280px] h-[580px] bg-black rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-800 rounded-b-3xl" />
                <div className="p-4 pt-10 space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-8 rounded-full bg-secondary" />
                    <div className="h-4 w-24 bg-gray-700 rounded-full" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-32 bg-gray-800 rounded-2xl" />
                    <div className="h-4 w-full bg-gray-700 rounded-full" />
                    <div className="h-4 w-2/3 bg-gray-700 rounded-full" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-24 bg-gray-800 rounded-2xl" />
                    <div className="h-24 bg-gray-800 rounded-2xl" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4 text-center space-y-8">
          <h2 className="text-4xl font-bold text-primary">Are you a Lawyer? Join our network.</h2>
          <p className="text-primary/80 text-xl max-w-2xl mx-auto">
            Expand your practice, manage appointments efficiently, and reach thousands of potential clients across India.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/register?role=lawyer" className="btn-primary">
              Register as a Lawyer
            </Link>
            <Link href="/about/lawyers" className="px-8 py-3 rounded-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all">
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
