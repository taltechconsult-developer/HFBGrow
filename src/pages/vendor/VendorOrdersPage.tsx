import React, { useEffect, useState } from 'react';
import { Package, MessageCircle, Clock, Truck, CheckCircle2, ChevronDown, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Order, OrderStatus } from '../../types';
import { formatNaira, formatDate, generateWhatsAppLink } from '../../utils/format';

export const VendorOrdersPage: React.FC = () => {
  const { user, vendor } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const vendorId = vendor?.id || user?.vendorId || 'ven-1';

  const loadOrders = async () => {
    try {
      const res = await api.getVendorOrders(vendorId);
      if (res.success) {
        setOrders(res.orders);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, [vendorId]);

  const handleUpdateStatus = async (orderId: string, newStatus: OrderStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await api.updateOrderStatus(orderId, newStatus, `Atelier updated fulfillment status to ${newStatus}`);
      if (res.success) {
        setOrders(orders.map(o => (o.id === orderId ? res.order : o)));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="border-b border-stone-200 pb-4">
        <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Fulfillment Operations</span>
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
          Workshop Production & Orders
        </h1>
        <p className="text-stone-500 text-xs mt-0.5">
          Manage production timelines, update delivery status, and coordinate with clients on WhatsApp.
        </p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs text-stone-400">Loading production orders...</div>
      ) : orders.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-stone-200 space-y-3">
          <Package className="w-12 h-12 text-stone-300 mx-auto" />
          <h2 className="font-serif text-xl font-bold text-stone-900">No Orders Currently</h2>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            When customers place orders for your furniture pieces, they will show up here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const customerWhatsApp = generateWhatsAppLink({
              phoneNumber: order.deliveryInfo.phone,
              vendorName: vendor?.businessName || 'FurniHub Workshop',
              orderNumber: order.orderNumber,
              customerName: order.customerName,
              customMessage: `Hello ${order.customerName}, this is ${vendor?.businessName || 'the artisan workshop'}. We are preparing your order #${order.orderNumber}. We will confirm dispatch shortly!`,
            });

            const myItems = order.items.filter(i => i.vendorId === vendorId);
            const displayItems = myItems.length > 0 ? myItems : order.items;
            const myEarnings = displayItems.reduce((acc, curr) => acc + (curr.vendorEarnings || Math.round(curr.price * curr.quantity * 0.95)), 0);

            return (
              <div key={order.id} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-5">
                {/* Header Strip */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-100 gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-base text-stone-900">Order #{order.orderNumber}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        order.orderStatus === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.orderStatus === 'Shipped'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="text-[11px] text-stone-400 mt-0.5">
                      Placed: {formatDate(order.createdAt)} · Paystack Escrow Verified
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <a
                      href={customerWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat with Client</span>
                    </a>

                    {/* Status updater dropdown */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] text-stone-500 font-medium">Update Status:</span>
                      <select
                        value={order.orderStatus}
                        disabled={updatingId === order.id}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value as OrderStatus)}
                        className="px-2.5 py-1.5 text-xs bg-stone-50 border border-stone-300 rounded-lg font-semibold text-stone-800"
                      >
                        <option value="Processing">In Workshop (Processing)</option>
                        <option value="Shipped">Dispatched with Freight (Shipped)</option>
                        <option value="Delivered">Delivered & Assembled</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Items and Destination */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Items */}
                  <div className="lg:col-span-2 space-y-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                      Commission Pieces To Produce:
                    </span>
                    <div className="space-y-2">
                      {displayItems.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-100 text-xs">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.productImage}
                              alt={item.productName}
                              className="w-12 h-12 rounded object-cover bg-stone-200 shrink-0"
                            />
                            <div>
                              <div className="font-semibold text-stone-900">{item.productName}</div>
                              <div className="text-stone-500 text-[11px]">Quantity: {item.quantity} units</div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-stone-900">{formatNaira(item.price * item.quantity)}</div>
                            <div className="text-[10px] text-emerald-700">95% payout: {formatNaira(Math.round(item.price * item.quantity * 0.95))}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Customer Delivery info */}
                  <div className="p-4 rounded-xl bg-stone-50 border border-stone-100 text-xs space-y-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider block">
                      Delivery Destination:
                    </span>
                    <div className="font-bold text-stone-800">{order.deliveryInfo.customerName}</div>
                    <div className="text-stone-600">{order.deliveryInfo.phone}</div>
                    <div className="text-stone-600">{order.deliveryInfo.deliveryAddress}, {order.deliveryInfo.city}, {order.deliveryInfo.state}</div>
                    {order.deliveryInfo.deliveryNotes && (
                      <div className="text-stone-500 italic mt-1 text-[11px]">
                        "{order.deliveryInfo.deliveryNotes}"
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer strip: Net payout for this order */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs">
                  <div className="text-stone-500">
                    5% platform fee deducted automatically upon escrow release.
                  </div>
                  <div className="text-stone-900">
                    Net Workshop Earnings: <strong className="font-bold text-emerald-700 text-sm">{formatNaira(myEarnings)}</strong>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
