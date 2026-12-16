import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Lang } from "@/lib/i18n/config";
import type { Order, User } from "@/lib/types";

// Signed download links for the voucher/invoice PDFs in emails: whoever got the email can open them
// without an account. DOWNLOAD_SECRET (or EMAIL_UNSUB_SECRET) is used when set; otherwise the key is
// derived from SUPABASE_SERVICE_ROLE_KEY so every server instance signs the same way. Only a preview
// without any of these falls back to a per-process random key (links then die on restart).
const g = globalThis as unknown as { __vpDlSecret?: string };
const derived = (k: string) => createHmac("sha256", k).update("vengapass:download-links").digest("hex");
const SECRET = () =>
  process.env.DOWNLOAD_SECRET ||
  process.env.EMAIL_UNSUB_SECRET ||
  (process.env.SUPABASE_SERVICE_ROLE_KEY ? derived(process.env.SUPABASE_SERVICE_ROLE_KEY) : (g.__vpDlSecret ??= randomBytes(32).toString("hex")));

export const docToken = (kind: "bono" | "factura", id: string) => createHmac("sha256", SECRET()).update(`${kind}:${id}`).digest("base64url").slice(0, 32);

export function checkDocToken(kind: "bono" | "factura", id: string, token: string | null) {
  if (!token) return false;
  const a = Buffer.from(docToken(kind, id));
  const b = Buffer.from(token);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Owner of the order (by account or by the email it was bought with) or admin. */
export function canSeeOrder(order: Order, user: User | null) {
  if (!user) return false;
  if (user.role === "admin") return true;
  return order.customerId === user.id || (!!user.email && user.email.toLowerCase() === order.email.toLowerCase());
}

export const voucherPdfPath = (code: string, lang: Lang, signed = false) =>
  `/api/bonos/${encodeURIComponent(code)}/pdf?lang=${lang}${signed ? `&t=${docToken("bono", code)}` : ""}`;
export const invoicePdfPath = (orderId: string, lang: Lang, signed = false) =>
  `/api/facturas/${encodeURIComponent(orderId)}/pdf?lang=${lang}${signed ? `&t=${docToken("factura", orderId)}` : ""}`;

// Review link of a redeemed voucher (review-request email): /feedback?bono=CODE&e=EXPIRY&t=SIG.
// Signed with the voucher code and its expiry (unix seconds); single use because a voucher takes one review.
export const REVIEW_LINK_DAYS = 60;
export const reviewToken = (code: string, exp: number) => createHmac("sha256", SECRET()).update(`resena:${code}:${exp}`).digest("base64url").slice(0, 32);

export function checkReviewToken(code: string, exp: number, token: string | null | undefined): "ok" | "invalid" | "expired" {
  if (!code || !token || !Number.isFinite(exp)) return "invalid";
  const a = Buffer.from(reviewToken(code, exp));
  const b = Buffer.from(token);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return "invalid";
  return exp * 1000 < Date.now() ? "expired" : "ok";
}

/** Path of the review form for a voucher (localized by the caller with lp). */
export function reviewQuery(code: string, now = Date.now()) {
  const exp = Math.floor(now / 1000) + REVIEW_LINK_DAYS * 86400;
  return `bono=${encodeURIComponent(code)}&e=${exp}&t=${reviewToken(code, exp)}`;
}
