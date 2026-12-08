import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Tag, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatNaira } from '../../utils/format';

export const CartPage: React.FC = () => {
  const {
    items,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    discount,
    discountCode,
    applyCoupon,
    removeCoupon,
    total,
  } = useCart();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = applyCoupon(couponInput);
    setCouponFeedback(res);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400 mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h1 className="font-serif text-2xl font-bold text-stone-900">Your Shopping Bag is Empty</h1>
        <p className="text-xs text-stone-500 max-w-sm mx-auto">
          You haven't added any handcrafted furniture to your bag yet. Explore our artisan catalog.
        </p>
        <div className="pt-2">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-stone-900 hover:bg-amber-900 text-white rounded-lg text-xs font-semibold"
          >
            <span>Explore Atelier Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">Shopping Bag</h1>
          <p className="text-xs text-stone-500 mt-0.5">Review selected artisan furniture items before checkout.</p>
        </div>

        <button
          onClick={clearCart}
          className="text-xs text-stone-500 hover:text-red-700 flex items-center gap-1 font-medium"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Clear Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-2xs divide-y divide-stone-100">
            {items.map((item) => {
              const price = item.product.discountPrice || item.product.price;
              const maxStock = item.product.stockQuantity;

              return (
                <div key={item.productId} className="p-4 sm:p-6 flex flex-col sm:flex-row gap-5">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover bg-stone-100 shrink-0"
                  />

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] text-amber-900 font-bold uppercase tracking-wider">
                        {item.product.vendorName}
                      </div>
                      <h3 className="font-serif font-bold text-sm sm:text-base text-stone-900 mt-0.5">
                        <Link to={`/product/${item.product.slug || item.product.id}`} className="hover:text-amber-800">
                          {item.product.name}
                        </Link>
                      </h3>
                      <div className="text-xs text-stone-500 mt-1">
                        Material: {item.product.material} · Dimensions: {item.product.dimensions}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-2 border-t border-stone-50">
                      {/* Quantity stepper */}
                      <div className="flex items-center border border-stone-200 rounded-lg bg-stone-50">
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-1.5 hover:bg-stone-200 text-stone-600 rounded-l"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-xs font-bold text-stone-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= maxStock}
                          className="p-1.5 hover:bg-stone-200 text-stone-600 rounded-r disabled:opacity-30"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-sm font-bold text-stone-900">
                          {formatNaira(price * item.quantity)}
                        </div>
                        {item.quantity > 1 && (
                          <div className="text-[10px] text-stone-400">
                            {formatNaira(price)} each
                          </div>
                        )}
                      </div>

                      <button
                        onClick={() => removeFromCart(item.productId)}
                        className="p-1 text-stone-400 hover:text-red-600 transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-amber-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping Collections</span>
          </Link>
        </div>

        {/* Order Summary */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-stone-200 p-6 shadow-2xs space-y-4">
            <h2 className="font-serif font-bold text-base text-stone-900 border-b border-stone-100 pb-3">
              Order Summary
            </h2>

            <div className="space-y-2.5 text-xs text-stone-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">{formatNaira(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <div>
                  <span>White-Glove Delivery</span>
                  <span className="block text-[10px] text-stone-400">Free on orders ₦500,000+</span>
                </div>
                <span>
                  {deliveryFee === 0 ? (
                    <strong className="text-emerald-700">Free Delivery</strong>
                  ) : (
                    formatNaira(deliveryFee)
                  )}
                </span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span className="flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    <span>Coupon ({discountCode})</span>
                  </span>
                  <span>-{formatNaira(discount)}</span>
                </div>
              )}

              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="text-sm font-bold text-stone-900">Total Payable</span>
                <span className="text-lg font-bold text-stone-900">{formatNaira(total)}</span>
              </div>
            </div>

            {/* Coupon Code Input */}
            <div className="pt-2 border-t border-stone-100">
              {discountCode ? (
                <div className="flex items-center justify-between p-2 rounded bg-emerald-50 text-emerald-800 text-xs">
                  <span>Code <strong>{discountCode}</strong> applied</span>
                  <button onClick={removeCoupon} className="text-red-600 hover:underline text-[11px] font-semibold">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon (Try FURNI10)"
                    className="flex-1 px-3 py-2 text-xs border border-stone-200 rounded-lg focus:outline-none focus:border-amber-800"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-semibold"
                  >
                    Apply
                  </button>
                </form>
              )}

              {couponFeedback && (
                <div className={`mt-2 text-[11px] ${couponFeedback.success ? 'text-emerald-700' : 'text-red-600'}`}>
                  {couponFeedback.message}
                </div>
              )}
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 bg-stone-900 hover:bg-amber-900 text-white rounded-xl text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="pt-2 text-[11px] text-stone-500 flex items-center gap-1.5 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>5% Marketplace Escrow Protected by Paystack</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
