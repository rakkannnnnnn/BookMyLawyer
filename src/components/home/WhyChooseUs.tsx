import { ShieldCheck, CreditCard, Users } from 'lucide-react';

const WhyChooseUs = () => {
  return (
    <section className="bg-slate-50 py-24 px-6">
      <div className="max-w-6xl mx-auto text-center space-y-16">
        <h2 className="text-4xl md:text-5xl font-bold text-primary font-display">Why Choose LegalCounsel</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { title: '10,000+ Experts', icon: Users, desc: 'Vast network of verified professionals across all legal disciplines in India.', rotate: 'rotate-3' },
            { title: 'Verified Profiles', icon: ShieldCheck, desc: 'Every lawyer undergoes a rigorous background check and BAR validation process.', rotate: '-rotate-3' },
            { title: 'Secure Payments', icon: CreditCard, desc: 'Encrypted transactions with escrow-based releases for complete peace of mind.', rotate: 'rotate-3' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className={`w-24 h-24 bg-white shadow-2xl rounded-3xl flex items-center justify-center mb-8 text-secondary transform ${item.rotate} group-hover:rotate-0 transition-transform duration-500`}>
                <item.icon className="h-10 w-10" />
              </div>
              <h4 className="text-2xl font-bold text-primary mb-3">{item.title}</h4>
              <p className="text-slate-500 font-medium leading-relaxed max-w-xs mx-auto">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="pt-10">
          <button className="btn-secondary whitespace-nowrap">
            Book a Consultation Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
