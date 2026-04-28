'use client';

const PrivacyPolicy = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-white p-8 md:p-16 rounded-[3rem] shadow-sm border border-gray-100 space-y-8">
          <h1 className="text-4xl font-bold text-primary">Privacy Policy</h1>
          <p className="text-gray-500 font-medium italic">Last updated: April 28, 2026</p>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">1. Introduction</h2>
              <p>
                Welcome to BookMyLawyer. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">2. The Data We Collect</h2>
              <p>
                Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Identity Data (Name, username, etc.)</li>
                <li>Contact Data (Email address, phone number)</li>
                <li>Transaction Data (Details about payments and consultations)</li>
                <li>Technical Data (IP address, browser type, etc.)</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">3. Attorney-Client Privilege</h2>
              <p>
                We understand the sensitive nature of legal consultations. Information shared during a consultation is protected by attorney-client privilege. BookMyLawyer does not record or monitor private video/voice consultations.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">4. Data Security</h2>
              <p>
                We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
