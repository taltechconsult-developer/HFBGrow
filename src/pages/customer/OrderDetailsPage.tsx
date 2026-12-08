import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Package, ArrowLeft, MessageCircle, Clock, Truck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Order } from '../../types';
import { api } from '../../services/api';
import { formatNaira, formatDate, formatDateTime, generateWhatsAppLink } from '../../utils/format';

export const OrderDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!id) return;
      try {
        const res = await api.getOrder(id);
        if (res.success && res.order) {
          setOrder(res.order);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) {
    return <div className="py-20 text-center text-xs text-stone-400">Loading order breakdown...</div>;
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900">Order Not Found</h2>
        <Link to="/customer/orders" className="text-xs font-semibold text-amber-800 underline">
          Back to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <Link to="/customer/orders" className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-900 mb-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Orders List</span>
          </Link>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Order #{order.orderNumber}
          </h1>
        </div>

        <div className="text-right">
          <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase ${
            order.orderStatus === 'Delivered'
              ? 'bg-emerald-100 text-emerald-800'
              : order.orderStatus === 'Shipped'
              ? 'bg-purple-100 text-purple-800'
              : 'bg-amber-100 text-amber-800'
          }`}>
            {order.orderStatus}
          </span>
          <div className="text-[11px] text-stone-400 mt-1">{formatDate(order.createdAt)}</div>
        </div>
      </div>

      {/* Status History Timeline */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
        <h2 className="font-serif font-bold text-sm text-stone-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-800" />
          <span>Fulfillment Progress & Log</span>
        </h2>

        <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-stone-200">
          {(order.statusHistory || []).map((step, idx) => (
            <div key={idx} className="relative flex items-start justify-between text-xs">
              <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-amber-800 ring-4 ring-white" />
              <div>
                <span className="font-bold text-stone-900 capitalize">{step.status}</span>
                <p className="text-stone-500 text-[11px] mt-0.5">{step.note}</p>
              </div>
              <span className="text-[10px] text-stone-400 shrink-0 ml-4">{formatDateTime(step.timestamp)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Ordered Products Breakdown */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
        <h2 className="font-serif font-bold text-sm text-stone-900">
          Ordered Artisan Pieces ({order.items.length})
        </h2>

        <div className="divide-y divide-stone-100">
          {order.items.map((item, idx) => {
            const itemWhatsApp = generateWhatsAppLink({
              vendorName: item.vendorName,
              orderNumber: order.orderNumber,
              productName: item.productName,
              customerName: order.customerName,
            });

            return (
              <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-4">
                  <img
                    src={item.productImage}
                    alt={item.productName}
                    className="w-16 h-16 rounded-xl object-cover bg-stone-100 shrink-0"
                  />
                  <div>
                    <div className="text-[10px] text-amber-900 font-bold uppercase">{item.vendorName}</div>
                    <div className="font-serif font-bold text-stone-900 text-sm">{item.productName}</div>
                    <div className="text-stone-500 text-[11px] mt-0.5">
                      {item.quantity} × {formatNaira(item.price)}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-right font-bold text-stone-900 text-sm">
                    {formatNaira(item.price * item.quantity)}
                  </div>

                  <a
                    href={itemWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Atelier</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing Summary */}
        <div className="pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatNaira(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>White-Glove Delivery</span>
            <span>{order.deliveryFee === 0 ? 'Free' : formatNaira(order.deliveryFee)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Promotional Discount</span>
              <span>-{formatNaira(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-100">
            <span>Total Paid (Paystack Ref: {order.paymentReference})</span>
            <span>{formatNaira(order.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* Delivery Coordinates */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-2 text-xs text-stone-600">
        <h3 className="font-serif font-bold text-stone-900 text-sm">Delivery Information</h3>
        <div>Recipient: <strong className="text-stone-800">{order.deliveryInfo.customerName}</strong> ({order.deliveryInfo.phone})</div>
        <div>Address: {order.deliveryInfo.deliveryAddress}, {order.deliveryInfo.city}, {order.deliveryInfo.state}</div>
        {order.deliveryInfo.deliveryNotes && (
          <div className="text-stone-400 italic">Elevator / Access instructions: {order.deliveryInfo.deliveryNotes}</div>
        )}
      </div>
    </div>
  );
};
