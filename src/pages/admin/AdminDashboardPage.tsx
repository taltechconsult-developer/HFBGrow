import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Store,
  Package,
  ShoppingBag,
  DollarSign,
  Percent,
  TrendingUp,
  Settings,
  ChevronRight,
  ShieldCheck,
  Check,
} from 'lucide-react';
import { api } from '../../services/api';
import { AdminStats, Order } from '../../types';
import { formatNaira, formatDate } from '../../utils/format';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [commissionRate, setCommissionRate] = useState<number>(5);
  const [commissionSaving, setCommissionSaving] = useState(false);
  const [commissionSavedMsg, setCommissionSavedMsg] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    try {
      const [statsRes, ordersRes, settingsRes] = await Promise.all([
        api.getAdminStats(),
        api.getAdminOrders(),
        api.getAdminSettings(),
      ]);

      if (statsRes.success) setStats(statsRes.stats);
      if (ordersRes.success) setRecentOrders(ordersRes.orders.slice(0, 5));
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
    loadAdminData();
  }, []);

  const handleUpdateCommissionRate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCommissionSaving(true);
    try {
      const res = await api.updateAdminSettings({ commissionPercentage: Number(commissionRate) });
      if (res.success) {
        setCommissionSavedMsg(true);
        setTimeout(() => setCommissionSavedMsg(false), 2500);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setCommissionSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-amber-800 text-xs font-bold uppercase tracking-widest">Platform Administration</span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1">
            FurniHub Operations Headquarters
          </h1>
          <p className="text-stone-500 text-xs mt-0.5">
            Full marketplace oversight: vendor vetting, platform commission controls, order escrow, and user governance.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-stone-300 text-stone-700 hover:bg-stone-50 rounded-lg text-xs font-semibold"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Marketplace Settings</span>
          </Link>
        </div>
      </div>

      {/* Commission Rate Control Strip */}
      <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-800 text-white flex items-center justify-center font-bold">
            %
          </div>
          <div>
            <div className="font-serif font-bold text-sm text-stone-900">
              Configurable Platform Commission Rate
            </div>
            <div className="text-stone-600 text-xs">
              Currently set to <strong>{commissionRate}%</strong>. Applied automatically to all vendor sales on the platform.
            </div>
          </div>
        </div>

        <form onSubmit={handleUpdateCommissionRate} className="flex items-center gap-2">
          <div className="relative">
            <input
              type="number"
              min={1}
              max={30}
              step={0.5}
              value={commissionRate ?? 5}
              onChange={(e) => setCommissionRate(Number(e.target.value))}
              className="w-24 px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-lg font-bold text-stone-900"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 font-bold">%</span>
          </div>

          <button
            type="submit"
            disabled={commissionSaving}
            className="px-4 py-1.5 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            {commissionSaving ? 'Saving...' : 'Update Margin'}
          </button>

          {commissionSavedMsg && (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" /> Saved
            </span>
          )}
        </form>
      </div>

      {/* Main 6 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Gross GMV */}
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-medium uppercase tracking-wider">Gross GMV</span>
            <DollarSign className="w-4 h-4 text-stone-600" />
          </div>
          <div className="font-serif text-lg font-bold text-stone-900 truncate">
            {formatNaira(stats?.totalRevenue || 12450000)}
          </div>
          <div className="text-[10px] text-stone-400">Total customer orders</div>
        </div>

        {/* 5% Platform Earnings */}
        <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-emerald-800">
            <span className="text-[11px] font-bold uppercase tracking-wider">Marketplace Net</span>
            <Percent className="w-4 h-4 text-emerald-700" />
          </div>
          <div className="font-serif text-lg font-bold text-emerald-950 truncate">
            {formatNaira(stats?.platformEarnings || 622500)}
          </div>
          <div className="text-[10px] text-emerald-700">Platform commissions</div>
        </div>

        {/* Total Orders */}
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-medium uppercase tracking-wider">Orders</span>
            <ShoppingBag className="w-4 h-4 text-stone-600" />
          </div>
          <div className="font-serif text-lg font-bold text-stone-900">
            {stats?.totalOrders || recentOrders.length}
          </div>
          <Link to="/admin/orders" className="text-[10px] text-amber-800 hover:underline">
            View orders &rarr;
          </Link>
        </div>

        {/* Total Vendors */}
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-medium uppercase tracking-wider">Atelier Guilds</span>
            <Store className="w-4 h-4 text-stone-600" />
          </div>
          <div className="font-serif text-lg font-bold text-stone-900">
            {stats?.totalVendors || 3}
          </div>
          <Link to="/admin/vendors" className="text-[10px] text-amber-800 hover:underline">
            Manage vendors &rarr;
          </Link>
        </div>

        {/* Total Products */}
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-medium uppercase tracking-wider">Catalog Pieces</span>
            <Package className="w-4 h-4 text-stone-600" />
          </div>
          <div className="font-serif text-lg font-bold text-stone-900">
            {stats?.totalProducts || 6}
          </div>
          <Link to="/admin/products" className="text-[10px] text-amber-800 hover:underline">
            Audit catalog &rarr;
          </Link>
        </div>

        {/* Total Registered Users */}
        <div className="p-4 rounded-xl bg-white border border-stone-200 shadow-2xs space-y-1">
          <div className="flex items-center justify-between text-stone-400">
            <span className="text-[11px] font-medium uppercase tracking-wider">Users</span>
            <Users className="w-4 h-4 text-stone-600" />
          </div>
          <div className="font-serif text-lg font-bold text-stone-900">
            {stats?.totalUsers || 4}
          </div>
          <Link to="/admin/users" className="text-[10px] text-amber-800 hover:underline">
            Manage users &rarr;
          </Link>
        </div>
      </div>

      {/* Navigation Shortcuts & Recent Orders */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders Overview */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="font-serif font-bold text-base text-stone-900">Platform Orders & Commissions</h2>
            <Link to="/admin/orders" className="text-xs font-semibold text-amber-800 hover:underline">
              All Orders
            </Link>
          </div>

          {loading ? (
            <div className="py-8 text-center text-xs text-stone-400">Loading orders...</div>
          ) : recentOrders.length === 0 ? (
            <div className="py-8 text-center text-xs text-stone-400">No orders placed yet.</div>
          ) : (
            <div className="divide-y divide-stone-100">
              {recentOrders.map((order) => (
                <div key={order.id} className="py-3 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-stone-900">
                      #{order.orderNumber} · {order.customerName}
                    </div>
                    <div className="text-stone-400 text-[11px]">
                      {formatDate(order.createdAt)} · Paystack: {order.paymentReference}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-bold text-stone-900">{formatNaira(order.totalAmount)}</div>
                    <div className="text-[10px] text-emerald-700">
                      Platform fee: {formatNaira(order.totalCommission)} ({order.items[0]?.commissionRate ?? commissionRate}%)
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Admin Modules */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 p-6 shadow-2xs space-y-3">
            <h3 className="font-serif font-bold text-sm text-stone-900">Platform Control Hub</h3>

            <div className="space-y-1.5 text-xs font-medium">
              <Link
                to="/admin/vendors"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>Vendor Approvals & Guilds</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/admin/products"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>Marketplace Catalog Moderation</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/admin/categories"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>Furniture Categories</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/admin/commissions"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>5% Commission Audit Ledger</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/admin/payments"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>Paystack Gateway Transactions</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
              <Link
                to="/admin/users"
                className="flex items-center justify-between p-2.5 rounded-lg hover:bg-stone-50 border border-stone-100 text-stone-700"
              >
                <span>User Accounts & Security</span>
                <ChevronRight className="w-4 h-4 text-stone-400" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
