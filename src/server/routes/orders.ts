import { Router, Request, Response } from 'express';
import { db } from '../db';
import { Order, OrderItem, OrderStatus, CommissionRecord } from '../../types';
import { verifyMockToken } from './auth';

export const ordersRouter = Router();

// Helper to authenticate request
function getAuthUser(req: Request) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return verifyMockToken(authHeader.split(' ')[1]);
}

// POST create order
ordersRouter.post('/', (req: Request, res: Response) => {
  try {
    const user = getAuthUser(req);
    const { items, deliveryInfo, paymentMethod = 'Paystack', discount = 0 } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart items are required to place an order.' });
    }

    if (!deliveryInfo || !deliveryInfo.customerName || !deliveryInfo.phone || !deliveryInfo.deliveryAddress) {
      return res.status(400).json({ success: false, message: 'Customer name, phone, and delivery address are required.' });
    }

    // Read current platform commission rate (configurable from admin dashboard, default 5%)
    const platformSettings = db.getSettings();
    const defaultRate = platformSettings.commissionPercentage || 5;

    let subtotal = 0;
    let totalCommission = 0;
    let totalVendorEarnings = 0;

    const orderItems: OrderItem[] = [];

    // Validate inventory & calculate 5% commission per item
    for (const item of items) {
      const product = db.findProductById(item.productId);
      if (!product) {
        return res.status(400).json({ success: false, message: `Product ${item.productName || item.productId} not found.` });
      }

      if (product.stockQuantity < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Only ${product.stockQuantity} available.`,
        });
      }

      const itemPrice = product.discountPrice || product.price;
      const itemSubtotal = itemPrice * item.quantity;
      const rate = defaultRate; // 5% by default
      const itemCommission = Math.round(itemSubtotal * (rate / 100));
      const itemVendorEarnings = itemSubtotal - itemCommission;

      subtotal += itemSubtotal;
      totalCommission += itemCommission;
      totalVendorEarnings += itemVendorEarnings;

      orderItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.images[0] || '',
        price: itemPrice,
        quantity: item.quantity,
        vendorId: product.vendorId,
        vendorName: product.vendorName,
        commissionRate: rate,
        commissionAmount: itemCommission,
        vendorEarnings: itemVendorEarnings,
      });
    }

    const deliveryFee = subtotal >= platformSettings.freeDeliveryThreshold ? 0 : platformSettings.deliveryFee;
    const totalAmount = Math.max(0, subtotal + deliveryFee - Number(discount || 0));

    const orderId = 'ord-' + Date.now();
    const orderNumber = `FH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentRef = `T_FURNIHUB_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    const newOrder: Order = {
      id: orderId,
      orderNumber,
      customerId: user ? user.id : 'guest-' + Date.now(),
      customerName: deliveryInfo.customerName,
      customerEmail: deliveryInfo.email || (user ? user.email : 'guest@furnihub.com'),
      customerPhone: deliveryInfo.phone,
      items: orderItems,
      subtotal,
      deliveryFee,
      discount: Number(discount || 0),
      totalAmount,
      totalCommission,
      totalVendorEarnings,
      deliveryInfo,
      paymentReference: paymentRef,
      paymentMethod,
      paymentStatus: 'pending',
      orderStatus: 'Pending Payment',
      statusHistory: [
        {
          status: 'Pending Payment',
          timestamp: new Date().toISOString(),
          note: 'Order initiated. Awaiting payment.',
        },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.addOrder(newOrder);

    // Record commissions in audit ledger
    orderItems.forEach(item => {
      const commRecord: CommissionRecord = {
        id: 'comm-' + Date.now() + '-' + Math.random().toString().slice(-4),
        orderId: newOrder.id,
        orderNumber: newOrder.orderNumber,
        vendorId: item.vendorId,
        vendorName: item.vendorName,
        grossAmount: item.price * item.quantity,
        commissionRate: item.commissionRate,
        commissionAmount: item.commissionAmount,
        vendorAmount: item.vendorEarnings,
        status: 'recorded',
        createdAt: new Date().toISOString(),
      };
      db.addCommission(commRecord);
    });

    return res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order: newOrder,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error creating order' });
  }
});

// GET customer orders
ordersRouter.get('/my-orders', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Please login to view your orders.' });
  }

  const orders = db.getOrders().filter(o => o.customerId === user.id || o.customerEmail === user.email);
  return res.json({ success: true, count: orders.length, orders });
});

// GET vendor orders
ordersRouter.get('/vendor-orders', (req: Request, res: Response) => {
  const user = getAuthUser(req);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const vendorId = user.vendorId || req.query.vendorId as string;
  if (!vendorId) {
    return res.status(400).json({ success: false, message: 'No vendor account associated.' });
  }

  const allOrders = db.getOrders();
  const vendorOrders = allOrders.filter(order =>
    order.items.some(item => item.vendorId === vendorId)
  );

  return res.json({ success: true, count: vendorOrders.length, orders: vendorOrders });
});

// GET all orders (Admin)
ordersRouter.get('/all', (req: Request, res: Response) => {
  const allOrders = db.getOrders();
  return res.json({ success: true, count: allOrders.length, orders: allOrders });
});

// GET order by ID or order number
ordersRouter.get('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  let order = db.findOrderById(id);
  if (!order) {
    order = db.findOrderByNumber(id);
  }
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }
  return res.json({ success: true, order });
});

// PATCH update order status
ordersRouter.patch('/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status, note } = req.body as { status: OrderStatus; note?: string };

  const validStatuses: OrderStatus[] = [
    'Pending Payment',
    'Paid',
    'Processing',
    'Shipped',
    'Delivered',
    'Cancelled',
  ];

  if (!validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid order status' });
  }

  const order = db.findOrderById(id);
  if (!order) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  const updatedHistory = [
    ...(order.statusHistory || []),
    {
      status,
      timestamp: new Date().toISOString(),
      note: note || `Status updated to ${status}`,
    },
  ];

  const updated = db.updateOrder(id, {
    orderStatus: status,
    ...(status === 'Paid' && { paymentStatus: 'success' }),
    statusHistory: updatedHistory,
  });

  return res.json({
    success: true,
    message: `Order marked as ${status}`,
    order: updated,
  });
});
