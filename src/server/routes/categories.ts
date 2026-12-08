import { Router, Request, Response } from 'express';
import { db } from '../db';
import { Category } from '../../types';

export const categoriesRouter = Router();

// GET all categories
categoriesRouter.get('/', (_req: Request, res: Response) => {
  const categories = db.getCategories();
  return res.json({ success: true, count: categories.length, categories });
});

// POST new category (Admin)
categoriesRouter.post('/', (req: Request, res: Response) => {
  const { name, description, image } = req.body;
  if (!name) {
    return res.status(400).json({ success: false, message: 'Category name is required' });
  }

  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const newCat: Category = {
    id: 'cat-' + Date.now(),
    name,
    slug,
    description: description || 'Curated furniture collection.',
    image: image || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    productCount: 0,
    featured: true,
  };

  db.addCategory(newCat);
  return res.status(201).json({ success: true, message: 'Category created', category: newCat });
});

// PUT update category
categoriesRouter.put('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const updated = db.updateCategory(id, req.body);
  if (!updated) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  return res.json({ success: true, message: 'Category updated', category: updated });
});

// DELETE category
categoriesRouter.delete('/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = db.deleteCategory(id);
  if (!deleted) {
    return res.status(404).json({ success: false, message: 'Category not found' });
  }
  return res.json({ success: true, message: 'Category deleted', category: deleted });
});
