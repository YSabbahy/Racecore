import { Router } from 'express';
import { z } from 'zod';
import { email, parse, text } from '../http.js';

export function formRoutes(pool, limiter) {
  const router = Router();

  router.post('/contact', limiter, async (req, res) => {
    const body = parse(z.strictObject({ name: text(100), email, message: text(5000) }), req.body);
    await pool.query('INSERT INTO contact_messages (name, email, message) VALUES ($1,$2,$3)',
      [body.name, body.email, body.message]);
    res.status(201).json({ ok: true });
  });

  router.post('/newsletter', limiter, async (req, res) => {
    const body = parse(z.strictObject({ email }), req.body);
    await pool.query('INSERT INTO newsletter_subscribers (email) VALUES ($1) ON CONFLICT DO NOTHING', [body.email]);
    res.status(201).json({ ok: true });
  });
  return router;
}
