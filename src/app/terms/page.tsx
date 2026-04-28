'use client';

const TermsPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="bg-white p-8 md:p-16 rounded-[3rem] shadow-sm border border-gray-100 space-y-8">
          <h1 className="text-4xl font-bold text-primary">Terms & Conditions</h1>
          <p className="text-gray-500 font-medium italic">Last updated: April 28, 2026</p>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">1. Agreement to Terms</h2>
              <p>
                By accessing our website, you agree to be bound by these terms and conditions. If you disagree with any part of these terms, you may not access the service.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">2. Service Description</h2>
              <p>
                BookMyLawyer is a marketplace platform that connects users with legal professionals. We do not provide legal advice ourselves. All legal services are provided by independent lawyers registered on the platform.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">3. Lawyer-Client Relationship</h2>
              <p>
                The use of the platform does not create a lawyer-client relationship between you and BookMyLawyer. Such a relationship is only formed between you and the specific lawyer you engage with for a consultation.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">4. Payments & Refunds</h2>
              <p>
                Consultation fees are set by the lawyers. BookMyLawyer facilitates the payment process. Refunds are subject to our cancellation policy, which generally allows for a full refund if cancelled 2 hours before the scheduled time.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-primary">5. User Conduct</h2>
              <p>
                Users agree to provide accurate information and refrain from using the platform for any illegal or unauthorized purposes.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
