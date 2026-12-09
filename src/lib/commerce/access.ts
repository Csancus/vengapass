import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import type { Lang } from "@/lib/i18n/config";
import type { Order, User } from "@/lib/types";

// Signed download links for the voucher/invoice PDFs in emails: whoever got the email can open them
// without an account. Set DOWNLOAD_SECRET in production (otherwise links stop working after a restart).
const g = globalThis as unknown as { __vpDlSecret?: string };
const SECRET = () => process.env.DOWNLOAD_SECRET || process.env.EMAIL_UNSUB_SECRET || (g.__vpDlSecret ??= randomBytes(32).toString("hex"));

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
