import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { api } from '../../services/api';

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [resetCode, setResetCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetDone, setResetDone] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleRequestCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      const res = await api.forgotPassword(email);
      if (res.success) {
        setSubmitted(true);
        if (res.resetCode) setResetCode(res.resetCode);
      } else {
        setErrorMsg(res.message);
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.resetPassword({ email, resetCode, newPassword });
      if (res.success) {
        setResetDone(true);
      } else {
        setErrorMsg(res.message);
      }
    } catch (err: any) {
      setErrorMsg(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="text-center space-y-2 mb-8">
        <h1 className="font-serif text-3xl font-bold text-stone-900">Reset Password</h1>
        <p className="text-xs text-stone-500">We will verify your registered email and send a security authorization code.</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs">
        {resetDone ? (
          <div className="text-center py-8 space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="font-serif font-bold text-lg text-stone-900">Password Updated!</h3>
            <p className="text-xs text-stone-500">You can now sign in to FurniHub with your newly chosen password.</p>
            <div className="pt-3">
              <Link to="/login" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold">
                Proceed to Login
              </Link>
            </div>
          </div>
        ) : !submitted ? (
          <form onSubmit={handleRequestCode} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 border border-red-200 rounded text-xs">
                {errorMsg}
              </div>
            )}
            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Your Account Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="customer@gmail.com"
                  className="w-full pl-9 pr-3 py-2.5 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Send Recovery Code</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleResetPassword} className="space-y-4">
            <div className="p-3 bg-amber-50 text-amber-900 border border-amber-200 rounded-lg text-xs">
              Verification Code sent! (Demo simulated code: <strong>{resetCode}</strong>)
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Enter 6-Digit Code
              </label>
              <input
                type="text"
                required
                value={resetCode}
                onChange={(e) => setResetCode(e.target.value)}
                placeholder="123456"
                className="w-full px-3 py-2.5 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                New Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="New password"
                className="w-full px-3 py-2.5 text-xs rounded-lg border border-stone-300"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg text-xs font-bold transition-colors shadow-sm"
            >
              Update Password
            </button>
          </form>
        )}

        <div className="mt-6 pt-6 border-t border-stone-100 text-center text-xs text-stone-500">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-amber-800 hover:underline">
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};
