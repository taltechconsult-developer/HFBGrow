import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, MessageCircle, ShieldCheck, Truck, Clock } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/format';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const whatsappHref = generateWhatsAppLink({
    phoneNumber: '+2348003876448',
    customMessage: 'Hello FurniHub, I would like to inquire about furniture collections.',
  });

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      {/* Trust Badges */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-stone-800/80">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-stone-900 flex items-center justify-center text-amber-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Verified Master Ateliers</h4>
              <p className="text-stone-400 text-xs mt-1">Every workshop is rigorously vetted for timber seasoning & craftsmanship.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-stone-900 flex items-center justify-center text-amber-400 shrink-0">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">White-Glove Delivery</h4>
              <p className="text-stone-400 text-xs mt-1">Carefully blanket-wrapped transport and complimentary in-room assembly.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-stone-900 flex items-center justify-center text-amber-400 shrink-0">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Paystack Secure Escrow</h4>
              <p className="text-stone-400 text-xs mt-1">Bank-grade encryption. Vendor funds released upon verified delivery.</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-stone-900 flex items-center justify-center text-emerald-400 shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-white font-medium text-sm">Direct WhatsApp Hotline</h4>
              <p className="text-stone-400 text-xs mt-1">Connect with artisans in real-time for bespoke dimensions and queries.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12">
          {/* Column 1: Brand & Contact */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-amber-800 rounded-lg flex items-center justify-center text-white">
                <span className="font-serif font-bold text-lg">F</span>
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                Furni<span className="text-amber-500">Hub</span>
              </span>
            </Link>
            <p className="text-stone-400 text-xs leading-relaxed max-w-sm">
              Africa's premier destination for handcrafted furniture. Connecting discerning homeowners, interior architects, and hospitality designers directly with master joiners and boutique ateliers.
            </p>

            <div className="pt-2 space-y-2 text-xs text-stone-300">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Showroom: 18 Ahmadu Bello Way, Victoria Island, Lagos</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+234 1 800 FURNI (38764)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>concierge@furnihub.com</span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600/90 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Customer Concierge</span>
              </a>
            </div>
          </div>

          {/* Column 2: Collections */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wide mb-4">Collections</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/shop?category=Sofas%20%26%20Sectionals" className="hover:text-amber-400 transition-colors">Sofas & Sectionals</Link></li>
              <li><Link to="/shop?category=Beds%20%26%20Headboards" className="hover:text-amber-400 transition-colors">Beds & Headboards</Link></li>
              <li><Link to="/shop?category=Dining%20Tables" className="hover:text-amber-400 transition-colors">Marble & Oak Dining</Link></li>
              <li><Link to="/shop?category=Chairs%20%26%20Armchairs" className="hover:text-amber-400 transition-colors">Sculptural Chairs</Link></li>
              <li><Link to="/shop?category=Wardrobes%20%26%20Storage" className="hover:text-amber-400 transition-colors">Wardrobes & Credenzas</Link></li>
              <li><Link to="/shop?category=Office%20Furniture" className="hover:text-amber-400 transition-colors">Executive Standing Desks</Link></li>
              <li><Link to="/shop?category=Outdoor%20Furniture" className="hover:text-amber-400 transition-colors">Teak Patio Sets</Link></li>
            </ul>
          </div>

          {/* Column 3: Platform & Marketplace */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wide mb-4">Marketplace</h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/become-vendor" className="text-amber-400 hover:underline font-medium">Become a Vendor</Link></li>
              <li><Link to="/shop?tab=vendors" className="hover:text-amber-400 transition-colors">Browse Ateliers</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About FurniHub</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors">Contact & FAQs</Link></li>
              <li><Link to="/terms" className="hover:text-amber-400 transition-colors">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-amber-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/login" className="hover:text-amber-400 transition-colors">Vendor Login</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h4 className="font-serif text-white font-semibold text-sm tracking-wide mb-4">Newsletter</h4>
            <p className="text-stone-400 text-xs mb-3">
              Receive curated lookbooks, seasonal wood release drops, and private showroom invitations.
            </p>
            {subscribed ? (
              <div className="p-3 bg-stone-900 border border-emerald-800 text-emerald-400 rounded-lg text-xs">
                ✓ Thank you for subscribing to the FurniHub Journal.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-stone-500 focus:outline-none focus:border-amber-600"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-800 hover:bg-amber-700 text-white rounded-lg px-3 py-2 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Subscribe</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {new Date().getFullYear()} FurniHub Technologies Limited. All rights reserved.</p>
          <div className="flex items-center gap-4 text-stone-400">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
              <span>Paystack Secured</span>
            </span>
            <span>·</span>
            <Link to="/terms" className="hover:underline">5% Platform Commission Terms</Link>
            <span>·</span>
            <Link to="/privacy" className="hover:underline">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
