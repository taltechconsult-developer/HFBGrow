import {
  User,
  Vendor,
  Product,
  Category,
  Order,
  PaymentRecord,
  CommissionRecord,
  Review,
  PlatformSettings,
  OrderStatus,
} from '../types';

const BASE_URL = '/api';

function getHeaders(isJson = true) {
  const token = localStorage.getItem('furnihub_token');
  const headers: Record<string, string> = {};
  if (isJson) headers['Content-Type'] = 'application/json';
  if (token) headers['Authorization'] = `Bearer ${token}`;
  return headers;
}

export const api = {
  // Auth
  async login(email: string, password: string): Promise<{ success: boolean; token: string; user: User; vendor?: Vendor; message?: string }> {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    return res.json();
  },

  async register(data: any): Promise<{ success: boolean; token?: string; user?: User; message?: string }> {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getMe(): Promise<{ success: boolean; user?: User; vendor?: Vendor; message?: string }> {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async updateProfile(data: Partial<User>): Promise<{ success: boolean; user?: User; message?: string }> {
    const res = await fetch(`${BASE_URL}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async forgotPassword(email: string): Promise<{ success: boolean; message: string; resetCode?: string }> {
    const res = await fetch(`${BASE_URL}/auth/forgot-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email }),
    });
    return res.json();
  },

  async resetPassword(data: any): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${BASE_URL}/auth/reset-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Products
  async getProducts(params?: Record<string, any>): Promise<{ success: boolean; count: number; products: Product[] }> {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== '') {
          query.append(key, String(val));
        }
      });
    }
    const res = await fetch(`${BASE_URL}/products?${query.toString()}`);
    return res.json();
  },

  async getProduct(identifier: string): Promise<{ success: boolean; product: Product; vendor?: Vendor; reviews?: Review[] }> {
    const res = await fetch(`${BASE_URL}/products/${identifier}`);
    return res.json();
  },

  async createProduct(data: Partial<Product>): Promise<{ success: boolean; product: Product; message: string }> {
    const res = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateProduct(id: string, data: Partial<Product>): Promise<{ success: boolean; product: Product; message: string }> {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateProductStock(id: string, stockQuantity: number): Promise<{ success: boolean; product: Product }> {
    const res = await fetch(`${BASE_URL}/products/${id}/stock`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ stockQuantity }),
    });
    return res.json();
  },

  async deleteProduct(id: string): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Categories
  async getCategories(): Promise<{ success: boolean; categories: Category[] }> {
    const res = await fetch(`${BASE_URL}/categories`);
    return res.json();
  },

  async createCategory(data: Partial<Category>): Promise<{ success: boolean; category: Category }> {
    const res = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateCategory(id: string, data: Partial<Category>): Promise<{ success: boolean; category: Category }> {
    const res = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async deleteCategory(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Vendors
  async getVendors(all = false): Promise<{ success: boolean; vendors: Vendor[] }> {
    const res = await fetch(`${BASE_URL}/vendors${all ? '?all=true' : ''}`);
    return res.json();
  },

  async getVendor(identifier: string): Promise<{ success: boolean; vendor: Vendor; products: Product[] }> {
    const res = await fetch(`${BASE_URL}/vendors/${identifier}`);
    return res.json();
  },

  async getVendorStats(vendorId: string): Promise<{ success: boolean; stats: any }> {
    const res = await fetch(`${BASE_URL}/vendors/${vendorId}/stats`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async updateVendor(id: string, data: Partial<Vendor>): Promise<{ success: boolean; vendor: Vendor }> {
    const res = await fetch(`${BASE_URL}/vendors/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async updateVendorStatus(id: string, status: string): Promise<{ success: boolean; vendor: Vendor }> {
    const res = await fetch(`${BASE_URL}/vendors/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  // Orders
  async createOrder(data: { items: any[]; deliveryInfo: any; paymentMethod?: string; discount?: number }): Promise<{ success: boolean; order: Order; message?: string }> {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async getMyOrders(): Promise<{ success: boolean; orders: Order[] }> {
    const res = await fetch(`${BASE_URL}/orders/my-orders`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async getVendorOrders(vendorId?: string): Promise<{ success: boolean; orders: Order[] }> {
    const query = vendorId ? `?vendorId=${vendorId}` : '';
    const res = await fetch(`${BASE_URL}/orders/vendor-orders${query}`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async getAllOrders(): Promise<{ success: boolean; orders: Order[] }> {
    const res = await fetch(`${BASE_URL}/orders/all`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async getOrder(id: string): Promise<{ success: boolean; order: Order }> {
    const res = await fetch(`${BASE_URL}/orders/${id}`);
    return res.json();
  },

  async updateOrderStatus(id: string, status: OrderStatus, note?: string): Promise<{ success: boolean; order: Order }> {
    const res = await fetch(`${BASE_URL}/orders/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status, note }),
    });
    return res.json();
  },

  // Payments
  async initializePaystack(orderId: string, amount: number, email: string): Promise<{ success: boolean; data: any }> {
    const res = await fetch(`${BASE_URL}/payments/paystack/initialize`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ orderId, amount, email }),
    });
    return res.json();
  },

  async verifyPaystack(reference: string, orderId?: string): Promise<{ success: boolean; order: Order; message?: string }> {
    const res = await fetch(`${BASE_URL}/payments/paystack/verify`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ reference, orderId }),
    });
    return res.json();
  },

  async getPaymentLogs(): Promise<{ success: boolean; payments: PaymentRecord[] }> {
    const res = await fetch(`${BASE_URL}/payments/logs`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  // Admin
  async getAdminStats(): Promise<{ success: boolean; stats: any }> {
    const res = await fetch(`${BASE_URL}/admin/stats`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async getAdminUsers(): Promise<{ success: boolean; users: User[] }> {
    const res = await fetch(`${BASE_URL}/admin/users`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async updateUserStatus(id: string, status: 'active' | 'suspended'): Promise<{ success: boolean; user: User }> {
    const res = await fetch(`${BASE_URL}/admin/users/${id}/status`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  async getCommissions(): Promise<{ success: boolean; count: number; currentRate: number; totalCommissionEarned: number; commissions: CommissionRecord[] }> {
    const res = await fetch(`${BASE_URL}/admin/commissions`, {
      headers: getHeaders(),
    });
    return res.json();
  },

  async getSettings(): Promise<{ success: boolean; settings: PlatformSettings }> {
    const res = await fetch(`${BASE_URL}/admin/settings`);
    return res.json();
  },

  async updateSettings(data: Partial<PlatformSettings>): Promise<{ success: boolean; settings: PlatformSettings }> {
    const res = await fetch(`${BASE_URL}/admin/settings`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  async resetDatabase(): Promise<{ success: boolean; message: string }> {
    const res = await fetch(`${BASE_URL}/admin/reset-db`, {
      method: 'POST',
      headers: getHeaders(),
    });
    return res.json();
  },

  // Reviews
  async getReviews(productId: string): Promise<{ success: boolean; reviews: Review[] }> {
    const res = await fetch(`${BASE_URL}/reviews/${productId}`);
    return res.json();
  },

  async addReview(data: { productId: string; userName: string; rating: number; comment: string }): Promise<{ success: boolean; review: Review }> {
    const res = await fetch(`${BASE_URL}/reviews`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    return res.json();
  },

  // Upload
  async uploadImage(image: string, imageUrl?: string): Promise<{ success: boolean; url: string }> {
    const res = await fetch(`${BASE_URL}/upload`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ image, imageUrl }),
    });
    return res.json();
  },

  // Aliases for admin & vendor pages
  getAdminOrders(): Promise<{ success: boolean; orders: Order[] }> {
    return this.getAllOrders();
  },

  getAdminSettings(): Promise<{ success: boolean; settings: any }> {
    return this.getSettings();
  },

  updateAdminSettings(data: any): Promise<{ success: boolean; settings: any }> {
    return this.updateSettings(data);
  },

  getAdminPayments(): Promise<{ success: boolean; payments: PaymentRecord[] }> {
    return this.getPaymentLogs();
  },

  updateVendorProfile(vendorId: string, data: any): Promise<{ success: boolean; vendor: Vendor; message?: string }> {
    return this.updateVendor(vendorId, data);
  },
};
