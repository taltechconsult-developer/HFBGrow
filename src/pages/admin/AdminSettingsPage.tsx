import React, { useEffect, useState } from 'react';
import { Settings, Check, ShieldCheck, Percent, Truck, MessageCircle } from 'lucide-react';
import { api } from '../../services/api';

export const AdminSettingsPage: React.FC = () => {
  const [siteName, setSiteName] = useState('FurniHub');
  const [commissionRate, setCommissionRate] = useState<number>(5);
  const [supportEmail, setSupportEmail] = useState('concierge@furnihub.com');
  const [supportPhone, setSupportPhone] = useState('+234 1 800 FURNI');
  const [whatsappNumber, setWhatsappNumber] = useState('+2348003876448');
  const [freeShippingThreshold, setFreeShippingThreshold] = useState<number>(500000);
  const [announcement, setAnnouncement] = useState('Complimentary white-glove assembly on all dining suites & sofas over ₦500,000 across Lagos & Abuja');

  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    async function load() {
      const res = await api.getAdminSettings();
      if (res.success && res.settings) {
        setSiteName(res.settings.marketplaceName ?? res.settings.siteName ?? 'FurniHub');
        setCommissionRate(res.settings.commissionPercentage ?? res.settings.commissionRate ?? 5);
        setSupportEmail(res.settings.supportEmail ?? 'concierge@furnihub.com');
        setSupportPhone(res.settings.supportPhone ?? '+234 1 800 FURNI');
        setWhatsappNumber(res.settings.supportWhatsApp ?? res.settings.whatsappNumber ?? '+2348003876448');
        setFreeShippingThreshold(res.settings.freeDeliveryThreshold ?? res.settings.freeShippingThreshold ?? 500000);
        setAnnouncement(res.settings.promoAnnouncement ?? res.settings.announcement ?? '');
      }
    }
    load();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg('');

    try {
      const res = await api.updateAdminSettings({
        marketplaceName: siteName,
        commissionPercentage: Number(commissionRate),
        supportEmail,
        supportPhone,
        supportWhatsApp: whatsappNumber,
        freeDeliveryThreshold: Number(freeShippingThreshold),
        promoAnnouncement: announcement,
      });

      if (res.success) {
        setSuccessMsg('Marketplace configuration updated successfully.');
        setTimeout(() => setSuccessMsg(''), 3000);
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
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Global Configuration</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Marketplace Settings
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Configure commission percentages, Paystack gateway parameters, and white-glove delivery thresholds.
        </p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        {/* Section 1: Business Economics */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-2">
            <Percent className="w-4 h-4 text-amber-800" />
            <span>1. Marketplace Business Model & Commission</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Platform Commission Fee (%) *
              </label>
              <input
                type="number"
                min={0}
                max={50}
                step={0.5}
                required
                value={commissionRate}
                onChange={(e) => setCommissionRate(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 font-bold font-mono"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block">
                Standard: 5%. Deducted from vendor retail price before payout.
              </span>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Free Delivery Minimum Threshold (₦) *
              </label>
              <input
                type="number"
                min={0}
                required
                value={freeShippingThreshold}
                onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 font-mono"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block">
                Orders equal or exceeding this qualify for free freight.
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Concierge */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-2">
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>2. Client Concierge & WhatsApp Routing</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Platform Name
              </label>
              <input
                type="text"
                required
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Support Email
              </label>
              <input
                type="email"
                required
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                WhatsApp Order Hotline
              </label>
              <input
                type="text"
                required
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Homepage Banner */}
        <div className="space-y-4">
          <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
            3. Global Announcement Banner
          </h3>

          <div>
            <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
              Top Header Bar Notification
            </label>
            <textarea
              rows={2}
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-stone-100 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors"
          >
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
};
