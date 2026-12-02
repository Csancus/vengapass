import "server-only";
import { randomBytes } from "node:crypto";
import { orders as seedOrders, vouchers as seedVouchers } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Coupon, Order, Voucher } from "@/lib/types";

// Runtime commerce records: orders placed through the checkout, issued vouchers, coupons.
// They are an overlay on the demo seed (src/lib/data/ops.ts): a record with the same id wins.
// With Supabase they live in `commerce_records` (jsonb payload, like partner_records);
// in the preview they live in server memory.

type Kind = "order" | "voucher" | "coupon";
type Rec = { order: Order; voucher: Voucher; coupon: Coupon };
const idOf = { order: (r: Order) => r.id, voucher: (r: Voucher) => r.code, coupon: (r: Coupon) => r.id } as const;
const refOf = { order: (r: Order) => r.stripeSessionId ?? null, voucher: (r: Voucher) => r.orderId, coupon: (r: Coupon) => r.code } as const;
const statusOf = { order: (r: Order) => r.status, voucher: (r: Voucher) => r.status, coupon: (r: Coupon) => (r.active ? "activo" : "inactivo") } as const;

const g = globalThis as unknown as { __vpCommerce?: { [K in Kind]: Map<string, Rec[K]> } & { seq: number } };
const mem = () => (g.__vpCommerce ??= { order: new Map(), voucher: new Map(), coupon: new Map(), seq: 0 });
const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export const newKey = () => randomBytes(18).toString("base64url");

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
  return merge(seedOrders, await overlay("order"), (o) => o.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function allVouchers(): Promise<Voucher[]> {
  const now = Date.now();
  return merge(seedVouchers, await overlay("voucher"), (v) => v.code)
    .map((v) => withExpiry(v, now))
    .sort((a, b) => b.purchasedAt.localeCompare(a.purchasedAt));
}

export async function getOrder(id: string): Promise<Order | undefined> {
  return (await getOne("order", id)) ?? seedOrders.find((o) => o.id === id);
}

export async function getVoucher(code: string): Promise<Voucher | undefined> {
  const v = (await getOne("voucher", code)) ?? seedVouchers.find((x) => x.code === code);
  return v && withExpiry(v);
}

/** Raw voucher record, without the read-time expiry (for the cron that persists it). */
export const rawVouchers = async () => merge(seedVouchers, await overlay("voucher"), (v) => v.code);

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
