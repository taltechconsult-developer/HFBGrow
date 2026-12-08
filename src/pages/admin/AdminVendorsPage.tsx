import React, { useEffect, useState } from 'react';
import { Store, Check, X, ShieldCheck, MessageCircle, Landmark } from 'lucide-react';
import { api } from '../../services/api';
import { Vendor } from '../../types';
import { formatNaira, generateWhatsAppLink } from '../../utils/format';

export const AdminVendorsPage: React.FC = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState('');

  const loadVendors = async () => {
    try {
      const res = await api.getVendors();
      if (res.success) setVendors(res.vendors);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadVendors();
  }, []);

  const handleUpdateStatus = async (vendorId: string, status: 'approved' | 'rejected') => {
    try {
      const res = await api.updateVendorStatus(vendorId, status);
      if (res.success) {
        setVendors(vendors.map(v => (v.id === vendorId ? { ...v, status } : v)));
        setFeedback(`Vendor status updated to ${status}`);
        setTimeout(() => setFeedback(''), 2500);
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Guild Accreditation</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Artisan Atelier Management
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Approve, review, or suspend vendor storefronts, inspect timber provenance, and audit NUBAN settlement accounts.
        </p>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {vendors.map((vendor) => {
          const whatsappHref = generateWhatsAppLink({
            phoneNumber: vendor.whatsappNumber,
            vendorName: vendor.businessName,
            customMessage: `Hello ${vendor.businessName}, this is FurniHub Admin Governance regarding your atelier storefront.`,
          });

          return (
            <div
              key={vendor.id}
              className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Left Details */}
              <div className="flex items-start gap-4">
                <img
                  src={vendor.logo}
                  alt={vendor.businessName}
                  className="w-16 h-16 rounded-xl object-cover bg-stone-100 border border-stone-200 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif font-bold text-lg text-stone-900">{vendor.businessName}</h3>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      vendor.status === 'approved'
                        ? 'bg-emerald-100 text-emerald-800'
                        : vendor.status === 'pending'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {vendor.status}
                    </span>
                  </div>

                  <p className="text-xs text-stone-500 max-w-xl leading-relaxed">
                    {vendor.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 pt-1">
                    <span>Contact: <strong>{vendor.ownerName}</strong> ({vendor.email})</span>
                    <span>City: <strong>{vendor.city}, {vendor.state}</strong></span>
                    <span>Rating: <strong>{vendor.rating} ★</strong></span>
                  </div>

                  {/* Bank info */}
                  {vendor.bankDetails && (
                    <div className="pt-2 flex items-center gap-2 text-[11px] text-stone-500 font-mono">
                      <Landmark className="w-3.5 h-3.5 text-stone-400" />
                      <span>{vendor.bankDetails.bankName}: {vendor.bankDetails.accountNumber} ({vendor.bankDetails.accountName})</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0 w-full md:w-auto">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Atelier</span>
                </a>

                {vendor.status !== 'approved' && (
                  <button
                    onClick={() => handleUpdateStatus(vendor.id, 'approved')}
                    className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve Atelier</span>
                  </button>
                )}

                {vendor.status !== 'rejected' && (
                  <button
                    onClick={() => handleUpdateStatus(vendor.id, 'rejected')}
                    className="px-4 py-2 border border-red-200 text-red-700 hover:bg-red-50 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject / Suspend</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
