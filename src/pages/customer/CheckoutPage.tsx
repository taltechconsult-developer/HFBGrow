import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, Truck, ArrowLeft, AlertCircle } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { formatNaira } from '../../utils/format';
import { PaystackModal } from '../../components/common/PaystackModal';
import { Order } from '../../types';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, deliveryFee, discount, total, clearCart } = useCart();
  const { user } = useAuth();

  const [customerName, setCustomerName] = useState(user?.name || 'Chidi Okafor');
  const [email, setEmail] = useState(user?.email || 'customer@gmail.com');
  const [phone, setPhone] = useState(user?.phone || '+234 802 345 6789');
  const [deliveryAddress, setDeliveryAddress] = useState(user?.address || '14 Admiralty Way, Lekki Phase 1');
  const [city, setCity] = useState(user?.city || 'Lagos');
  const [state, setState] = useState(user?.state || 'Lagos');
  const [deliveryNotes, setDeliveryNotes] = useState('Please call when arriving at security gate. Elevator is available.');

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Paystack modal state
  const [isPaystackOpen, setIsPaystackOpen] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (items.length === 0 && !createdOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="font-serif text-2xl font-bold text-stone-900">Your bag is empty</h2>
        <p className="text-xs text-stone-500">Please select furniture items before checking out.</p>
        <Link to="/shop" className="inline-block px-5 py-2.5 bg-stone-900 text-white rounded-lg text-xs font-semibold">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleInitiateOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName || !email || !phone || !deliveryAddress) {
      setErrorMsg('Please complete all required delivery details.');
      return;
    }

    setIsProcessing(true);

    try {
      // 1. Create order record on the backend
      const res = await api.createOrder({
        items: items.map(i => ({
          productId: i.productId,
          productName: i.product.name,
          quantity: i.quantity,
        })),
        deliveryInfo: {
          customerName,
          email,
          phone,
          deliveryAddress,
          city,
          state,
          deliveryNotes,
        },
        discount,
        paymentMethod: 'Paystack',
      });

      if (res.success && res.order) {
        setCreatedOrder(res.order);
        setIsPaystackOpen(true);
      } else {
        setErrorMsg(res.message || 'Failed to initiate order.');
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Error communicating with order server');
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentSuccess = (verifiedOrder: Order) => {
    setIsPaystackOpen(false);
    clearCart();
    navigate(`/confirmation/${verifiedOrder.id}`, { state: { order: verifiedOrder } });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="border-b border-stone-200 pb-4 flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Secure Checkout</h1>
          <p className="text-xs text-stone-500 mt-0.5">Encrypted bank-grade checkout with Paystack escrow.</p>
        </div>
        <Link to="/cart" className="text-xs font-semibold text-stone-600 hover:text-amber-800 flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cart</span>
        </Link>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleInitiateOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Delivery Information Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-2xs space-y-5">
            <h2 className="font-serif font-bold text-base text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-800" />
              <span>1. White-Glove Freight Delivery Address</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Recipient Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Email Address (For receipt & Paystack) *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                Street Address, Flat / Villa Number *
              </label>
              <input
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Delivery & Elevator Instructions
                </label>
                <input
                  type="text"
                  value={deliveryNotes}
                  onChange={(e) => setDeliveryNotes(e.target.value)}
                  placeholder="Gate code, floor number, elevator access..."
                  className="w-full px-3 py-2 text-xs rounded-lg border border-stone-300 focus:outline-none focus:border-amber-800"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Notice */}
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-2xs space-y-3">
            <h2 className="font-serif font-bold text-base text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-sky-600" />
              <span>2. Payment Gateway: Paystack</span>
            </h2>

            <div className="p-4 rounded-lg bg-sky-50/70 border border-sky-200 text-xs text-stone-700 space-y-1.5">
              <div className="font-bold text-sky-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-700" />
                <span>Paystack PCI-DSS Escrow Guarantee</span>
              </div>
              <p className="leading-relaxed">
                Clicking "Proceed to Paystack Payment" below opens the secure Paystack checkout modal. You can pay with your Nigerian or International debit card, Bank Transfer, or USSD.
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-2xs space-y-4">
            <h2 className="font-serif font-bold text-base text-stone-900 border-b border-stone-100 pb-3">
              Order Review ({items.length} Items)
            </h2>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-3 text-xs pb-3 border-b border-stone-100 last:border-0">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-12 rounded object-cover bg-stone-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[10px] text-amber-900 font-semibold truncate">{item.product.vendorName}</div>
                    <div className="font-medium text-stone-900 truncate">{item.product.name}</div>
                    <div className="text-stone-500 text-[11px] mt-0.5">
                      {item.quantity} × {formatNaira(item.product.discountPrice || item.product.price)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-stone-600 pt-2 border-t border-stone-100">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">{formatNaira(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Freight Delivery</span>
                <span>{deliveryFee === 0 ? <strong className="text-emerald-700">Free</strong> : formatNaira(deliveryFee)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-{formatNaira(discount)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-stone-200 flex justify-between items-baseline text-sm font-bold text-stone-900">
                <span>Total Amount</span>
                <span className="text-lg">{formatNaira(total)}</span>
              </div>
            </div>

            {/* Escrow transparency note */}
            <div className="p-3 rounded-lg bg-stone-50 border border-stone-200 text-[11px] text-stone-500 leading-snug">
              ⚖️ <strong>Escrow Transparency:</strong> 95% ({formatNaira(Math.round(subtotal * 0.95))}) is held for the artisan maker; 5% platform commission covers handling and escrow guarantee.
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 bg-[#0BA4DB] hover:bg-[#0991c2] text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              <span>{isProcessing ? 'Connecting...' : `Pay ${formatNaira(total)} with Paystack`}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Paystack Checkout Modal */}
      {createdOrder && (
        <PaystackModal
          isOpen={isPaystackOpen}
          onClose={() => setIsPaystackOpen(false)}
          orderId={createdOrder.id}
          orderNumber={createdOrder.orderNumber}
          amount={createdOrder.totalAmount}
          customerEmail={createdOrder.customerEmail}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};
