import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, HeartHandshake, Sparkles, Store, ArrowRight } from 'lucide-react';

export const AboutUsPage: React.FC = () => {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero Banner */}
      <section className="bg-stone-900 text-white py-20">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-widest">Our Heritage</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight">
            Elevating African Furniture Craftsmanship to the Global Stage
          </h1>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            FurniHub was founded on a singular realization: Africa is home to some of the world's most gifted master joiners and stonemasons, yet consumers frequently settled for disposable imported particle-board flat-packs.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">The Core Problem</span>
            <h2 className="font-serif text-3xl font-bold text-stone-900">
              The Middleman Era is Over.
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              Traditional high-end furniture showrooms mark up prices by 300% to 500% to cover cavernous retail rents in prime districts. The artisan who built the piece sees a fraction of that profit.
            </p>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              FurniHub operates on a fair <strong>5% platform commission</strong> model. 95% of proceeds go directly to the artisan workshop. This enables craftsmen to invest in higher-grade kiln-dried timbers, precision machinery, and fair master wages.
            </p>
          </div>

          <div className="aspect-4/3 rounded-2xl overflow-hidden shadow-lg bg-stone-100">
            <img
              src="https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=800&q=80"
              alt="Carpenter hand jointing mahogany"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
          <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-stone-900">Seasoned Hardwoods Only</h3>
            <p className="text-stone-500 text-xs leading-relaxed">
              Every timber piece is moisture-tested to between 8% and 12% moisture content to prevent seasonal warping or splitting in tropical or dry climates.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-stone-900">Paystack Escrow Assurance</h3>
            <p className="text-stone-500 text-xs leading-relaxed">
              Payments are held securely in escrow. Vendors receive their 95% settlement payout only when you have received and inspected your order.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-3">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-800 flex items-center justify-center font-bold">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-serif font-bold text-base text-stone-900">Direct Artisan Line</h3>
            <p className="text-stone-500 text-xs leading-relaxed">
              No faceless support bots. Customers talk directly via WhatsApp with the master workshop foreman making their sofa or dining suite.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 text-center">
        <div className="p-10 rounded-2xl bg-stone-100 border border-stone-200 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Are You a Furniture Artisan?</h2>
          <p className="text-stone-600 text-xs sm:text-sm max-w-lg mx-auto">
            Join Africa's fastest-growing furniture marketplace. Showcase your creations to thousands of residential and commercial buyers.
          </p>
          <div className="pt-2">
            <Link
              to="/become-vendor"
              className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold"
            >
              <Store className="w-4 h-4" />
              <span>Apply for an Atelier Storefront</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
