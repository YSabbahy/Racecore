export function postgresStore(pool, name) {
  let windowMs;
  const id = (key) => `${name}:${key}`;
  return {
    init(options) { windowMs = options.windowMs; },
    async increment(key) {
      const { rows } = await pool.query(
        `INSERT INTO rate_limits AS r VALUES ($1, 1, now() + $2 * interval '1 millisecond')
         ON CONFLICT (key) DO UPDATE SET
           hits = CASE WHEN r.reset_at <= now() THEN 1 ELSE r.hits + 1 END,
           reset_at = CASE WHEN r.reset_at <= now() THEN excluded.reset_at ELSE r.reset_at END
         RETURNING hits, reset_at`, [id(key), windowMs]);
      return { totalHits: rows[0].hits, resetTime: rows[0].reset_at };
    },
    async decrement(key) {
      await pool.query('UPDATE rate_limits SET hits = greatest(hits - 1, 0) WHERE key = $1', [id(key)]);
    },
    async resetKey(key) {
      await pool.query('DELETE FROM rate_limits WHERE key = $1', [id(key)]);
    },
  };
}
