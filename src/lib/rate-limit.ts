import "server-only";

/**
 * Sliding-window limiter kept in the server instance's memory. Per instance (a cold start resets it), so it
 * slows abuse down rather than guaranteeing a global cap; the login-link limit is DB-backed (email_log).
 */
const hits = new Map<string, number[]>();
let sweeps = 0;

export function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  if (++sweeps % 500 === 0) for (const [k, list] of hits) if (!list.some((t) => now - t < windowMs)) hits.delete(k);
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) return true;
  list.push(now);
  hits.set(key, list);
  return false;
}
