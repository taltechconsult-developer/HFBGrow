import { Router, Request, Response } from 'express';
import { db } from '../db';
import { Review } from '../../types';

export const reviewsRouter = Router();

// GET reviews for a product
reviewsRouter.get('/:productId', (req: Request, res: Response) => {
  const { productId } = req.params;
  const reviews = db.getReviews().filter(r => r.productId === productId);
  return res.json({ success: true, count: reviews.length, reviews });
});

// POST review
reviewsRouter.post('/', (req: Request, res: Response) => {
  const { productId, userName, rating, comment } = req.body;
  if (!productId || !userName || !rating || !comment) {
    return res.status(400).json({ success: false, message: 'Product ID, name, rating, and comment are required' });
  }

  const newReview: Review = {
    id: 'rev-' + Date.now(),
    productId,
    userId: 'user-' + Date.now(),
    userName,
    rating: Number(rating),
    comment,
    date: new Date().toISOString().split('T')[0],
  };

  db.addReview(newReview);

  return res.status(201).json({
    success: true,
    message: 'Thank you! Your review has been published.',
    review: newReview,
  });
});
