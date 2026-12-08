import React, { useEffect, useState } from 'react';
import { TrendingUp, DollarSign, Package, Calendar } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Order, Product } from '../../types';
import { formatNaira, formatDate } from '../../utils/format';

export const VendorSalesPage: React.FC = () => {
  const { user, vendor } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const vendorId = vendor?.id || user?.vendorId || 'ven-1';

  useEffect(() => {
    async function load() {
      try {
        const [ordersRes, prodsRes] = await Promise.all([
          api.getVendorOrders(vendorId),
          api.getProducts({ vendorId }),
        ]);
        if (ordersRes.success) setOrders(ordersRes.orders);
        if (prodsRes.success) setProducts(prodsRes.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [vendorId]);

  const totalGross = orders.reduce((sum, o) => sum + o.subtotal, 0);
  const totalCommission = Math.round(totalGross * 0.05);
  const totalNet = totalGross - totalCommission;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Analytics & Volume</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Atelier Sales Performance
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Audited sales metrics across your handcrafted furniture catalog.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="text-xs text-stone-500 font-medium">Gross Furniture Revenue</div>
          <div className="font-serif text-3xl font-bold text-stone-900">{formatNaira(totalGross)}</div>
          <div className="text-[11px] text-stone-400">Total volume across {orders.length} orders</div>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="text-xs text-amber-800 font-bold">5% Platform Commission Deductions</div>
          <div className="font-serif text-3xl font-bold text-amber-900">-{formatNaira(totalCommission)}</div>
          <div className="text-[11px] text-stone-400">Escrow and card fee overheads</div>
        </div>

        <div className="p-6 rounded-2xl bg-emerald-50/60 border border-emerald-200 shadow-2xs space-y-2">
          <div className="text-xs text-emerald-800 font-bold">Net Workshop Realization (95%)</div>
          <div className="font-serif text-3xl font-bold text-emerald-950">{formatNaira(totalNet)}</div>
          <div className="text-[11px] text-emerald-700">Bank payouts disbursed</div>
        </div>
      </div>

      {/* Sales breakdown by order */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
        <h2 className="font-serif font-bold text-base text-stone-900">Historical Sales Ledger</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Pieces Sold</th>
                <th className="py-3 px-4">Gross Amount</th>
                <th className="py-3 px-4">5% Commission</th>
                <th className="py-3 px-4 text-right">Net Workshop Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.map((o) => {
                const commission = Math.round(o.subtotal * 0.05);
                const net = o.subtotal - commission;
                return (
                  <tr key={o.id} className="hover:bg-stone-50/50">
                    <td className="py-3 px-4 font-bold text-stone-900">#{o.orderNumber}</td>
                    <td className="py-3 px-4 text-stone-500">{formatDate(o.createdAt)}</td>
                    <td className="py-3 px-4 text-stone-700">
                      {o.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')}
                    </td>
                    <td className="py-3 px-4 font-semibold text-stone-900">{formatNaira(o.subtotal)}</td>
                    <td className="py-3 px-4 text-amber-800">-{formatNaira(commission)}</td>
                    <td className="py-3 px-4 text-right font-bold text-emerald-800">{formatNaira(net)}</td>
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
