import { SITE } from "@/lib/queries";

// Seller data printed on invoices. Unknown fields stay "[Pendiente]" until the client confirms them
// (set them with env vars; never invent tax IDs).
export const SELLER = {
  name: process.env.INVOICE_SELLER_NAME || "[Pendiente]",
  taxId: process.env.INVOICE_SELLER_TAX_ID || "[Pendiente]",
  address: process.env.INVOICE_SELLER_ADDRESS || "[Pendiente]",
  brand: SITE.name.toUpperCase(),
  email: SITE.email,
  web: SITE.url.replace(/^https?:\/\//, ""),
  /** IGIC rate shown on the invoice note, e.g. "7". Empty = "[Pendiente]". */
  igicRate: process.env.INVOICE_IGIC_RATE || "",
};
