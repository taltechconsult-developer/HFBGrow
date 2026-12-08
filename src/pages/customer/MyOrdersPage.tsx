import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ChevronRight, MessageCircle } from 'lucide-react';
import { Order } from '../../types';
import { api } from '../../services/api';
import { formatNaira, formatDate, generateWhatsAppLink } from '../../utils/format';

export const MyOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getMyOrders();
        if (res.success) {
          setOrders(res.orders);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-stone-200 pb-4">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Order History</h1>
        <p className="text-xs text-stone-500 mt-0.5">Track your orders, delivery status, and workshop progress.</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs text-stone-400">Loading orders...</div>
      ) : orders.length === 0 ? (
        <div className="py-16 text-center bg-white rounded-2xl border border-stone-200 space-y-3">
          <Package className="w-12 h-12 text-stone-300 mx-auto" />
          <h2 className="font-serif text-xl font-bold text-stone-900">No Orders Found</h2>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            You haven't placed any furniture orders yet.
          </p>
          <Link to="/shop" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-amber-900">
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => {
            const primaryVendor = order.items[0]?.vendorName || 'FurniHub';
            const whatsappHref = generateWhatsAppLink({
              vendorName: primaryVendor,
              orderNumber: order.orderNumber,
              customerName: order.customerName,
            });

            return (
              <div key={order.id} className="bg-white rounded-xl border border-stone-200 p-6 shadow-2xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-stone-100 gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-serif font-bold text-sm text-stone-900">Order #{order.orderNumber}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        order.orderStatus === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : order.orderStatus === 'Shipped'
                          ? 'bg-purple-100 text-purple-800'
                          : order.orderStatus === 'Processing'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="text-[11px] text-stone-400">
                      Date: {formatDate(order.createdAt)} · Paystack Ref: {order.paymentReference}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-lg text-xs font-medium flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp Atelier</span>
                    </a>

                    <Link
                      to={`/customer/orders/${order.id}`}
                      className="px-3 py-1.5 bg-stone-900 text-white hover:bg-amber-900 rounded-lg text-xs font-semibold flex items-center gap-1"
                    >
                      <span>Order Details</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Items preview */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex gap-3 text-xs bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-12 h-12 rounded object-cover bg-stone-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="font-semibold text-stone-900 truncate">{item.productName}</div>
                        <div className="text-stone-500 text-[11px]">{item.quantity} × {formatNaira(item.price)}</div>
                        <div className="text-amber-900 text-[10px] font-medium">{item.vendorName}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 flex justify-between items-center text-xs text-stone-600">
                  <span>Delivering to: <strong className="text-stone-800">{order.deliveryInfo.city}, {order.deliveryInfo.state}</strong></span>
                  <span>Total Paid: <strong className="text-stone-900 font-serif text-sm">{formatNaira(order.totalAmount)}</strong></span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
