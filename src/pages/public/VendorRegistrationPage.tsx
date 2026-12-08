import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Store, CheckCircle2, ShieldCheck, ArrowRight, Upload } from 'lucide-react';
import { api } from '../../services/api';
import { useAuth } from '../../context/AuthContext';

export const VendorRegistrationPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('Lagos');
  const [description, setDescription] = useState('');
  const [bankName, setBankName] = useState('Zenith Bank');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [logoUrl, setLogoUrl] = useState('https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=200&q=80');
  const [bannerUrl, setBannerUrl] = useState('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const res = await api.register({
        name: ownerName,
        email,
        password,
        phone,
        role: 'vendor',
        vendorData: {
          businessName,
          whatsappNumber: whatsappNumber || phone,
          address,
          city,
          state,
          description,
          logo: logoUrl,
          banner: bannerUrl,
          bankDetails: {
            bankName,
            accountNumber,
            accountName: accountName || ownerName,
          },
        },
      });

      if (res.success) {
        setSuccess(true);
        // Automatically sign in the user
        await login(email, password);
        setTimeout(() => {
          navigate('/vendor/dashboard');
        }, 1800);
      } else {
        setErrorMsg(res.message || 'Vendor registration failed');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error creating vendor account');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200 rounded-full text-xs font-semibold">
          <Store className="w-3.5 h-3.5" />
          <span>JOIN THE ATELIER GUILD</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
          Sell Your Furniture on FurniHub
        </h1>
        <p className="text-stone-500 text-xs sm:text-sm">
          Keep 95% of your retail price. Direct customer orders, built-in Paystack escrow, and instant WhatsApp inquiry routing.
        </p>
      </div>

      {/* Commission Highlight Card */}
      <div className="p-5 rounded-xl bg-stone-900 text-white flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
            5%
          </div>
          <div>
            <div className="text-xs font-bold text-stone-100">Transparent Marketplace Economics</div>
            <div className="text-[11px] text-stone-400">
              When you sell a piece for ₦100,000, you receive ₦95,000. FurniHub only takes 5% (₦5,000) for payment processing, marketing, and platform infrastructure.
            </div>
          </div>
        </div>

        <div className="text-right shrink-0">
          <span className="text-[11px] text-emerald-400 font-semibold bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800/60">
            Escrow Protected
          </span>
        </div>
      </div>

      {/* Registration Form */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-10 shadow-xs">
        {success ? (
          <div className="py-12 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
            <h2 className="font-serif text-2xl font-bold text-stone-900">Atelier Registered Successfully!</h2>
            <p className="text-xs text-stone-500 max-w-md mx-auto">
              Welcome to the FurniHub Guild. You are being redirected to your Vendor Management Dashboard to upload your first furniture collection...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded-lg text-xs">
                {errorMsg}
              </div>
            )}

            {/* Section 1: Atelier Profile */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
                1. Workshop & Atelier Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Atelier / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Masterwork Joinery & Living"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Master Craftsman / Owner Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Oladapo Balogun"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Atelier Story & Craft Specialization *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your woodworking heritage, preferred timbers (Mahogany, Oak, Iroko), upholstery standards..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Workshop Street Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Plot 12 Industrial Layout"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Lekki, Ikeja, Abuja"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    State *
                  </label>
                  <select
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-800"
                  >
                    <option value="Lagos">Lagos</option>
                    <option value="Abuja (FCT)">Abuja (FCT)</option>
                    <option value="Ogun">Ogun</option>
                    <option value="Oyo">Oyo</option>
                    <option value="Rivers">Rivers</option>
                    <option value="Enugu">Enugu</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Section 2: Account Login & WhatsApp */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
                2. Direct Contact & Login Credentials
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Login Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="workshop@artisan.com"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Customer WhatsApp Number * (Receives direct orders)
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Bank Payout Details */}
            <div className="space-y-4">
              <h3 className="font-serif font-bold text-sm text-stone-900 border-b border-stone-100 pb-2">
                3. Bank Settlement Details (For 95% Payouts)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Bank Name *
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 bg-white focus:outline-none focus:border-amber-800"
                  >
                    <option value="Zenith Bank">Zenith Bank</option>
                    <option value="GTBank">Guaranty Trust Bank (GTBank)</option>
                    <option value="Access Bank">Access Bank</option>
                    <option value="First Bank of Nigeria">First Bank</option>
                    <option value="UBA">United Bank for Africa (UBA)</option>
                    <option value="Stanbic IBTC">Stanbic IBTC Bank</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    10-Digit NUBAN Account Number *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    placeholder="0123456789"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Account Beneficiary Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    placeholder="Matching business or personal name"
                    className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center justify-between border-t border-stone-100">
              <Link to="/login" className="text-xs text-stone-500 hover:text-stone-900">
                Already registered as a vendor? Sign In
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center gap-2"
              >
                <span>{loading ? 'Registering Atelier...' : 'Submit Vendor Application'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
