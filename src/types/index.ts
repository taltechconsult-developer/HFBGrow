export type UserRole = 'customer' | 'vendor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  avatar?: string;
  status: 'active' | 'suspended';
  createdAt: string;
  vendorId?: string; // If role === 'vendor'
}

export interface Vendor {
  id: string;
  userId: string;
  businessName: string;
  ownerName?: string;
  slug: string;
  description: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  logo: string;
  banner?: string;
  address: string;
  city: string;
  state: string;
  rating: number;
  reviewsCount: number;
  productCount: number;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  bankDetails?: {
    accountName: string;
    accountNumber: string;
    bankName: string;
  };
  commissionRate?: number; // Override if special, otherwise platform default
  totalSales: number;
  totalEarnings: number;
  commissionPaid: number;
  joinedDate: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  featured?: boolean;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  category: string; // Category slug or name
  categoryId: string;
  vendorId: string;
  vendorName: string;
  images: string[];
  stockQuantity: number;
  sku: string;
  material: string;
  colour: string;
  dimensions: string; // e.g. "210cm x 90cm x 85cm"
  weight: string; // e.g. "45kg"
  rating: number;
  reviewsCount: number;
  featured: boolean;
  isFeatured?: boolean;
  availability: 'in_stock' | 'out_of_stock' | 'pre_order';
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  productId: string;
  product: Product;
  quantity: number;
  selectedColour?: string;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
}

export type OrderStatus =
  | 'Pending Payment'
  | 'Paid'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  vendorId: string;
  vendorName: string;
  commissionRate: number; // e.g., 5
  commissionAmount: number; // calculated 5% platform fee
  vendorEarnings: number; // price * quantity - commissionAmount
}

export interface DeliveryInfo {
  customerName: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  city: string;
  state: string;
  country?: string;
  deliveryNotes?: string;
  additionalInstructions?: string;
}

export type Payment = PaymentRecord;

export interface AdminStats {
  totalRevenue: number;
  platformEarnings: number;
  totalOrders: number;
  totalVendors: number;
  totalProducts: number;
  totalUsers: number;
  pendingVendors: number;
  commissionRate: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  totalAmount: number;
  totalCommission: number;
  totalVendorEarnings: number;
  deliveryInfo: DeliveryInfo;
  paymentReference: string;
  paymentMethod: 'Paystack' | 'Bank Transfer' | 'WhatsApp Direct';
  paymentStatus: 'pending' | 'success' | 'failed';
  orderStatus: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  orderId: string;
  orderNumber: string;
  reference: string;
  amount: number;
  currency: string;
  customerEmail: string;
  status: 'success' | 'failed' | 'abandoned';
  channel: string;
  paidAt: string;
  paystackResponse?: any;
}

export interface CommissionRecord {
  id: string;
  orderId: string;
  orderNumber: string;
  vendorId: string;
  vendorName: string;
  grossAmount: number;
  commissionRate: number;
  commissionAmount: number;
  vendorAmount: number;
  status: 'recorded' | 'settled' | 'refunded';
  createdAt: string;
}

export interface PlatformSettings {
  marketplaceName: string;
  commissionPercentage: number; // default 5%
  supportWhatsApp: string;
  supportEmail: string;
  supportPhone: string;
  currencySymbol: string;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  heroBannerTitle: string;
  heroBannerSubtitle: string;
  promoAnnouncement: string;
  allowVendorRegistration: boolean;
}
