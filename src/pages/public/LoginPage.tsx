import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ShieldCheck, UserCheck, Store, Shield } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login, switchDemoRole } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      if (email.includes('admin')) {
        navigate('/admin/dashboard');
      } else if (email.includes('vendor')) {
        navigate('/vendor/dashboard');
      } else {
        navigate('/customer/dashboard');
      }
    } else {
      setErrorMsg(res.message || 'Invalid credentials');
    }
  };

  const handleFastDemoLogin = async (role: 'customer' | 'vendor' | 'admin') => {
    setLoading(true);
    await switchDemoRole(role);
    setLoading(false);
    if (role === 'admin') navigate('/admin/dashboard');
    else if (role === 'vendor') navigate('/vendor/dashboard');
    else navigate('/customer/dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center space-y-2 mb-8">
        <h1 className="font-serif text-3xl font-bold text-stone-900">Welcome Back</h1>
        <p className="text-xs text-stone-500">Sign in to your FurniHub account to manage orders, wishlist, or atelier inventory.</p>
      </div>

      {/* Quick 1-Click Persona Access for Easy Evaluation */}
      <div className="mb-6 p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 space-y-2.5">
        <div className="text-[11px] font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
          <UserCheck className="w-3.5 h-3.5" />
          <span>Quick 1-Click Demo Evaluation</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => handleFastDemoLogin('customer')}
            className="p-2 rounded-lg bg-white border border-amber-300 text-stone-800 text-[11px] font-semibold hover:bg-stone-50 text-center shadow-2xs"
          >
            <div>Customer</div>
            <div className="text-[9px] text-stone-400 font-normal">Chidi Okafor</div>
          </button>
          <button
            type="button"
            onClick={() => handleFastDemoLogin('vendor')}
            className="p-2 rounded-lg bg-white border border-amber-300 text-amber-900 text-[11px] font-semibold hover:bg-amber-50/50 text-center shadow-2xs"
          >
            <div>Vendor</div>
            <div className="text-[9px] text-stone-400 font-normal">Nordic Timber</div>
          </button>
          <button
            type="button"
            onClick={() => handleFastDemoLogin('admin')}
            className="p-2 rounded-lg bg-white border border-amber-300 text-red-900 text-[11px] font-semibold hover:bg-red-50/50 text-center shadow-2xs"
          >
            <div>Admin</div>
            <div className="text-[9px] text-stone-400 font-normal">Governance</div>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs">
        {errorMsg && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider">
                Password
              </label>
              <Link to="/forgot-password" className="text-[11px] text-amber-800 hover:underline">
                Forgot Password?
              </Link>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-3 py-2.5 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-stone-100 text-center text-xs text-stone-500 space-y-2">
          <p>
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-amber-800 hover:underline">
              Register as Customer
            </Link>
          </p>
          <p>
            Looking to sell handcrafted furniture?{' '}
            <Link to="/become-vendor" className="font-semibold text-stone-900 hover:underline">
              Apply as a Vendor
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};
