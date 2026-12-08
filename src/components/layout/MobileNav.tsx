import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Heart, ShoppingBag, User } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';

export const MobileNav: React.FC = () => {
  const location = useLocation();
  const { totalItemsCount, setIsCartDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user } = useAuth();

  const userLink = !user
    ? '/login'
    : user.role === 'admin'
    ? '/admin/dashboard'
    : user.role === 'vendor'
    ? '/vendor/dashboard'
    : '/customer/dashboard';

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-stone-200 px-2 py-2 flex items-center justify-around shadow-lg">
      <Link
        to="/"
        className={`flex flex-col items-center py-1 px-3 text-[10px] font-medium transition-colors ${
          location.pathname === '/' ? 'text-amber-800 font-bold' : 'text-stone-500'
        }`}
      >
        <Home className="w-5 h-5 mb-0.5" />
        <span>Home</span>
      </Link>

      <Link
        to="/shop"
        className={`flex flex-col items-center py-1 px-3 text-[10px] font-medium transition-colors ${
          location.pathname === '/shop' ? 'text-amber-800 font-bold' : 'text-stone-500'
        }`}
      >
        <Compass className="w-5 h-5 mb-0.5" />
        <span>Shop</span>
      </Link>

      <Link
        to="/wishlist"
        className={`relative flex flex-col items-center py-1 px-3 text-[10px] font-medium transition-colors ${
          location.pathname === '/wishlist' ? 'text-amber-800 font-bold' : 'text-stone-500'
        }`}
      >
        <Heart className="w-5 h-5 mb-0.5" />
        <span>Saved</span>
        {wishlistCount > 0 && (
          <span className="absolute top-0 right-2 w-4 h-4 bg-amber-800 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
            {wishlistCount}
          </span>
        )}
      </Link>

      <button
        onClick={() => setIsCartDrawerOpen(true)}
        className="relative flex flex-col items-center py-1 px-3 text-[10px] font-medium text-stone-500 transition-colors"
      >
        <ShoppingBag className="w-5 h-5 mb-0.5" />
        <span>Cart</span>
        {totalItemsCount > 0 && (
          <span className="absolute top-0 right-2 w-4 h-4 bg-stone-900 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
            {totalItemsCount}
          </span>
        )}
      </button>

      <Link
        to={userLink}
        className={`flex flex-col items-center py-1 px-3 text-[10px] font-medium transition-colors ${
          location.pathname.startsWith('/customer') || location.pathname.startsWith('/vendor') || location.pathname.startsWith('/admin')
            ? 'text-amber-800 font-bold'
            : 'text-stone-500'
        }`}
      >
        <User className="w-5 h-5 mb-0.5" />
        <span>{user ? user.role : 'Account'}</span>
      </Link>
    </div>
  );
};
