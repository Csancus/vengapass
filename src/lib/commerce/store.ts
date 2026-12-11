import "server-only";
import { randomBytes } from "node:crypto";
import { orders as seedOrders, vouchers as seedVouchers } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Coupon, Order, Voucher } from "@/lib/types";

// Runtime commerce records: orders placed through the checkout, issued vouchers, coupons.
// In the preview they live in server memory, as an overlay on the demo seed (src/lib/data/ops.ts):
// a record with the same id wins. With Supabase they live in `commerce_records` (jsonb payload, like
// partner_records) and the demo seed is not used (no fake orders in the admin, exports, payouts or cron).

type Kind = "order" | "voucher" | "coupon";
type Rec = { order: Order; voucher: Voucher; coupon: Coupon };
const idOf = { order: (r: Order) => r.id, voucher: (r: Voucher) => r.code, coupon: (r: Coupon) => r.id } as const;
const refOf = { order: (r: Order) => r.stripeSessionId ?? null, voucher: (r: Voucher) => r.orderId, coupon: (r: Coupon) => r.code } as const;
const statusOf = { order: (r: Order) => r.status, voucher: (r: Voucher) => r.status, coupon: (r: Coupon) => (r.active ? "activo" : "inactivo") } as const;

const g = globalThis as unknown as { __vpCommerce?: { [K in Kind]: Map<string, Rec[K]> } & { seq: number } };
const mem = () => (g.__vpCommerce ??= { order: new Map(), voucher: new Map(), coupon: new Map(), seq: 0 });
const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export const newKey = () => randomBytes(18).toString("base64url");
const seedO = (): Order[] => (dbMode() ? [] : seedOrders);
const seedV = (): Voucher[] => (dbMode() ? [] : seedVouchers);

async function overlay<K extends Kind>(kind: K): Promise<Rec[K][]> {
  if (!dbMode()) return [...(mem()[kind] as Map<string, Rec[K]>).values()];
  const { data, error } = await createAdminClient().from("commerce_records").select("data").eq("kind", kind);
  if (error) throw new Error(error.message);
  return (data ?? []).map((r) => r.data as Rec[K]);
}

export async function save<K extends Kind>(kind: K, rec: Rec[K]): Promise<Rec[K]> {
  const id = (idOf[kind] as (r: Rec[K]) => string)(rec);
  if (!dbMode()) {
    (mem()[kind] as Map<string, Rec[K]>).set(id, rec);
    return rec;
  }
  const { error } = await createAdminClient()
    .from("commerce_records")
    .upsert({
      kind,
      id,
      status: (statusOf[kind] as (r: Rec[K]) => string)(rec),
      ref: (refOf[kind] as (r: Rec[K]) => string | null)(rec),
      data: rec,
      updated_at: new Date().toISOString(),
    });
  if (error) throw new Error(error.message);
  return rec;
}

/**
 * Writes `rec` only if the stored record's status is one of `from` (or there is no stored record yet
 * and `seedStatus` is in `from`). Atomic in Postgres (conditional update / insert-if-absent), so two
 * concurrent callers can't both win. Returns false if someone else changed the status first.
 */
export async function saveIf<K extends Kind>(kind: K, rec: Rec[K], from: string[], seedStatus?: string): Promise<boolean> {
  const id = (idOf[kind] as (r: Rec[K]) => string)(rec);
  const status = (statusOf[kind] as (r: Rec[K]) => string)(rec);
  if (!dbMode()) {
    const map = mem()[kind] as Map<string, Rec[K]>;
    const cur = map.get(id);
    const curStatus = cur ? (statusOf[kind] as (r: Rec[K]) => string)(cur) : seedStatus;
    if (!curStatus || !from.includes(curStatus)) return false;
    map.set(id, rec);
    return true;
  }
  const db = createAdminClient();
  const row = { kind, id, status, ref: (refOf[kind] as (r: Rec[K]) => string | null)(rec), data: rec, updated_at: new Date().toISOString() };
  const upd = await db.from("commerce_records").update(row).eq("kind", kind).eq("id", id).in("status", from).select("id");
  if (upd.error) throw new Error(upd.error.message);
  if (upd.data?.length) return true;
  if (!seedStatus || !from.includes(seedStatus)) return false;
  const ins = await db.from("commerce_records").upsert(row, { onConflict: "kind,id", ignoreDuplicates: true }).select("id");
  if (ins.error) throw new Error(ins.error.message);
  return !!ins.data?.length;
}

/**
 * Exclusive fulfilment claim on a pending/failed order: sets the row's status column to "procesando"
 * (the payload keeps its own status). A claim older than 10 minutes counts as abandoned.
 */
export async function claimOrder(id: string): Promise<boolean> {
  if (!dbMode()) {
    const m = mem();
    const locks = ((m as unknown as { locks?: Set<string> }).locks ??= new Set());
    if (locks.has(id)) return false;
    locks.add(id);
    return true;
  }
  const stale = new Date(Date.now() - 10 * 60000).toISOString();
  const { data, error } = await createAdminClient()
    .from("commerce_records")
    .update({ status: "procesando", updated_at: new Date().toISOString() })
    .eq("kind", "order")
    .eq("id", id)
    .or(`status.in.(pendiente,fallido),and(status.eq.procesando,updated_at.lt.${stale})`)
    .select("id");
  if (error) throw new Error(error.message);
  return !!data?.length;
}

/** Drops the claim (after save() wrote the final status, or to retry after an error). */
export async function releaseOrder(id: string, status?: string) {
  if (!dbMode()) {
    (mem() as unknown as { locks?: Set<string> }).locks?.delete(id);
    return;
  }
  if (status) await createAdminClient().from("commerce_records").update({ status }).eq("kind", "order").eq("id", id).eq("status", "procesando");
}

const missingFn = (e: { code?: string } | null) => e?.code === "PGRST202"; // function not deployed yet

/** Reserves one use of a coupon if it has uses left (atomic in Postgres). */
export async function reserveCouponUse(id: string): Promise<boolean> {
  if (dbMode()) {
    const { data, error } = await createAdminClient().rpc("reserve_coupon_use", { p_id: id });
    if (!error) return data === true;
    if (!missingFn(error)) throw new Error(error.message);
  }
  const c = await getOne("coupon", id);
  if (!c || (c.maxUses != null && c.uses >= c.maxUses)) return false;
  await save("coupon", { ...c, uses: c.uses + 1 });
  return true;
}

/** Gives a reserved coupon use back (failed / expired payment). */
export async function releaseCouponUse(id: string) {
  if (dbMode()) {
    const { error } = await createAdminClient().rpc("release_coupon_use", { p_id: id });
    if (!error) return;
    if (!missingFn(error)) throw new Error(error.message);
  }
  const c = await getOne("coupon", id);
  if (c) await save("coupon", { ...c, uses: Math.max(0, c.uses - 1) });
}

/**
 * Merges fields into the stored order payload without touching the row's status column (which may hold an
 * active fulfilment claim, "procesando"). Re-reads the current payload, so a stale copy never overwrites it.
 */
export async function patchOrder(id: string, patch: Partial<Order>) {
  if (!dbMode()) {
    const cur = mem().order.get(id);
    if (cur) mem().order.set(id, { ...cur, ...patch });
    return;
  }
  const db = createAdminClient();
  for (let i = 0; i < 5; i++) {
    const { data, error } = await db.from("commerce_records").select("data, updated_at").eq("kind", "order").eq("id", id).maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return;
    const upd = await db
      .from("commerce_records")
      .update({ data: { ...(data.data as Order), ...patch } })
      .eq("kind", "order")
      .eq("id", id)
      .eq("updated_at", data.updated_at)
      .select("id");
    if (upd.error) throw new Error(upd.error.message);
    if (upd.data?.length) return;
  }
}

/** Counts one coupon use atomically (Postgres function), falling back to read-modify-write. */
export async function incrementCouponUse(id: string) {
  if (dbMode()) {
    const { error } = await createAdminClient().rpc("increment_coupon_use", { p_id: id });
    if (!error) return;
    if (error.code !== "PGRST202") throw new Error(error.message); // PGRST202: function not deployed yet
  }
  const c = await getOne("coupon", id);
  if (c) await save("coupon", { ...c, uses: c.uses + 1 });
}

async function getOne<K extends Kind>(kind: K, id: string): Promise<Rec[K] | undefined> {
  if (!dbMode()) return (mem()[kind] as Map<string, Rec[K]>).get(id);
  const { data } = await createAdminClient().from("commerce_records").select("data").eq("kind", kind).eq("id", id).maybeSingle();
  return data?.data as Rec[K] | undefined;
}

function merge<T>(seed: T[], over: T[], id: (x: T) => string) {
  const m = new Map(seed.map((x) => [id(x), x] as const));
  for (const o of over) m.set(id(o), o);
  return [...m.values()];
}

/** Reads treat an active voucher past its validity as expired, even before the daily cron persists it. */
export function withExpiry(v: Voucher, now = Date.now()): Voucher {
  return v.status === "activo" && new Date(v.expiresAt).getTime() < now ? { ...v, status: "caducado" } : v;
}

export async function allOrders(): Promise<Order[]> {
  return merge(seedO(), await overlay("order"), (o) => o.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function allVouchers(): Promise<Voucher[]> {
  const now = Date.now();
  return merge(seedV(), await overlay("voucher"), (v) => v.code)
    .map((v) => withExpiry(v, now))
    .sort((a, b) => b.purchasedAt.localeCompare(a.purchasedAt));
}

export async function getOrder(id: string): Promise<Order | undefined> {
  return (await getOne("order", id)) ?? seedO().find((o) => o.id === id);
}

export async function getVoucher(code: string): Promise<Voucher | undefined> {
  const v = (await getOne("voucher", code)) ?? seedV().find((x) => x.code === code);
  return v && withExpiry(v);
}

/** Raw voucher record, without the read-time expiry (for the cron that persists it). */
export const rawVouchers = async () => merge(seedV(), await overlay("voucher"), (v) => v.code);

export async function vouchersOfOrder(orderId: string): Promise<Voucher[]> {
  return (await allVouchers()).filter((v) => v.orderId === orderId);
}

/** True for orders placed through the real checkout (not demo seed data). */
export const isLiveOrder = (o: Order) => !!o.accessKey;

export async function findOrderBySession(sessionId: string): Promise<Order | undefined> {
  if (!dbMode()) return [...mem().order.values()].find((o) => o.stripeSessionId === sessionId);
  const { data } = await createAdminClient().from("commerce_records").select("data").eq("kind", "order").eq("ref", sessionId).maybeSingle();
  return data?.data as Order | undefined;
}

export const allCoupons = async () => (await overlay("coupon")).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const getCoupon = (id: string) => getOne("coupon", id);
export async function findCouponByCode(code: string): Promise<Coupon | undefined> {
  const c = code.trim().toUpperCase();
  if (!c) return undefined;
  return (await overlay("coupon")).find((x) => x.code === c);
}

/** Sequential invoice number per year: F2026-000001 (Postgres sequence with Supabase). */
export async function nextInvoiceNumber(at = new Date()): Promise<string> {
  let n: number;
  if (!dbMode()) n = ++mem().seq;
  else {
    const { data, error } = await createAdminClient().rpc("next_invoice_number");
    if (error) throw new Error(error.message);
    n = Number(data);
  }
  return `F${at.getUTCFullYear()}-${String(n).padStart(6, "0")}`;
}
