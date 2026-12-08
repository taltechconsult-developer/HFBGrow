import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Platform Governance</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
          FurniHub Terms & Conditions
        </h1>
        <p className="text-stone-500 text-xs mt-1">Last Updated: March 2025</p>
      </div>

      <div className="prose prose-stone text-xs sm:text-sm leading-relaxed space-y-6 text-stone-600 bg-white p-8 rounded-2xl border border-stone-200">
        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">1. Marketplace Ecosystem</h3>
          <p className="mt-1">
            FurniHub operates an artisan furniture e-commerce marketplace connecting independent workshops and design ateliers ("Vendors") with residential, commercial, and trade buyers ("Customers").
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">2. Transparent 5% Commission Model</h3>
          <p className="mt-1">
            FurniHub operates on a fair commission standard. On each successful transaction, FurniHub automatically deducts 5% (five percent) of the product sale price as a marketplace platform commission fee. The remaining 95% is deposited into the Vendor's verified settlement account once delivery is confirmed.
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">3. Paystack Escrow & Payment Security</h3>
          <p className="mt-1">
            All customer card and bank transfers are processed through Paystack's PCI-DSS compliant infrastructure. Funds are held in protected escrow until the customer inspects and signs off on the delivered furniture piece.
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">4. Timber Sourcing & Artisan Quality Warranty</h3>
          <p className="mt-1">
            Vendors warrant that all solid wood pieces are constructed from properly seasoned, kiln-dried timber to avoid dimensional cracking. Customers enjoy a 10-year structural joinery warranty backed by the maker atelier.
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">5. WhatsApp Direct Communications</h3>
          <p className="mt-1">
            Customers and artisans may communicate via WhatsApp to coordinate custom fabric swatches, wood stains, or bespoke sizes. All official order payments must be transacted through the FurniHub checkout to maintain escrow protections.
          </p>
        </div>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      <div>
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Data Protection</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
          Privacy Policy
        </h1>
        <p className="text-stone-500 text-xs mt-1">Last Updated: March 2025</p>
      </div>

      <div className="prose prose-stone text-xs sm:text-sm leading-relaxed space-y-6 text-stone-600 bg-white p-8 rounded-2xl border border-stone-200">
        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">1. Information We Collect</h3>
          <p className="mt-1">
            FurniHub collects contact details (name, email, shipping address, telephone) for fulfilling orders and communicating freight delivery statuses. For vendors, we collect atelier business details, workshop photos, and NUBAN settlement banking information.
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">2. Payment Security</h3>
          <p className="mt-1">
            FurniHub never stores raw credit or debit card numbers on our servers. All transactions are securely tokenized through Paystack's encrypted gateway.
          </p>
        </div>

        <div>
          <h3 className="font-serif font-bold text-base text-stone-900">3. Information Sharing</h3>
          <p className="mt-1">
            We share delivery coordinates only with the specific vendor workshop manufacturing your furniture and our vetted two-person logistics carriers. We never sell customer records to third-party advertising brokers.
          </p>
        </div>
      </div>
    </div>
  );
};
