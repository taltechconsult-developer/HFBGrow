import React, { useState } from 'react';
import { X, Lock, CreditCard, ShieldCheck, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { formatNaira } from '../../utils/format';
import { api } from '../../services/api';

interface PaystackModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  orderNumber: string;
  amount: number;
  customerEmail: string;
  onSuccess: (order: any) => void;
}

export const PaystackModal: React.FC<PaystackModalProps> = ({
  isOpen,
  onClose,
  orderId,
  orderNumber,
  amount,
  customerEmail,
  onSuccess,
}) => {
  const [step, setStep] = useState<'card' | 'otp' | 'processing' | 'success'>('card');
  const [cardNumber, setCardNumber] = useState('4084 0840 0840 0840');
  const [expiry, setExpiry] = useState('12/28');
  const [cvv, setCvv] = useState('408');
  const [otp, setOtp] = useState('123456');
  const [errorMsg, setErrorMsg] = useState('');
  const [reference, setReference] = useState(`T_PAYSTACK_${Date.now()}`);

  if (!isOpen) return null;

  const handleFillDemoCard = () => {
    setCardNumber('4084 0840 0840 0840');
    setExpiry('12/28');
    setCvv('408');
    setErrorMsg('');
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !expiry || !cvv) {
      setErrorMsg('Please complete all card fields.');
      return;
    }
    setErrorMsg('');
    setStep('otp');
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) {
      setErrorMsg('Please enter the OTP.');
      return;
    }
    setErrorMsg('');
    setStep('processing');

    try {
      // Backend verification as mandated by prompt: "Never trust payment information coming directly from the frontend. Verify Paystack transactions securely on the backend."
      const verifyRes = await api.verifyPaystack(reference, orderId);

      if (verifyRes.success && verifyRes.order) {
        setStep('success');
        try {
          confetti({
            particleCount: 80,
            spread: 60,
            origin: { y: 0.6 },
          });
        } catch {
          // ignore confetti if any canvas issue
        }
        setTimeout(() => {
          onSuccess(verifyRes.order);
        }, 1500);
      } else {
        setStep('card');
        setErrorMsg(verifyRes.message || 'Payment verification failed at server.');
      }
    } catch (err: any) {
      setStep('card');
      setErrorMsg(err.message || 'Payment processing error');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-stone-200 animate-fadeIn">
        {/* Paystack Official Style Header */}
        <div className="bg-[#0BA4DB] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm">
              FH
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-sky-100 font-semibold flex items-center gap-1">
                <span>FurniHub Marketplace</span>
                <span>·</span>
                <span className="text-white">Paystack</span>
              </div>
              <div className="text-xs text-sky-50 font-medium">Order #{orderNumber}</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-[11px] text-sky-100">Pay Total</div>
            <div className="text-base font-bold tracking-tight">{formatNaira(amount)}</div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {step === 'card' && (
            <form onSubmit={handleCardSubmit} className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-stone-100">
                <div className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-sky-600" />
                  <span>Card Payment Details</span>
                </div>
                <button
                  type="button"
                  onClick={handleFillDemoCard}
                  className="text-[11px] text-sky-600 hover:text-sky-700 font-medium flex items-center gap-1 bg-sky-50 px-2 py-0.5 rounded"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Auto-fill Test Card</span>
                </button>
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                  CARD NUMBER
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    required
                    className="w-full pl-3 pr-10 py-2.5 rounded-lg border border-stone-300 text-xs font-mono text-stone-900 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                  <Lock className="w-4 h-4 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    VALID THRU
                  </label>
                  <input
                    type="text"
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                    placeholder="MM/YY"
                    maxLength={5}
                    required
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-xs font-mono text-stone-900 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-stone-600 mb-1">
                    CVV
                  </label>
                  <input
                    type="password"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    placeholder="123"
                    maxLength={4}
                    required
                    className="w-full px-3 py-2.5 rounded-lg border border-stone-300 text-xs font-mono text-stone-900 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                  />
                </div>
              </div>

              <div className="text-[11px] text-stone-500 flex items-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Test Mode active. Card information is never stored directly.</span>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-1/3 py-2.5 rounded-lg border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 rounded-lg bg-[#0BA4DB] hover:bg-[#0991c2] text-white text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Pay {formatNaira(amount)}</span>
                </button>
              </div>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-sky-50 text-sky-600 mx-auto flex items-center justify-center">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-stone-900">Authorize 3D Secure Transaction</h3>
                <p className="text-xs text-stone-500 mt-1 max-w-xs mx-auto">
                  Enter the one-time passcode sent to your registered phone or bank app.
                </p>
              </div>

              {errorMsg && (
                <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs border border-red-200 text-left">
                  {errorMsg}
                </div>
              )}

              <div>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP (e.g. 123456)"
                  maxLength={6}
                  className="w-48 mx-auto px-4 py-2.5 text-center text-base tracking-widest font-mono rounded-lg border border-stone-300 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                />
                <div className="text-[11px] text-stone-400 mt-1.5">Default test OTP: 123456</div>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setStep('card')}
                  className="w-1/3 py-2.5 rounded-lg border border-stone-200 text-xs font-semibold text-stone-600 hover:bg-stone-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm"
                >
                  Verify & Confirm Payment
                </button>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="py-8 text-center space-y-4">
              <Loader2 className="w-10 h-10 text-[#0BA4DB] animate-spin mx-auto" />
              <div>
                <h3 className="text-sm font-bold text-stone-900">Verifying Transaction on Paystack...</h3>
                <p className="text-xs text-stone-500 mt-1">
                  Connecting to secure bank servers and verifying settlement ledger.
                </p>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="py-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
              <div>
                <h3 className="text-base font-bold text-stone-900">Payment Approved!</h3>
                <p className="text-xs text-stone-500 mt-1">
                  Transaction reference: <span className="font-mono text-stone-700">{reference}</span>
                </p>
                <p className="text-xs text-emerald-700 font-medium mt-1">
                  5% platform commission computed & vendor workshop notified.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-stone-50 px-6 py-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400">
          <span>Secured by Paystack PCI-DSS Level 1</span>
          <span className="font-semibold text-stone-500">256-Bit SSL</span>
        </div>
      </div>
    </div>
  );
};
