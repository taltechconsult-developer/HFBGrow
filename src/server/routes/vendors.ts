import { Router, Request, Response } from 'express';
import { db } from '../db';
import { verifyMockToken } from './auth';

export const vendorsRouter = Router();

// GET all public vendors (approved only by default, or all if ?all=true for admin)
vendorsRouter.get('/', (req: Request, res: Response) => {
  const { all } = req.query;
  let vendors = db.getVendors();
  if (all !== 'true') {
    vendors = vendors.filter(v => v.status === 'approved');
  }
  return res.json({ success: true, count: vendors.length, vendors });
});

// GET vendor by ID or slug
vendorsRouter.get('/:identifier', (req: Request, res: Response) => {
  const { identifier } = req.params;
  let vendor = db.findVendorById(identifier);
  if (!vendor) {
    vendor = db.findVendorBySlug(identifier);
  }
  if (!vendor) {
    return res.status(404).json({ success: false, message: 'Vendor not found' });
  }

  // Get products for this vendor
  const products = db.getProducts().filter(p => p.vendorId === vendor!.id);

  return res.json({
    success: true,
    vendor,
    products,
  });
});

// GET vendor dashboard stats
vendorsRouter.get('/:id/stats', (req: Request, res: Response) => {
  const { id } = req.params;
  const vendor = db.findVendorById(id);
  if (!vendor) {
    return res.status(404).json({ success: false, message: 'Vendor not found' });
  }

  const products = db.getProducts().filter(p => p.vendorId === id);
  const orders = db.getOrders().filter(o => o.items.some(item => item.vendorId === id));

  // Compute vendor specific metrics
  let totalSales = 0;
  let totalCommission = 0;
  let totalEarnings = 0;
  let pendingOrdersCount = 0;
  let completedOrdersCount = 0;

  orders.forEach(ord => {
    if (ord.orderStatus === 'Cancelled') return;
    const vendorItems = ord.items.filter(item => item.vendorId === id);
    const itemTotal = vendorItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCommission = vendorItems.reduce((sum, item) => sum + item.commissionAmount, 0);
    const itemEarnings = vendorItems.reduce((sum, item) => sum + item.vendorEarnings, 0);

    totalSales += itemTotal;
    totalCommission += itemCommission;
    totalEarnings += itemEarnings;

    if (ord.orderStatus === 'Delivered') {
      completedOrdersCount++;
    } else {
      pendingOrdersCount++;
    }
  });

  return res.json({
    success: true,
    stats: {
      totalProducts: products.length,
      totalSales,
      pendingOrders: pendingOrdersCount,
      completedOrders: completedOrdersCount,
      totalEarnings,
      platformCommission: totalCommission,
      recentOrders: orders.slice(0, 5),
    },
  });
});

// PUT update vendor profile
vendorsRouter.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updates = req.body;
  const updated = db.updateVendor(id, updates);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Vendor not found' });
  }
  return res.json({ success: true, message: 'Vendor profile updated', vendor: updated });
});

// PATCH update vendor status (Admin)
vendorsRouter.patch('/:id/status', (req: Request, res: Response) => {
  const { id } = req.params;
  const { status } = req.body; // 'approved' | 'rejected' | 'suspended' | 'pending'

  if (!['approved', 'rejected', 'suspended', 'pending'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }

  const updated = db.updateVendor(id, { status });
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Vendor not found' });
  }

  return res.json({
    success: true,
    message: `Vendor status updated to ${status}`,
    vendor: updated,
  });
});
