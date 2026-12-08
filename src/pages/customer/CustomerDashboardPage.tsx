import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Heart, User as UserIcon, Clock, ChevronRight, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { Order } from '../../types';
import { api } from '../../services/api';
import { formatNaira, formatDate } from '../../utils/format';

export const CustomerDashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { wishlistCount } = useWishlist();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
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
    loadOrders();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Customer Sanctuary</span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            Welcome back, {user?.name || 'Collector'}
          </h1>
          <p className="text-stone-500 text-xs mt-0.5">
            Track active furniture commissions, review past purchases, or manage delivery locations.
          </p>
        </div>

        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-900 text-white rounded-lg text-xs font-semibold hover:bg-amber-900 self-start sm:self-auto"
        >
          <span>Explore New Creations</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span className="font-medium">Total Orders</span>
            <Package className="w-4 h-4 text-amber-800" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">{orders.length}</div>
          <Link to="/customer/orders" className="text-[11px] text-amber-800 hover:underline flex items-center gap-0.5 font-medium">
            <span>View order history</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span className="font-medium">Wishlist Pieces</span>
            <Heart className="w-4 h-4 text-red-600" />
          </div>
          <div className="text-2xl font-serif font-bold text-stone-900">{wishlistCount}</div>
          <Link to="/wishlist" className="text-[11px] text-amber-800 hover:underline flex items-center gap-0.5 font-medium">
            <span>View saved furniture</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="p-6 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-stone-500 text-xs">
            <span className="font-medium">Account Details</span>
            <UserIcon className="w-4 h-4 text-stone-600" />
          </div>
          <div className="text-sm font-semibold text-stone-900 truncate">{user?.email}</div>
          <Link to="/customer/profile" className="text-[11px] text-amber-800 hover:underline flex items-center gap-0.5 font-medium">
            <span>Manage shipping address</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Recent Orders List */}
      <div className="bg-white rounded-2xl border border-stone-200 shadow-2xs p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <h2 className="font-serif font-bold text-base text-stone-900">Recent Orders</h2>
          <Link to="/customer/orders" className="text-xs font-semibold text-amber-800 hover:underline">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-stone-400">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <ShoppingBag className="w-10 h-10 text-stone-300 mx-auto" />
            <h3 className="text-sm font-bold text-stone-800">No Orders Placed Yet</h3>
            <p className="text-xs text-stone-500">Discover handcrafted artisan furniture ready for delivery.</p>
            <Link to="/shop" className="inline-block px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-lg">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-stone-100">
            {orders.slice(0, 4).map((order) => (
              <div key={order.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-stone-900">#{order.orderNumber}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      order.orderStatus === 'Delivered'
                        ? 'bg-emerald-100 text-emerald-800'
                        : order.orderStatus === 'Processing'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {order.orderStatus}
                    </span>
                  </div>
                  <div className="text-stone-500 text-[11px]">
                    Placed on {formatDate(order.createdAt)} · {order.items.length} item(s)
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4">
                  <div className="text-right">
                    <div className="font-bold text-stone-900">{formatNaira(order.totalAmount)}</div>
                    <div className="text-[10px] text-stone-400 capitalize">{order.paymentMethod}</div>
                  </div>

                  <Link
                    to={`/customer/orders/${order.id}`}
                    className="px-3 py-1.5 border border-stone-300 hover:bg-stone-50 text-stone-700 rounded-lg text-xs font-semibold"
                  >
                    Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
