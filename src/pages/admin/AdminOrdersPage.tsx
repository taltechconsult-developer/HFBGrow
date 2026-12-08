import React, { useEffect, useState } from 'react';
import { Package, Search, MessageCircle, Check } from 'lucide-react';
import { api } from '../../services/api';
import { Order, OrderStatus } from '../../types';
import { formatNaira, formatDate, generateWhatsAppLink } from '../../utils/format';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [feedback, setFeedback] = useState('');

  const loadOrders = async () => {
    try {
      const res = await api.getAdminOrders();
      if (res.success) setOrders(res.orders);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    try {
      const res = await api.updateOrderStatus(orderId, newStatus, `Platform Admin set status to ${newStatus}`);
      if (res.success) {
        setOrders(orders.map(o => (o.id === orderId ? res.order : o)));
        setFeedback(`Order status set to ${newStatus}`);
        setTimeout(() => setFeedback(''), 2000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const filteredOrders = orders.filter(o =>
    statusFilter === 'all' || o.orderStatus === statusFilter
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Order Oversight</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Marketplace Orders & Escrow
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Audited log of customer transactions, Paystack reference codes, and 5% platform deductions.
        </p>
      </div>

      {feedback && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs flex items-center gap-2">
          <Check className="w-4 h-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Filter bar */}
      <div className="flex items-center gap-3">
        <span className="text-xs text-stone-500">Filter status:</span>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-1.5 text-xs rounded-lg border border-stone-300 bg-white"
        >
          <option value="all">All Orders</option>
          <option value="Paid">Paid (Pending Workshop)</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-stone-50/70 text-[11px] font-bold text-stone-600 uppercase">
                <th className="py-3.5 px-4">Order #</th>
                <th className="py-3.5 px-4">Customer</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Pieces & Ateliers</th>
                <th className="py-3.5 px-4">Total Paid</th>
                <th className="py-3.5 px-4">5% Commission</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-stone-50/50">
                  <td className="py-3.5 px-4 font-bold text-stone-900 font-mono">
                    #{order.orderNumber}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-stone-900">{order.customerName}</div>
                    <div className="text-[10px] text-stone-400">{order.customerEmail}</div>
                  </td>

                  <td className="py-3.5 px-4 text-stone-500">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="py-3.5 px-4">
                    <div className="text-stone-700 font-medium">
                      {order.items.map(i => `${i.productName} (x${i.quantity})`).join(', ')}
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-bold text-stone-900">
                    {formatNaira(order.totalAmount)}
                  </td>

                  <td className="py-3.5 px-4 font-bold text-emerald-800">
                    {formatNaira(order.totalCommission)}
                  </td>

                  <td className="py-3.5 px-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) => handleUpdateStatus(order.id, e.target.value as OrderStatus)}
                      className="px-2 py-1 text-xs rounded border border-stone-300 font-medium bg-white"
                    >
                      <option value="Paid">Paid</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <a
                      href={generateWhatsAppLink({
                        phoneNumber: order.deliveryInfo.phone,
                        customerName: order.customerName,
                        orderNumber: order.orderNumber,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 p-1.5 text-emerald-700 hover:bg-emerald-50 rounded"
                      title="WhatsApp Customer"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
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
