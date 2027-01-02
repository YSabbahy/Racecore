import { randomBytes } from 'node:crypto';
import { Router } from 'express';
import { z } from 'zod';
import { hashPassword, readToken, requireUser, SESSION_MS, sha256, verifyPassword } from '../auth.js';
import { email, HttpError, parse, text } from '../http.js';

const password = z.string().min(8).max(128);
const registerSchema = z.strictObject({ name: text(100), email, password });
const loginSchema = z.strictObject({ email, password: z.string().min(1).max(128) });

export function authRoutes(pool, { cookie }) {
  const router = Router();
  const dummyHash = hashPassword('dummy-password');

  async function startSession(req, res, userId) {
    const old = readToken(req);
    const token = randomBytes(32).toString('hex');
    await pool.query('DELETE FROM sessions WHERE token_hash = $1 OR expires_at <= now()', [old ? sha256(old) : '']);
    await pool.query('DELETE FROM rate_limits WHERE reset_at <= now()').catch(() => {});
    await pool.query('INSERT INTO sessions VALUES ($1, $2, $3)', [sha256(token), userId, new Date(Date.now() + SESSION_MS)]);
    res.cookie('sid', token, { ...cookie, maxAge: SESSION_MS });
  }

  router.post('/register', async (req, res) => {
    const body = parse(registerSchema, req.body);
    const { rows } = await pool.query(
      `INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3)
       ON CONFLICT (email) DO NOTHING RETURNING id, name, email, role`,
      [body.name, body.email, await hashPassword(body.password)]);
    if (!rows[0]) throw new HttpError(409, 'Email already registered');
    await startSession(req, res, rows[0].id);
    res.status(201).json({ user: rows[0] });
  });

  router.post('/login', async (req, res) => {
    const body = parse(loginSchema, req.body);
    // The attempt is counted before the password check, so parallel guesses cannot pass the limit.
    const { rows } = await pool.query(
      `UPDATE users SET
         failed_attempts = CASE WHEN locked_until IS NULL THEN failed_attempts + 1 ELSE 1 END,
         locked_until = CASE WHEN locked_until IS NULL AND failed_attempts + 1 >= 5
                             THEN now() + interval '5 minutes' END
       WHERE email = $1 AND (locked_until IS NULL OR locked_until <= now())
       RETURNING id, name, email, role, password_hash`, [body.email]);
    const valid = await verifyPassword(body.password, rows[0]?.password_hash ?? await dummyHash);
    // Same answer for unknown, wrong and locked, so it does not reveal which one.
    if (!rows[0] || !valid) throw new HttpError(401, 'Invalid credentials, or account temporarily locked');
    const { password_hash, ...user } = rows[0];
    await pool.query('UPDATE users SET failed_attempts = 0, locked_until = NULL WHERE id = $1', [user.id]);
    await startSession(req, res, user.id);
    res.json({ user });
  });

  router.post('/change-password', requireUser(pool), async (req, res) => {
    const body = parse(z.strictObject({
      currentPassword: z.string().min(1).max(128),
      newPassword: password,
    }), req.body);
    const { rows } = await pool.query('SELECT password_hash FROM users WHERE id = $1', [req.user.id]);
    if (!rows[0] || !(await verifyPassword(body.currentPassword, rows[0].password_hash))) {
      throw new HttpError(401, 'Current password is incorrect');
    }
    await pool.query('UPDATE users SET password_hash = $2, failed_attempts = 0, locked_until = NULL WHERE id = $1',
      [req.user.id, await hashPassword(body.newPassword)]);
    // Revoke other active sessions, then issue a fresh one for this device.
    await pool.query('DELETE FROM sessions WHERE user_id = $1', [req.user.id]);
    await startSession(req, res, req.user.id);
    res.json({ ok: true });
  });

  router.post('/logout', async (req, res) => {
    const token = readToken(req);
    if (token) await pool.query('DELETE FROM sessions WHERE token_hash = $1', [sha256(token)]);
    res.clearCookie('sid', cookie).status(204).end();
  });

  router.get('/me', requireUser(pool), (req, res) => res.json({ user: req.user }));
  return router;
}
