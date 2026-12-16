/**
 * What the voucher QR encodes: a link to the partner's "Validar bonos" page with the code filled in.
 * Any phone camera (iPhone Camera app included) opens it; the in-panel scanner reads the code back out.
 */
const BASE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://vengapass.com").replace(/\/$/, "");
export const redeemUrl = (code: string) => `${BASE}/panel/canjear?c=${encodeURIComponent(code)}`;

/** Voucher code from a scanned QR: the redeem link (new vouchers) or the bare code (older PDFs). */
export function codeFromScan(raw: string) {
  const m = /[?&]c=([^&#\s]+)/.exec(raw);
  return m ? decodeURIComponent(m[1]) : raw;
}
