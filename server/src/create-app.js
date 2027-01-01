import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { postgresStore } from './rate-store.js';
import { authRoutes } from './routes/auth.js';
import { formRoutes } from './routes/forms.js';
import { orderRoutes } from './routes/orders.js';
import { productRoutes } from './routes/products.js';

export function createApp(pool, {
  origins, secureCookies = true, sameSite = 'lax', trustProxy = 0,
  limits = { global: 300, auth: 20, forms: 10 },
}) {
  const app = express();
  app.set('trust proxy', trustProxy);
  // With a name the counter lives in Postgres, shared by all instances.
  const limiter = (limit, name) => rateLimit({
    ...(name && { store: postgresStore(pool, name) }),
    windowMs: 15 * 60 * 1000, limit, standardHeaders: 'draft-8', legacyHeaders: false,
    message: { error: 'Too many requests' },
  });

  app.use(helmet());
  app.use((req, res, next) => {
    const origin = req.get('Origin');
    const allowed = origins.includes(origin);
    res.vary('Origin');
    if (allowed) res.set({ 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Credentials': 'true' });
    if (req.method === 'OPTIONS' && allowed) {
      return res.set({
        'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE',
        'Access-Control-Allow-Headers': 'Content-Type,Idempotency-Key',
      }).status(204).end();
    }
    // CSRF: every state-changing request must come from a known origin.
    if (!['GET', 'HEAD'].includes(req.method) && !allowed) return res.status(403).json({ error: 'Origin not allowed' });
    next();
  });
  app.use(limiter(limits.global));
  app.use(express.json({ limit: '20kb' }));

  const cookie = { httpOnly: true, secure: secureCookies, sameSite, path: '/' };
  app.use(['/api/auth/login', '/api/auth/register'], limiter(limits.auth, 'auth'));
  app.use('/api/auth', authRoutes(pool, { cookie }));
  app.use('/api/products', productRoutes(pool));
  app.use('/api/orders', orderRoutes(pool));
  app.use('/api', formRoutes(pool, limiter(limits.forms, 'forms')));

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));
  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status >= 500 ? 'Internal server error' : err.message });
  });
  return app;
}
