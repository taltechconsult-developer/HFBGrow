import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, Send, Clock, CheckCircle2 } from 'lucide-react';
import { generateWhatsAppLink } from '../../utils/format';

export const ContactUsPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Product Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappHref = generateWhatsAppLink({
    phoneNumber: '+2348003876448',
    customMessage: 'Hello FurniHub, I would like to contact your concierge regarding an order inquiry.',
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="max-w-2xl">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Client Concierge</span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 mt-1">
          How May We Assist You?
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">
          Whether you require customized sofa dimensions, trade discount quotes for hotel developments, or delivery updates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact Info Column */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-4">
            <h3 className="font-serif font-bold text-base text-stone-900">Showroom & Headquarters</h3>
            
            <div className="space-y-3 text-xs text-stone-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>Plot 18 Ahmadu Bello Way, Victoria Island, Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-800 shrink-0" />
                <span>+234 1 800 FURNI (38764)</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <span>concierge@furnihub.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-800 shrink-0" />
                <span>Monday - Saturday: 9:00 AM – 7:00 PM WAT</span>
              </div>
            </div>

            <div className="pt-3 border-t border-stone-100">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Instant WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-amber-50/70 border border-amber-200/80 space-y-2 text-xs">
            <h4 className="font-serif font-bold text-amber-950">Architect & Designer Trade Program</h4>
            <p className="text-amber-900/80 leading-relaxed">
              Interior architects and corporate specifiers receive dedicated project managers, sample swatches, and volume pricing.
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-2">
          <div className="p-8 rounded-2xl bg-white border border-stone-200 shadow-2xs">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif font-bold text-xl text-stone-900">Message Received</h3>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Our concierge team has received your inquiry and will reply to <span className="font-semibold">{email}</span> within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 px-4 py-2 border border-stone-300 text-xs font-semibold rounded-lg hover:bg-stone-50"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Ngozi Adeleke"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-xs focus:outline-none focus:border-amber-800"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ngozi@domain.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-xs focus:outline-none focus:border-amber-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Subject
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-xs bg-white focus:outline-none focus:border-amber-800"
                  >
                    <option value="Product Inquiry">Product Inquiry & Custom Sizes</option>
                    <option value="Order Tracking">Order Tracking & Logistics</option>
                    <option value="Vendor Application">Vendor / Atelier Application</option>
                    <option value="Architect Trade Program">Architect / Interior Trade Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about the pieces you are interested in, delivery location, or timeline..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-xs focus:outline-none focus:border-amber-800"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
