import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Store, MessageCircle, Landmark, CheckCircle2, ShieldCheck } from 'lucide-react';

export const VendorProfilePage: React.FC = () => {
  const { vendor, updateVendor } = useAuth();

  const [businessName, setBusinessName] = useState(vendor?.businessName || 'Nordic Timber & Stone');
  const [description, setDescription] = useState(
    vendor?.description ||
      'Master joiners hand-carving sustainable Scandinavian and African hardwood furniture with 25-year structural warranties.'
  );
  const [whatsappNumber, setWhatsappNumber] = useState(vendor?.whatsappNumber || '+2348039281729');
  const [address, setAddress] = useState(vendor?.address || 'Plot 12 Industrial Avenue, Ikeja');
  const [city, setCity] = useState(vendor?.city || 'Lagos');
  const [state, setState] = useState(vendor?.state || 'Lagos');
  const [logo, setLogo] = useState(
    vendor?.logo || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=200&q=80'
  );
  const [banner, setBanner] = useState(
    vendor?.banner || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80'
  );

  // Bank
  const [bankName, setBankName] = useState(vendor?.bankDetails?.bankName || 'Zenith Bank');
  const [accountNumber, setAccountNumber] = useState(vendor?.bankDetails?.accountNumber || '1012398471');
  const [accountName, setAccountName] = useState(vendor?.bankDetails?.accountName || 'Nordic Timber & Stone Ltd');

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vendor?.id) return;
    setSaving(true);
    setSuccess(false);

    try {
      const res = await api.updateVendorProfile(vendor.id, {
        businessName,
        description,
        whatsappNumber,
        address,
        city,
        state,
        logo,
        banner,
        bankDetails: {
          bankName,
          accountNumber,
          accountName,
        },
      });

      if (res.success && res.vendor) {
        updateVendor(res.vendor);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Workshop Settings</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Atelier Profile & Settlement Details
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Public storefront presence, WhatsApp customer order hotline, and NUBAN bank accounts.
        </p>
      </div>

      {success && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Atelier profile and settlement coordinates successfully updated.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Basic Atelier Details */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            1. Public Storefront & Bio
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Atelier / Brand Name *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Direct WhatsApp Hotline *
              </label>
              <input
                type="tel"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
              Atelier Craftsmanship Bio *
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                City *
              </label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                State *
              </label>
              <input
                type="text"
                required
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>
          </div>
        </div>

        {/* Media URLs */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            2. Brand Logo & Cover Artwork
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Logo Image URL
              </label>
              <input
                type="url"
                value={logo}
                onChange={(e) => setLogo(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Workshop Banner Image URL
              </label>
              <input
                type="url"
                value={banner}
                onChange={(e) => setBanner(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>
          </div>
        </div>

        {/* Bank Settlement Account */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-amber-800" />
            <span>3. Bank Settlement Information (95% Payouts)</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Bank Name *
              </label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                10-Digit NUBAN Account # *
              </label>
              <input
                type="text"
                required
                maxLength={10}
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 font-mono"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Account Beneficiary Name *
              </label>
              <input
                type="text"
                required
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors"
          >
            {saving ? 'Updating...' : 'Save Profile Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};
