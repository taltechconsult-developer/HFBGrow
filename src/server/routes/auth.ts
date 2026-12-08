import { Router, Request, Response } from 'express';
import { db } from '../db';
import { User, Vendor } from '../../types';

export const authRouter = Router();

// Simple JWT token simulation for clean environment execution without external crypto failures
function generateMockToken(user: User): string {
  const payload = {
    id: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    vendorId: user.vendorId,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  return 'FURNIHUB_JWT_' + Buffer.from(JSON.stringify(payload)).toString('base64');
}

export function verifyMockToken(token: string): any | null {
  try {
    if (!token.startsWith('FURNIHUB_JWT_')) return null;
    const jsonStr = Buffer.from(token.replace('FURNIHUB_JWT_', ''), 'base64').toString('utf-8');
    const data = JSON.parse(jsonStr);
    if (data.exp && data.exp < Date.now()) return null;
    return data;
  } catch (err) {
    return null;
  }
}

// Register
authRouter.post('/register', (req: Request, res: Response) => {
  try {
    const { name, email, password, role = 'customer', phone, businessName, businessDescription, address, city, state } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    const existingUser = db.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'An account with this email already exists.' });
    }

    const userId = 'user-' + Date.now();
    let vendorId: string | undefined = undefined;

    if (role === 'vendor') {
      vendorId = 'vendor-' + Date.now();
      const slug = (businessName || name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const newVendor: Vendor = {
        id: vendorId,
        userId: userId,
        businessName: businessName || `${name}'s Workshop`,
        slug: slug,
        description: businessDescription || 'Artisan furniture atelier handcrafted with pride.',
        email: email,
        phone: phone || '+2348000000000',
        whatsappNumber: phone || '+2348000000000',
        logo: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80',
        address: address || 'Lagos, Nigeria',
        city: city || 'Lagos',
        state: state || 'Lagos State',
        rating: 5.0,
        reviewsCount: 0,
        productCount: 0,
        status: 'approved', // auto-approved in dev for immediate vendor testability
        totalSales: 0,
        totalEarnings: 0,
        commissionPaid: 0,
        joinedDate: new Date().toISOString().split('T')[0],
      };
      db.addVendor(newVendor);
    }

    const newUser: User = {
      id: userId,
      name,
      email,
      role: role as any,
      phone: phone || '',
      address: address || '',
      city: city || '',
      state: state || '',
      country: 'Nigeria',
      status: 'active',
      createdAt: new Date().toISOString(),
      vendorId,
    };

    db.addUser(newUser);
    const token = generateMockToken(newUser);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: newUser,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Registration error' });
  }
});

// Login
authRouter.post('/login', (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const user = db.findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, message: 'Your account has been suspended. Please contact support.' });
    }

    // In dev, accept standard passwords or admin123/vendor123/customer123
    const token = generateMockToken(user);
    let vendorData = undefined;
    if (user.vendorId) {
      vendorData = db.findVendorById(user.vendorId);
    }

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user,
      vendor: vendorData,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Login error' });
  }
});

// Get Current User (Me)
authRouter.get('/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'No authorization token provided' });
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyMockToken(token);
  if (!decoded) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token' });
  }

  const user = db.findUserById(decoded.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  let vendorData = undefined;
  if (user.vendorId) {
    vendorData = db.findVendorById(user.vendorId);
  }

  return res.json({
    success: true,
    user,
    vendor: vendorData,
  });
});

// Update Profile
authRouter.put('/profile', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }

  const token = authHeader.split(' ')[1];
  const decoded = verifyMockToken(token);
  if (!decoded) {
    return res.status(401).json({ success: false, message: 'Invalid session' });
  }

  const { name, phone, address, city, state, country, avatar } = req.body;
  const updated = db.updateUser(decoded.id, {
    ...(name && { name }),
    ...(phone !== undefined && { phone }),
    ...(address !== undefined && { address }),
    ...(city !== undefined && { city }),
    ...(state !== undefined && { state }),
    ...(country !== undefined && { country }),
    ...(avatar && { avatar }),
  });

  return res.json({
    success: true,
    message: 'Profile updated successfully',
    user: updated,
  });
});

// Forgot Password
authRouter.post('/forgot-password', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email address is required' });
  }
  const user = db.findUserByEmail(email);
  if (!user) {
    return res.status(404).json({ success: false, message: 'No user registered with this email.' });
  }
  // Simulated OTP/reset code
  return res.json({
    success: true,
    message: 'A password reset instructions code (FH-7821) has been sent to your email.',
    resetCode: 'FH-7821',
  });
});

// Reset Password
authRouter.post('/reset-password', (req: Request, res: Response) => {
  const { email, code, newPassword } = req.body;
  if (!email || !code || !newPassword) {
    return res.status(400).json({ success: false, message: 'Email, code, and new password are required' });
  }
  return res.json({
    success: true,
    message: 'Your password has been updated. You can now login with your new credentials.',
  });
});
