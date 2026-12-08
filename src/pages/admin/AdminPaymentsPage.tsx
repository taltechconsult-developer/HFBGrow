import React, { useEffect, useState } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Download, Search } from 'lucide-react';
import { api } from '../../services/api';
import { Payment } from '../../types';
import { formatNaira, formatDate } from '../../utils/format';

export const AdminPaymentsPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getAdminPayments();
        if (res.success) setPayments(res.payments);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const totalVolume = payments.reduce((acc, p) => acc + p.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Gateway Reconciliation</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Paystack Transaction Logs
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Real-time Paystack webhook & authorization verification records.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-stone-500">Total Gateway Volume</div>
          <div className="font-serif text-2xl font-bold text-stone-900">{formatNaira(totalVolume)}</div>
          <div className="text-[10px] text-stone-400">{payments.length} verified transactions</div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-2xs space-y-1">
          <div className="text-xs text-emerald-800 font-bold">Escrow Guarantee Status</div>
          <div className="font-serif text-2xl font-bold text-emerald-950">100% Protected</div>
          <div className="text-[10px] text-emerald-700">PCI-DSS Compliant Paystack Bridge</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-stone-500">Gateway Provider</div>
          <div className="font-serif text-2xl font-bold text-[#0BA4DB]">Paystack Live</div>
          <div className="text-[10px] text-stone-400">Currency: NGN (Nigerian Naira)</div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3.5 px-4">Paystack Reference</th>
                <th className="py-3.5 px-4">Customer Email</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Channel</th>
                <th className="py-3.5 px-4">Amount</th>
                <th className="py-3.5 px-4 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {payments.map((p) => (
                <tr key={p.id} className="hover:bg-stone-50/50">
                  <td className="py-3.5 px-4 font-mono font-bold text-stone-900">
                    {p.reference}
                  </td>
                  <td className="py-3.5 px-4 text-stone-700">
                    {p.customerEmail}
                  </td>
                  <td className="py-3.5 px-4 text-stone-500">
                    {formatDate(p.paidAt)}
                  </td>
                  <td className="py-3.5 px-4 capitalize font-medium text-stone-700">
                    {p.channel}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-stone-900 font-serif">
                    {formatNaira(p.amount)}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{p.status}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
