import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { authRouter } from './src/server/routes/auth';
import { productsRouter } from './src/server/routes/products';
import { categoriesRouter } from './src/server/routes/categories';
import { vendorsRouter } from './src/server/routes/vendors';
import { ordersRouter } from './src/server/routes/orders';
import { paymentsRouter } from './src/server/routes/payments';
import { adminRouter } from './src/server/routes/admin';
import { reviewsRouter } from './src/server/routes/reviews';
import { uploadRouter } from './src/server/routes/upload';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '15mb' }));
  app.use(express.urlencoded({ extended: true, limit: '15mb' }));

  // REST API Endpoints
  app.use('/api/auth', authRouter);
  app.use('/api/products', productsRouter);
  app.use('/api/categories', categoriesRouter);
  app.use('/api/vendors', vendorsRouter);
  app.use('/api/orders', ordersRouter);
  app.use('/api/payments', paymentsRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/reviews', reviewsRouter);
  app.use('/api/upload', uploadRouter);

  // API Health status
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'FurniHub Multi-Vendor Furniture Marketplace API',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    });
  });

  // Global error handler for API
  app.use('/api/*', (err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('API Error:', err);
    res.status(500).json({
      success: false,
      message: err.message || 'Internal server error occurred.',
    });
  });

  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FurniHub Marketplace Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start FurniHub server:', err);
});
