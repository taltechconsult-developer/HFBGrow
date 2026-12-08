import React, { useEffect, useState } from 'react';
import { Percent, TrendingUp, DollarSign, Check, Settings, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';
import { Order } from '../../types';
import { formatNaira, formatDate } from '../../utils/format';

export const AdminCommissionsPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [commissionRate, setCommissionRate] = useState<number>(5);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [ordersRes, settingsRes] = await Promise.all([
        api.getAdminOrders(),
        api.getAdminSettings(),
      ]);
      if (ordersRes.success) setOrders(ordersRes.orders);
      if (settingsRes.success && settingsRes.settings) {
        setCommissionRate(settingsRes.settings.commissionPercentage ?? 5);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateCommission = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await api.updateAdminSettings({ commissionPercentage: Number(commissionRate) });
      if (res.success) {
        setSavedMsg(true);
        setTimeout(() => setSavedMsg(false), 2500);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  };

  const totalGMV = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalCommission = orders.reduce((sum, o) => sum + o.totalCommission, 0);
  const totalVendorPayouts = orders.reduce((sum, o) => sum + o.totalVendorEarnings, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Marketplace Revenue</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Platform Commission Governance & Ledger
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Automatic 5% marketplace commission deduction breakdown for every sold piece.
        </p>
      </div>

      {/* Configurator Box */}
      <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2">
            <Percent className="w-5 h-5 text-amber-800" />
            <h2 className="font-serif font-bold text-base text-stone-900">Configurable Commission Rate</h2>
          </div>
          <p className="text-stone-500 text-xs mt-1 max-w-lg">
            This percentage is calculated across every order line item. Default is 5%. When a ₦100,000 dining table sells, the platform automatically earns ₦5,000 and ₦95,000 is credited to the artisan.
          </p>
        </div>

        <form onSubmit={handleUpdateCommission} className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <input
              type="number"
              min={1}
              max={30}
              step={0.5}
              value={commissionRate ?? 5}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
              className="w-24 px-3 py-2 text-sm border border-stone-300 rounded-lg font-bold text-stone-900"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 font-bold">%</span>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors"
          >
            {saving ? 'Updating...' : 'Save Rate'}
          </button>

          {savedMsg && (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Saved
            </span>
          )}
        </form>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-stone-500 font-medium">Total Marketplace GMV</div>
          <div className="font-serif text-2xl font-bold text-stone-900">{formatNaira(totalGMV)}</div>
          <div className="text-[10px] text-stone-400">Total gross furniture turnover</div>
        </div>

        <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-2xs space-y-1">
          <div className="text-xs text-emerald-800 font-bold">FurniHub Commission Retained ({commissionRate}%)</div>
          <div className="font-serif text-2xl font-bold text-emerald-950">{formatNaira(totalCommission)}</div>
          <div className="text-[10px] text-emerald-700">Retained for operations & marketing</div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="text-xs text-stone-500 font-medium">Total Artisan Payouts ({100 - commissionRate}%)</div>
          <div className="font-serif text-2xl font-bold text-stone-900">{formatNaira(totalVendorPayouts)}</div>
          <div className="text-[10px] text-stone-400">Disbursed to maker bank accounts</div>
        </div>
      </div>

      {/* Detailed Commission Ledger */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
        <h2 className="font-serif font-bold text-base text-stone-900">Per-Order Commission Breakdown</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Item & Atelier</th>
                <th className="py-3 px-4">Customer Paid</th>
                <th className="py-3 px-4">Platform Fee ({commissionRate}%)</th>
                <th className="py-3 px-4 text-right">Vendor Yield ({100 - commissionRate}%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-stone-50/50">
                  <td className="py-3 px-4 font-mono font-bold text-stone-900">#{o.orderNumber}</td>
                  <td className="py-3 px-4 text-stone-500">{formatDate(o.createdAt)}</td>
                  <td className="py-3 px-4 text-stone-700">
                    {o.items.map(i => `${i.productName} (${i.vendorName})`).join('; ')}
                  </td>
                  <td className="py-3 px-4 font-semibold text-stone-900">{formatNaira(o.subtotal)}</td>
                  <td className="py-3 px-4 font-bold text-emerald-800">+{formatNaira(o.totalCommission)}</td>
                  <td className="py-3 px-4 text-right font-medium text-stone-800">{formatNaira(o.totalVendorEarnings)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
