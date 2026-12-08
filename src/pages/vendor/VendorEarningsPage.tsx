import React, { useEffect, useState } from 'react';
import { DollarSign, Landmark, ArrowDownLeft, ShieldCheck, Download } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { formatNaira, formatDate } from '../../utils/format';
import { Order } from '../../types';

export const VendorEarningsPage: React.FC = () => {
  const { user, vendor } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const vendorId = vendor?.id || user?.vendorId || 'ven-1';

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getVendorOrders(vendorId);
        if (res.success) setOrders(res.orders);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [vendorId]);

  const bank = vendor?.bankDetails || {
    bankName: 'Zenith Bank',
    accountNumber: '1012398471',
    accountName: 'Nordic Timber & Stone Ltd',
  };

  const totalGross = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalCommission = Math.round(totalGross * 0.05);
  const totalNet = totalGross - totalCommission;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Financial Payouts</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Workshop Earnings & Escrow Disbursements
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Audited breakdown of every commission deduction and bank transfer to your NUBAN account.
        </p>
      </div>

      {/* Settlement Account Card */}
      <div className="p-6 rounded-2xl bg-stone-900 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] text-stone-400 uppercase tracking-wider font-semibold">Active Settlement Account</div>
            <div className="text-lg font-bold font-serif text-white">{bank.accountName}</div>
            <div className="text-xs text-stone-300 font-mono mt-0.5">
              {bank.bankName} · {bank.accountNumber}
            </div>
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>NUBAN Verified for Automated Paystack Payouts</span>
          </div>
          <div className="text-[10px] text-stone-400 mt-1">
            Settlement Frequency: T+2 days after customer receipt sign-off
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-stone-500">Gross Commission Revenue</div>
          <div className="font-serif text-2xl font-bold text-stone-900">{formatNaira(totalGross)}</div>
          <div className="text-[10px] text-stone-400">100% of product prices</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-amber-800 font-bold">5% Platform Commission Deducted</div>
          <div className="font-serif text-2xl font-bold text-amber-900">-{formatNaira(totalCommission)}</div>
          <div className="text-[10px] text-stone-400">Fixed marketplace margin</div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-2xs space-y-1">
          <div className="text-xs text-emerald-800 font-bold">Net Payout to Bank (95%)</div>
          <div className="font-serif text-2xl font-bold text-emerald-950">{formatNaira(totalNet)}</div>
          <div className="text-[10px] text-emerald-700">Disbursed to {bank.bankName}</div>
        </div>
      </div>

      {/* Payout History Ledger */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h2 className="font-serif font-bold text-base text-stone-900">Escrow Payout Audit Trail</h2>
          <button
            onClick={() => window.print()}
            className="text-xs text-stone-600 hover:text-stone-900 flex items-center gap-1 font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Statement</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Order Ref</th>
                <th className="py-3 px-4">Gross Sale</th>
                <th className="py-3 px-4">5% Commission</th>
                <th className="py-3 px-4">Net Remitted</th>
                <th className="py-3 px-4 text-right">Disbursement Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => {
                const commission = Math.round(o.subtotal * 0.05);
                const net = o.subtotal - commission;
                return (
                  <tr key={o.id} className="hover:bg-stone-50/50">
                    <td className="py-3 px-4 text-stone-500">{formatDate(o.createdAt)}</td>
                    <td className="py-3 px-4 font-bold text-stone-900">#{o.orderNumber}</td>
                    <td className="py-3 px-4 font-semibold text-stone-800">{formatNaira(o.subtotal)}</td>
                    <td className="py-3 px-4 text-amber-800">-{formatNaira(commission)}</td>
                    <td className="py-3 px-4 font-bold text-emerald-800">{formatNaira(net)}</td>
                    <td className="py-3 px-4 text-right">
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        <ArrowDownLeft className="w-3 h-3" />
                        <span>Settled (Escrow Released)</span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
