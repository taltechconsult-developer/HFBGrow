import React, { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, MessageCircle, ArrowRight, Printer } from 'lucide-react';
import { Order } from '../../types';
import { api } from '../../services/api';
import { formatNaira, generateWhatsAppLink } from '../../utils/format';

export const PaymentConfirmationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>((location.state as any)?.order || null);
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    async function fetchOrder() {
      if (!id || order) return;
      try {
        const res = await api.getOrder(id);
        if (res.success && res.order) {
          setOrder(res.order);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchOrder();
  }, [id, order]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-pulse">
        <div className="h-12 w-12 bg-stone-200 rounded-full mx-auto mb-4" />
        <div className="h-6 w-48 bg-stone-200 rounded mx-auto" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900">Order Record Not Found</h2>
        <Link to="/shop" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold">
          Return to Shop
        </Link>
      </div>
    );
  }

  const primaryVendor = order.items[0]?.vendorName || 'FurniHub Concierge';
  const whatsappHref = generateWhatsAppLink({
    vendorName: primaryVendor,
    orderNumber: order.orderNumber,
    customerName: order.customerName,
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-8">
      {/* Success Card */}
      <div className="bg-white rounded-2xl border border-stone-200 p-8 shadow-xs text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest">
            Payment Verified · Paystack
          </span>
          <h1 className="font-serif text-3xl font-bold text-stone-900">
            Thank You For Your Order!
          </h1>
          <p className="text-xs text-stone-500 max-w-md mx-auto">
            Order <span className="font-semibold text-stone-800">#{order.orderNumber}</span> has been confirmed. The artisan atelier has been dispatched to prepare and blanket-wrap your pieces.
          </p>
        </div>

        {/* Quick details strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-stone-50 border border-stone-100 text-xs text-left max-w-xl mx-auto">
          <div>
            <span className="text-stone-400 block text-[10px]">Order Date</span>
            <span className="font-semibold text-stone-800">{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>
          <div>
            <span className="text-stone-400 block text-[10px]">Payment Status</span>
            <span className="font-semibold text-emerald-700 capitalize">{order.paymentStatus}</span>
          </div>
          <div>
            <span className="text-stone-400 block text-[10px]">Total Paid</span>
            <span className="font-semibold text-stone-900">{formatNaira(order.totalAmount)}</span>
          </div>
          <div>
            <span className="text-stone-400 block text-[10px]">Paystack Ref</span>
            <span className="font-mono text-[10px] text-stone-600 truncate block">{order.paymentReference}</span>
          </div>
        </div>

        {/* WhatsApp Real-Time Tracking Link */}
        <div className="pt-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Connect on WhatsApp for Dispatch Tracking</span>
          </a>
        </div>
      </div>

      {/* Itemized Order Receipt */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h2 className="font-serif font-bold text-base text-stone-900">
            Order Items ({order.items.length})
          </h2>
          <button
            onClick={() => window.print()}
            className="text-xs text-stone-500 hover:text-stone-900 flex items-center gap-1"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>
        </div>

        <div className="divide-y divide-stone-100">
          {order.items.map((item, idx) => (
            <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={item.productImage}
                  alt={item.productName}
                  className="w-12 h-12 rounded object-cover bg-stone-100 shrink-0"
                />
                <div>
                  <div className="text-[10px] text-amber-900 font-semibold">{item.vendorName}</div>
                  <div className="font-medium text-stone-900">{item.productName}</div>
                  <div className="text-stone-400 text-[11px]">Qty: {item.quantity}</div>
                </div>
              </div>
              <div className="text-right font-semibold text-stone-900">
                {formatNaira(item.price * item.quantity)}
              </div>
            </div>
          ))}
        </div>

        {/* Totals */}
        <div className="pt-4 border-t border-stone-200 space-y-1.5 text-xs text-stone-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatNaira(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Delivery Fee</span>
            <span>{order.deliveryFee === 0 ? 'Free' : formatNaira(order.deliveryFee)}</span>
          </div>
          {order.discount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Discount</span>
              <span>-{formatNaira(order.discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-bold text-stone-900 pt-2 border-t border-stone-100">
            <span>Total Paid</span>
            <span>{formatNaira(order.totalAmount)}</span>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="pt-4 border-t border-stone-100 text-xs text-stone-600 space-y-1">
          <div className="font-bold text-stone-800">Delivery Address:</div>
          <div>{order.deliveryInfo.customerName} · {order.deliveryInfo.phone}</div>
          <div>{order.deliveryInfo.deliveryAddress}, {order.deliveryInfo.city}, {order.deliveryInfo.state}</div>
          {order.deliveryInfo.deliveryNotes && (
            <div className="text-stone-400 italic">Notes: {order.deliveryInfo.deliveryNotes}</div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-stone-100">
          <Link
            to="/customer/orders"
            className="w-full sm:w-auto px-5 py-2.5 border border-stone-300 text-stone-700 rounded-lg text-xs font-semibold text-center hover:bg-stone-50"
          >
            View All My Orders
          </Link>
          <Link
            to="/shop"
            className="w-full sm:w-auto px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold text-center hover:bg-amber-900"
          >
            Continue Browsing
          </Link>
        </div>
      </div>
    </div>
  );
};
