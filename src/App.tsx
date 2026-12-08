import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { CartDrawer } from './components/common/CartDrawer';

// Public pages
import { HomePage } from './pages/public/HomePage';
import { ShopPage } from './pages/public/ShopPage';
import { ProductDetailsPage } from './pages/public/ProductDetailsPage';
import { CategoriesPage } from './pages/public/CategoriesPage';
import { AboutUsPage } from './pages/public/AboutUsPage';
import { ContactUsPage } from './pages/public/ContactUsPage';
import { VendorRegistrationPage } from './pages/public/VendorRegistrationPage';
import { LoginPage } from './pages/public/LoginPage';
import { RegisterPage } from './pages/public/RegisterPage';
import { ForgotPasswordPage } from './pages/public/ForgotPasswordPage';
import { TermsPage, PrivacyPolicyPage } from './pages/public/TermsPage';

// Customer pages
import { CustomerDashboardPage } from './pages/customer/CustomerDashboardPage';
import { ProfilePage } from './pages/customer/ProfilePage';
import { CartPage } from './pages/customer/CartPage';
import { WishlistPage } from './pages/customer/WishlistPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { PaymentConfirmationPage } from './pages/customer/PaymentConfirmationPage';
import { MyOrdersPage } from './pages/customer/MyOrdersPage';
import { OrderDetailsPage } from './pages/customer/OrderDetailsPage';

// Vendor pages
import { VendorDashboardPage } from './pages/vendor/VendorDashboardPage';
import { VendorProfilePage } from './pages/vendor/VendorProfilePage';
import { MyProductsPage } from './pages/vendor/MyProductsPage';
import { AddProductPage } from './pages/vendor/AddProductPage';
import { EditProductPage } from './pages/vendor/EditProductPage';
import { VendorOrdersPage } from './pages/vendor/VendorOrdersPage';
import { VendorSalesPage } from './pages/vendor/VendorSalesPage';
import { VendorEarningsPage } from './pages/vendor/VendorEarningsPage';

// Admin pages
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminVendorsPage } from './pages/admin/AdminVendorsPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminCommissionsPage } from './pages/admin/AdminCommissionsPage';
import { AdminSettingsPage } from './pages/admin/AdminSettingsPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-stone-900 font-sans pb-16 md:pb-0">
              <Navbar />

              <main className="flex-1">
                <Routes>
                  {/* Public Pages */}
                  <Route path="/" element={<HomePage />} />
                  <Route path="/shop" element={<ShopPage />} />
                  <Route path="/product/:id" element={<ProductDetailsPage />} />
                  <Route path="/categories" element={<CategoriesPage />} />
                  <Route path="/about" element={<AboutUsPage />} />
                  <Route path="/contact" element={<ContactUsPage />} />
                  <Route path="/become-vendor" element={<VendorRegistrationPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                  <Route path="/terms" element={<TermsPage />} />
                  <Route path="/privacy" element={<PrivacyPolicyPage />} />

                  {/* Customer Pages */}
                  <Route path="/customer/dashboard" element={<CustomerDashboardPage />} />
                  <Route path="/customer/profile" element={<ProfilePage />} />
                  <Route path="/cart" element={<CartPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/confirmation/:id" element={<PaymentConfirmationPage />} />
                  <Route path="/customer/orders" element={<MyOrdersPage />} />
                  <Route path="/customer/orders/:id" element={<OrderDetailsPage />} />

                  {/* Vendor Pages */}
                  <Route path="/vendor/dashboard" element={<VendorDashboardPage />} />
                  <Route path="/vendor/profile" element={<VendorProfilePage />} />
                  <Route path="/vendor/products" element={<MyProductsPage />} />
                  <Route path="/vendor/products/new" element={<AddProductPage />} />
                  <Route path="/vendor/products/edit/:id" element={<EditProductPage />} />
                  <Route path="/vendor/orders" element={<VendorOrdersPage />} />
                  <Route path="/vendor/sales" element={<VendorSalesPage />} />
                  <Route path="/vendor/earnings" element={<VendorEarningsPage />} />

                  {/* Admin Pages */}
                  <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
                  <Route path="/admin/users" element={<AdminUsersPage />} />
                  <Route path="/admin/vendors" element={<AdminVendorsPage />} />
                  <Route path="/admin/products" element={<AdminProductsPage />} />
                  <Route path="/admin/categories" element={<AdminCategoriesPage />} />
                  <Route path="/admin/orders" element={<AdminOrdersPage />} />
                  <Route path="/admin/payments" element={<AdminPaymentsPage />} />
                  <Route path="/admin/commissions" element={<AdminCommissionsPage />} />
                  <Route path="/admin/settings" element={<AdminSettingsPage />} />

                  {/* Fallback */}
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </main>

              <Footer />
              <MobileNav />
              <CartDrawer />
            </div>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}
