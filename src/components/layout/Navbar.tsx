import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  Heart,
  User as UserIcon,
  Menu,
  X,
  Store,
  ShieldCheck,
  ChevronDown,
  LogOut,
  SlidersHorizontal,
  PackageCheck,
  LayoutDashboard,
  Check,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export const Navbar: React.FC = () => {
  const { user, vendor, logout, switchDemoRole } = useAuth();
  const { totalItemsCount, setIsCartDrawerOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isRoleSwitcherOpen, setIsRoleSwitcherOpen] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Categories', href: '/categories' },
    { label: 'Ateliers & Vendors', href: '/shop?tab=vendors' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <>
      {/* Top Banner Announcement */}
      <div className="bg-stone-900 text-stone-200 text-xs py-2 px-4 border-b border-stone-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="text-amber-400 font-semibold tracking-wide">FURNIHUB ATELIER</span>
            <span className="text-stone-400 hidden sm:inline">·</span>
            <span className="text-stone-300 hidden sm:inline">White-glove delivery on orders over ₦500,000 · Use code FURNI10 for 10% off</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] shrink-0">
            {/* Quick Demo Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsRoleSwitcherOpen(!isRoleSwitcherOpen)}
                className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-stone-200 px-2.5 py-1 rounded transition-colors border border-stone-700 font-medium"
              >
                <span>Demo View:</span>
                <span className="capitalize text-amber-400 font-bold">{user?.role || 'Guest'}</span>
                <ChevronDown className="w-3 h-3 text-stone-400" />
              </button>

              {isRoleSwitcherOpen && (
                <div
                  className="absolute right-0 mt-1 w-52 bg-white text-stone-800 rounded-lg shadow-xl border border-stone-200 py-1.5 z-50 text-xs"
                  onClick={() => setIsRoleSwitcherOpen(false)}
                >
                  <div className="px-3 py-1 font-semibold text-stone-400 border-b border-stone-100 text-[10px] uppercase tracking-wider">
                    Instant Switch Demo Persona
                  </div>
                  <button
                    onClick={() => switchDemoRole('customer')}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-stone-50 ${user?.role === 'customer' ? 'font-semibold text-amber-800 bg-amber-50/50' : ''}`}
                  >
                    <div>
                      <div className="text-stone-900">Customer</div>
                      <div className="text-[10px] text-stone-500">Chidi Okafor (Shopper)</div>
                    </div>
                    {user?.role === 'customer' && <Check className="w-4 h-4 text-amber-700" />}
                  </button>
                  <button
                    onClick={() => switchDemoRole('vendor')}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-stone-50 ${user?.role === 'vendor' ? 'font-semibold text-amber-800 bg-amber-50/50' : ''}`}
                  >
                    <div>
                      <div className="text-stone-900">Vendor</div>
                      <div className="text-[10px] text-stone-500">Nordic Timber & Stone</div>
                    </div>
                    {user?.role === 'vendor' && <Check className="w-4 h-4 text-amber-700" />}
                  </button>
                  <button
                    onClick={() => switchDemoRole('admin')}
                    className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-stone-50 ${user?.role === 'admin' ? 'font-semibold text-amber-800 bg-amber-50/50' : ''}`}
                  >
                    <div>
                      <div className="text-stone-900">Admin</div>
                      <div className="text-[10px] text-stone-500">Platform Governance</div>
                    </div>
                    {user?.role === 'admin' && <Check className="w-4 h-4 text-amber-700" />}
                  </button>
                </div>
              )}
            </div>

            <Link to="/become-vendor" className="text-stone-300 hover:text-white hidden md:flex items-center gap-1 font-medium transition-colors">
              <Store className="w-3.5 h-3.5 text-amber-400" />
              <span>Sell on FurniHub</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-stone-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:text-stone-900 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
              <div className="w-10 h-10 bg-stone-900 rounded-lg flex items-center justify-center text-amber-400 shadow-sm group-hover:bg-amber-950 transition-colors">
                <span className="font-serif font-bold text-xl tracking-tight">F</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-stone-900 leading-none">
                  Furni<span className="text-amber-800">Hub</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-stone-500 font-semibold mt-0.5">
                  Artisan Marketplace
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`text-sm font-medium transition-colors hover:text-amber-800 py-1 ${
                      isActive ? 'text-amber-800 border-b-2 border-amber-800 font-semibold' : 'text-stone-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Global Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xs xl:max-w-md relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search sofas, marble dining, beds..."
                className="w-full bg-stone-100/90 hover:bg-stone-100 focus:bg-white text-xs pl-9 pr-4 py-2.5 rounded-full border border-stone-200 focus:border-amber-800 focus:ring-1 focus:ring-amber-800 outline-none text-stone-900 placeholder:text-stone-400 transition-all"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </form>

            {/* Action Buttons: Wishlist, Cart, Profile */}
            <div className="flex items-center gap-3">
              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="relative p-2.5 text-stone-700 hover:text-amber-800 hover:bg-stone-100 rounded-full transition-colors"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-amber-800 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Cart Drawer Trigger */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="relative p-2.5 text-stone-700 hover:text-amber-800 hover:bg-stone-100 rounded-full transition-colors"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {totalItemsCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-stone-900 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalItemsCount}
                  </span>
                )}
              </button>

              {/* User Dropdown */}
              <div className="relative">
                {user ? (
                  <div>
                    <button
                      onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                      className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full border border-stone-200 bg-white hover:border-stone-300 text-stone-800 text-xs font-medium transition-colors shadow-2xs"
                    >
                      <div className="w-6 h-6 rounded-full bg-amber-100 text-amber-900 font-bold flex items-center justify-center text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <span className="max-w-[80px] sm:max-w-[110px] truncate">{user.name.split(' ')[0]}</span>
                      <ChevronDown className="w-3.5 h-3.5 text-stone-400" />
                    </button>

                    {isUserMenuOpen && (
                      <div
                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 text-xs"
                        onClick={() => setIsUserMenuOpen(false)}
                      >
                        <div className="px-4 py-2 border-b border-stone-100">
                          <p className="font-semibold text-stone-900 truncate">{user.name}</p>
                          <p className="text-stone-500 text-[11px] truncate">{user.email}</p>
                          <div className="mt-1.5 inline-block px-2 py-0.5 bg-stone-100 text-stone-700 font-medium rounded text-[10px] uppercase">
                            Role: {user.role}
                          </div>
                        </div>

                        {/* Customer Links */}
                        <Link to="/customer/dashboard" className="flex items-center gap-2.5 px-4 py-2 hover:bg-stone-50 text-stone-700">
                          <LayoutDashboard className="w-4 h-4 text-stone-400" />
                          <span>Customer Dashboard</span>
                        </Link>
                        <Link to="/customer/orders" className="flex items-center gap-2.5 px-4 py-2 hover:bg-stone-50 text-stone-700">
                          <PackageCheck className="w-4 h-4 text-stone-400" />
                          <span>My Orders</span>
                        </Link>
                        <Link to="/customer/profile" className="flex items-center gap-2.5 px-4 py-2 hover:bg-stone-50 text-stone-700">
                          <UserIcon className="w-4 h-4 text-stone-400" />
                          <span>Profile & Addresses</span>
                        </Link>

                        {/* Vendor Portal Shortcut */}
                        {(user.role === 'vendor' || user.role === 'admin') && (
                          <div className="border-t border-stone-100 my-1 pt-1">
                            <Link to="/vendor/dashboard" className="flex items-center gap-2.5 px-4 py-2 hover:bg-amber-50 text-amber-900 font-medium">
                              <Store className="w-4 h-4 text-amber-700" />
                              <span>Vendor Portal ({vendor?.businessName?.split(' ')[0] || 'Atelier'})</span>
                            </Link>
                            <Link to="/vendor/products" className="flex items-center gap-2.5 px-4 py-2 hover:bg-stone-50 text-stone-700">
                              <SlidersHorizontal className="w-4 h-4 text-stone-400" />
                              <span>Manage My Products</span>
                            </Link>
                          </div>
                        )}

                        {/* Admin Portal Shortcut */}
                        {user.role === 'admin' && (
                          <div className="border-t border-stone-100 my-1 pt-1">
                            <Link to="/admin/dashboard" className="flex items-center gap-2.5 px-4 py-2 hover:bg-red-50 text-red-900 font-medium">
                              <ShieldCheck className="w-4 h-4 text-red-700" />
                              <span>Admin Governance</span>
                            </Link>
                          </div>
                        )}

                        <div className="border-t border-stone-100 my-1 pt-1">
                          <button
                            onClick={logout}
                            className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-stone-600 hover:text-red-700 hover:bg-stone-50"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Sign Out</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      to="/login"
                      className="px-3.5 py-1.5 text-xs font-medium text-stone-700 hover:text-stone-900"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/register"
                      className="px-3.5 py-1.5 text-xs font-semibold bg-stone-900 text-white rounded-md hover:bg-amber-900 transition-colors shadow-2xs"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-stone-200 bg-[#FAF8F5] px-4 pt-3 pb-6 space-y-3">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search furniture items..."
                className="w-full bg-white text-xs pl-9 pr-4 py-2.5 rounded-lg border border-stone-200 outline-none text-stone-900 placeholder:text-stone-400"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </form>

            <div className="flex flex-col space-y-1.5 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-md text-sm font-medium text-stone-800 hover:bg-stone-100"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/become-vendor"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md text-sm font-medium text-amber-900 bg-amber-50 hover:bg-amber-100 flex items-center gap-2"
              >
                <Store className="w-4 h-4 text-amber-700" />
                <span>Sell on FurniHub</span>
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
