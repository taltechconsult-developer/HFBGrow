import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  Package,
  ShoppingBag,
  TrendingUp,
  Plus,
  Store,
  ArrowRight,
  Clock,
  ChevronRight,
  Percent,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { Order, Product } from '../../types';
import { formatNaira, formatDate } from '../../utils/format';

export const VendorDashboardPage: React.FC = () => {
  const { user, vendor } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVendorData() {
      const vendorId = vendor?.id || user?.vendorId || 'ven-1';
      try {
        const [statsRes, ordersRes, prodsRes] = await Promise.all([
          api.getVendorStats(vendorId),
          api.getVendorOrders(vendorId),
          api.getProducts({ vendorId }),
        ]);

        if (statsRes.success) setStats(statsRes.stats);
        if (ordersRes.success) setOrders(ordersRes.orders);
        if (prodsRes.success) setProducts(prodsRes.products);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadVendorData();
  }, [user, vendor]);

  const currentVendor = vendor || {
    businessName: 'Nordic Timber & Stone',
    totalSales: 4120000,
    totalEarnings: 3914000,
    commissionPaid: 206000,
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Master Atelier Portal</span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            {currentVendor.businessName}
          </h1>
          <p className="text-stone-500 text-xs mt-0.5">
            Manage catalogue, track production orders, and inspect your 95% net revenue disbursements.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/vendor/products/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-stone-900 hover:bg-amber-950 text-white rounded-lg text-xs font-bold shadow-xs transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Furniture Piece</span>
          </Link>

          <Link
            to="/vendor/profile"
            className="px-3.5 py-2.5 border border-stone-300 text-stone-700 hover:bg-stone-50 rounded-lg text-xs font-semibold"
          >
            Atelier Profile
          </Link>
        </div>
      </div>

      {/* 4 Financial & Operational KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Gross Sales */}
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-medium">Gross Customer Sales</span>
            <DollarSign className="w-4 h-4 text-stone-700" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {formatNaira(stats?.grossSales || currentVendor.totalSales)}
          </div>
          <div className="text-[11px] text-stone-400">Total customer orders gross</div>
        </div>

        {/* 5% Commission Deducted */}
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-amber-800">
            <span className="font-bold">5% Platform Commission</span>
            <Percent className="w-4 h-4 text-amber-700" />
          </div>
          <div className="font-serif text-2xl font-bold text-amber-900">
            {formatNaira(stats?.totalCommissionPaid || currentVendor.commissionPaid)}
          </div>
          <div className="text-[11px] text-amber-800/80">Covers Paystack fees & escrow</div>
        </div>

        {/* Net Atelier Earnings (95%) */}
        <div className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-emerald-800">
            <span className="font-bold">Net Workshop Payout (95%)</span>
            <TrendingUp className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="font-serif text-2xl font-bold text-emerald-950">
            {formatNaira(stats?.netEarnings || currentVendor.totalEarnings)}
          </div>
          <div className="text-[11px] text-emerald-700">Settled to verified bank account</div>
        </div>

        {/* Active Catalog & Orders */}
        <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-2">
          <div className="flex items-center justify-between text-xs text-stone-500">
            <span className="font-medium">Live Catalog / Orders</span>
            <Package className="w-4 h-4 text-stone-700" />
          </div>
          <div className="font-serif text-2xl font-bold text-stone-900">
            {products.length} <span className="text-xs font-sans text-stone-400 font-normal">pieces / {orders.length} orders</span>
          </div>
          <Link to="/vendor/products" className="text-[11px] text-amber-800 hover:underline flex items-center gap-0.5">
            <span>Manage inventory stock</span>
            <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Main Grid: Recent Orders + Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="font-serif font-bold text-base text-stone-900">Recent Customer Commissions</h2>
            <Link to="/vendor/orders" className="text-xs font-semibold text-amber-800 hover:underline">
              View All Orders
            </Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-xs text-stone-400">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="py-8 text-center text-xs text-stone-400">No customer orders received yet.</div>
          ) : (
            <div className="divide-y divide-stone-100">
              {orders.slice(0, 4).map((order) => {
                const vendorItem = order.items.find(i => i.vendorId === (vendor?.id || 'ven-1')) || order.items[0];
                return (
                  <div key={order.id} className="py-3.5 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="font-bold text-stone-900">
                        #{order.orderNumber} · {order.customerName}
                      </div>
                      <div className="text-stone-400 text-[11px]">
                        {formatDate(order.createdAt)} · {vendorItem?.productName} (x{vendorItem?.quantity})
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-stone-900">
                        {formatNaira(vendorItem ? vendorItem.vendorEarnings : order.totalVendorEarnings)}
                      </div>
                      <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mt-0.5 ${
                        order.orderStatus === 'Delivered'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Quick Atelier Management Navigation */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-3">
            <h3 className="font-serif font-bold text-sm text-stone-900">Workshop Management</h3>
            
            <div className="space-y-1.5 text-xs">
              <Link
                to="/vendor/products"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>My Products Catalog</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/vendor/products/new"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>Upload New Product</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/vendor/orders"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>Customer Orders & Status</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/vendor/sales"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>Sales Reports & Volume</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/vendor/earnings"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>Earnings & 5% Commissions</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/vendor/profile"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 font-medium text-stone-700"
              >
                <span>Bank Details & Workshop Profile</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
