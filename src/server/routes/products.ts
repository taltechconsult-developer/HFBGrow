import { Router, Request, Response } from 'express';
import { db } from '../db';
import { Product } from '../../types';
import { verifyMockToken } from './auth';

export const productsRouter = Router();

// GET all products with filtering, search, sorting
productsRouter.get('/', (req: Request, res: Response) => {
  try {
    let products = db.getProducts();

    const {
      q,
      category,
      vendorId,
      minPrice,
      maxPrice,
      material,
      colour,
      inStock,
      rating,
      featured,
      sort,
    } = req.query;

    // Search query across name, description, material, vendorName
    if (q && typeof q === 'string') {
      const query = q.toLowerCase().trim();
      products = products.filter(
        p =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.vendorName.toLowerCase().includes(query) ||
          p.material.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (category && typeof category === 'string' && category !== 'all') {
      products = products.filter(
        p =>
          p.category.toLowerCase() === category.toLowerCase() ||
          p.categoryId.toLowerCase() === category.toLowerCase()
      );
    }

    // Vendor filter
    if (vendorId && typeof vendorId === 'string' && vendorId !== 'all') {
      products = products.filter(p => p.vendorId === vendorId);
    }

    // Material filter
    if (material && typeof material === 'string' && material !== 'all') {
      products = products.filter(p =>
        p.material.toLowerCase().includes(material.toLowerCase())
      );
    }

    // Colour filter
    if (colour && typeof colour === 'string' && colour !== 'all') {
      products = products.filter(p =>
        p.colour.toLowerCase().includes(colour.toLowerCase())
      );
    }

    // Price range
    if (minPrice) {
      const min = Number(minPrice);
      if (!isNaN(min)) {
        products = products.filter(p => (p.discountPrice || p.price) >= min);
      }
    }
    if (maxPrice) {
      const max = Number(maxPrice);
      if (!isNaN(max)) {
        products = products.filter(p => (p.discountPrice || p.price) <= max);
      }
    }

    // In Stock filter
    if (inStock === 'true') {
      products = products.filter(p => p.stockQuantity > 0);
    }

    // Rating filter
    if (rating) {
      const minRating = Number(rating);
      if (!isNaN(minRating)) {
        products = products.filter(p => p.rating >= minRating);
      }
    }

    // Featured filter
    if (featured === 'true') {
      products = products.filter(p => p.featured);
    }

    // Sorting
    if (sort) {
      switch (sort) {
        case 'price-low':
          products.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
          break;
        case 'price-high':
          products.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
          break;
        case 'rating':
          products.sort((a, b) => b.rating - a.rating);
          break;
        case 'popular':
          products.sort((a, b) => b.reviewsCount - a.reviewsCount);
          break;
        case 'newest':
        default:
          products.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
          break;
      }
    }

    return res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error fetching products' });
  }
});

// GET single product by ID or Slug
productsRouter.get('/:identifier', (req: Request, res: Response) => {
  const { identifier } = req.params;
  let product = db.findProductById(identifier);
  if (!product) {
    product = db.findProductBySlug(identifier);
  }

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  const vendor = db.findVendorById(product.vendorId);
  const reviews = db.getReviews().filter(r => r.productId === product!.id);

  return res.json({
    success: true,
    product,
    vendor,
    reviews,
  });
});

// POST new product (Vendor or Admin)
productsRouter.post('/', (req: Request, res: Response) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    const user = verifyMockToken(token);
    if (!user || (user.role !== 'vendor' && user.role !== 'admin')) {
      return res.status(403).json({ success: false, message: 'Only vendors or administrators can add products.' });
    }

    const {
      name,
      description,
      price,
      discountPrice,
      category,
      categoryId,
      images,
      stockQuantity,
      sku,
      material,
      colour,
      dimensions,
      weight,
      featured,
      isFeatured,
      vendorId: specifiedVendorId,
    } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ success: false, message: 'Name, price, and category are required.' });
    }

    // Determine vendor
    const activeVendorId = user.role === 'admin' && specifiedVendorId ? specifiedVendorId : (user.vendorId || 'vendor-1');
    const vendor = db.findVendorById(activeVendorId);

    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + Date.now().toString().slice(-4);
    const id = 'prod-' + Date.now();

    const newProduct: Product = {
      id,
      name,
      slug,
      description: description || 'Handcrafted furniture piece crafted with premium materials.',
      price: Number(price),
      discountPrice: discountPrice ? Number(discountPrice) : undefined,
      category,
      categoryId: categoryId || 'cat-sofas',
      vendorId: activeVendorId,
      vendorName: vendor ? vendor.businessName : 'FurniHub Atelier',
      images: Array.isArray(images) && images.length > 0 ? images : [
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      ],
      stockQuantity: Number(stockQuantity) || 5,
      sku: sku || `FH-${Date.now().toString().slice(-6)}`,
      material: material || 'Solid Timber & Fabric',
      colour: colour || 'Natural',
      dimensions: dimensions || 'Standard dimensions',
      weight: weight || '20kg',
      rating: 5.0,
      reviewsCount: 0,
      featured: Boolean(featured ?? isFeatured ?? false),
      availability: (Number(stockQuantity) || 5) > 0 ? 'in_stock' : 'out_of_stock',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    db.addProduct(newProduct);

    return res.status(201).json({
      success: true,
      message: 'Product published successfully',
      product: newProduct,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error creating product' });
  }
});

// PUT update product
productsRouter.put('/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const existing = db.findProductById(id);
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    const updates = { ...req.body };
    if (updates.isFeatured !== undefined && updates.featured === undefined) {
      updates.featured = Boolean(updates.isFeatured);
    }
    if (updates.price !== undefined) updates.price = Number(updates.price);
    if (updates.discountPrice !== undefined) updates.discountPrice = updates.discountPrice ? Number(updates.discountPrice) : undefined;
    if (updates.stockQuantity !== undefined) {
      updates.stockQuantity = Number(updates.stockQuantity);
      updates.availability = updates.stockQuantity > 0 ? 'in_stock' : 'out_of_stock';
    }

    const updated = db.updateProduct(id, updates);

    return res.json({
      success: true,
      message: 'Product updated successfully',
      product: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, message: error.message || 'Error updating product' });
  }
});

// PATCH fast stock update
productsRouter.patch('/:id/stock', (req: Request, res: Response) => {
  const { id } = req.params;
  const { stockQuantity } = req.body;
  if (stockQuantity === undefined || isNaN(Number(stockQuantity))) {
    return res.status(400).json({ success: false, message: 'Valid stockQuantity is required' });
  }

  const qty = Number(stockQuantity);
  const updated = db.updateProduct(id, {
    stockQuantity: qty,
    availability: qty > 0 ? 'in_stock' : 'out_of_stock',
  });

  if (!updated) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  return res.json({
    success: true,
    message: 'Stock updated',
    product: updated,
  });
});

// DELETE product
productsRouter.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = db.deleteProduct(id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }
  return res.json({
    success: true,
    message: 'Product removed successfully',
    product: deleted,
  });
});
