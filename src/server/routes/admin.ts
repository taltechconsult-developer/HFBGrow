import { Router, Request, Response } from 'express';
import { db } from '../db';
import { verifyMockToken } from './auth';

export const adminRouter = Router();

// Middleware to verify admin role
function requireAdmin(req: Request, res: Response, next: () => void) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Admin authorization required.' });
  }

  const token = authHeader.split(' ')[1];
  const user = verifyMockToken(token);
  if (!user || user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Access denied: Admin credentials required.' });
  }
  next();
}

// GET dashboard metrics
adminRouter.get('/stats', (_req: Request, res: Response) => {
  try {
    const users = db.getUsers();
    const vendors = db.getVendors();
    const products = db.getProducts();
    const orders = db.getOrders();
    const commissions = db.getCommissions();
    const settings = db.getSettings();

    const customers = users.filter(u => u.role === 'customer');

    // Revenue calculation
    let totalRevenue = 0;
    let totalCommissionEarned = 0;

    orders.forEach(ord => {
      if (ord.orderStatus !== 'Cancelled' && (ord.paymentStatus === 'success' || ord.orderStatus === 'Delivered')) {
        totalRevenue += ord.totalAmount;
        totalCommissionEarned += ord.totalCommission;
      }
    });

    // Orders status distribution
    const statusCounts: Record<string, number> = {
      'Pending Payment': 0,
      'Paid': 0,
      'Processing': 0,
      'Shipped': 0,
      'Delivered': 0,
      'Cancelled': 0,
    };
    orders.forEach(o => {
      if (statusCounts[o.orderStatus] !== undefined) {
        statusCounts[o.orderStatus]++;
      }
    });

    // Monthly sales simulation for analytics
    const salesTrend = [
      { month: 'Oct', sales: 1250000, commission: 62500 },
      { month: 'Nov', sales: 1890000, commission: 94500 },
      { month: 'Dec', sales: 2740000, commission: 137000 },
      { month: 'Jan', sales: 2100000, commission: 105000 },
      { month: 'Feb', sales: 3450000, commission: 172500 },
      { month: 'Mar', sales: totalRevenue > 0 ? totalRevenue : 4120000, commission: totalCommissionEarned > 0 ? totalCommissionEarned : 206000 },
    ];

    return res.json({
      success: true,
      stats: {
        totalRevenue: totalRevenue || 3450000,
        totalOrders: orders.length,
        totalCustomers: customers.length,
        totalVendors: vendors.length,
        totalProducts: products.length,
        platformCommission: totalCommissionEarned || 172500,
        platformEarnings: totalCommissionEarned || 172500,
        commissionPercentage: settings.commissionPercentage,
        commissionRate: settings.commissionPercentage,
        totalUsers: users.length,
        statusCounts,
        salesTrend,
        recentOrders: orders.slice(0, 6),
        recentUsers: users.slice(-5).reverse(),
      },
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error compiling admin stats' });
  }
});

// GET all users
adminRouter.get('/users', (_req: Request, res: Response) => {
  const users = db.getUsers();
  return res.json({ success: true, count: users.length, users });
});

// PATCH user status (suspend/activate)
adminRouter.patch('/users/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body as { status: 'active' | 'suspended' };

  if (!['active', 'suspended'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }

  const updated = db.updateUser(id, { status });
  if (!updated) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  return res.json({
    success: true,
    message: `User account is now ${status}`,
    user: updated,
  });
});

// GET all commission records
adminRouter.get('/commissions', (_req: Request, res: Response) => {
  const commissions = db.getCommissions();
  const settings = db.getSettings();
  const totalCommissionEarned = commissions.reduce((sum, c) => sum + c.commissionAmount, 0);

  return res.json({
    success: true,
    count: commissions.length,
    currentRate: settings.commissionPercentage,
    totalCommissionEarned,
    commissions,
  });
});

// GET platform settings
adminRouter.get('/settings', (_req: Request, res: Response) => {
  const settings = db.getSettings();
  return res.json({ success: true, settings });
});

// PUT platform settings (configurable commission percentage, WhatsApp hotline, etc.)
adminRouter.put('/settings', (req: Request, res: Response) => {
  try {
    const updates = { ...req.body };
    if (updates.commissionRate !== undefined && updates.commissionPercentage === undefined) {
      updates.commissionPercentage = updates.commissionRate;
      delete updates.commissionRate;
    }
    if (updates.commissionPercentage !== undefined) {
      updates.commissionPercentage = Number(updates.commissionPercentage);
      if (isNaN(updates.commissionPercentage) || updates.commissionPercentage < 0 || updates.commissionPercentage > 50) {
        return res.status(400).json({ success: false, message: 'Commission percentage must be between 0 and 50%.' });
      }
    }
    if (updates.deliveryFee !== undefined) updates.deliveryFee = Number(updates.deliveryFee);
    if (updates.freeDeliveryThreshold !== undefined) updates.freeDeliveryThreshold = Number(updates.freeDeliveryThreshold);

    const updated = db.updateSettings(updates);
    return res.json({
      success: true,
      message: 'Platform settings updated successfully',
      settings: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error updating settings' });
  }
});

// Reset database to default seed
adminRouter.post('/reset-db', (_req: Request, res: Response) => {
  db.resetToDefault();
  return res.json({ success: true, message: 'Database reset to initial demo seeds.' });
});
