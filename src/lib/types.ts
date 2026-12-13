import type { Lang } from "./i18n/config";

export type Role = "admin" | "editor" | "colaborador" | "empleado" | "cliente";

export type CategorySlug = "restaurantes" | "bebidas" | "dulces" | "experiencias" | "bienestar" | "fiesta";

export interface Category {
  slug: CategorySlug;
  label: string; // menu label (GASTRO, BEBIDAS…)
  name: string; // readable name
  seoTitle: string;
  h1: string;
  intro: string;
  emoji: string;
  color: string; // tailwind gradient classes
  image: string;
}

export interface Zone {
  slug: string;
  name: string;
  area: "Sur" | "Norte" | "Metropolitana" | "Interior";
  intro: string;
  highlights: string[];
  image: string;
}

export interface Vendor {
  slug: string;
  name: string;
  category: CategorySlug;
  zone: string;
  address: string;
  phone: string;
  web?: string;
  instagram?: string;
  facebook?: string;
  description: string;
  rating: number;
  reviews: number;
  /** baja = exit requested (contract clause 9): offers off, no new sales, sold vouchers still redeemable; cerrado = settled and closed. */
  status: "activo" | "pendiente" | "suspendido" | "baja" | "cerrado";
  commission: number; // %
  joined: string;
  languages: string[];
  hours: string;
  demo?: boolean;
}

export interface OfferSection {
  title: string;
  body?: string;
  list?: string[];
}

export interface Offer {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  vendor: string;
  category: CategorySlug;
  zones: string[];
  images: string[];
  price: number;
  originalPrice: number;
  validityDays: number;
  duration?: string;
  summary: string;
  sections: OfferSection[];
  conditions: string[];
  tags: string[]; // pareja, ninos, lluvia, noche, regalo, residentes
  sold: number;
  rating: number;
  reviews: number;
  stock?: number;
  /** archivada = hidden everywhere; sold vouchers stay valid and redeemable. */
  status: "publicada" | "pendiente" | "pausada" | "borrador" | "archivada";
  featured?: boolean;
  demo?: boolean;
  createdAt: string;
  /** Scheduled publication (YYYY-MM-DD, Canary time). Before this day the offer is not shown or sold. */
  publishAt?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  vendor?: string;
  createdAt: string;
  city?: string;
  /** Agreed to commercial email (profiles.marketing_opt_in). */
  marketing?: boolean;
  /** Set while an admin views a partner's panel as that partner ("Ver su panel"): the admin's email. */
  impersonating?: string;
}

export type VoucherStatus = "activo" | "canjeado" | "caducado" | "reembolsado";

export interface Voucher {
  code: string;
  orderId: string;
  offerId: number;
  customerId: string;
  holder: string;
  status: VoucherStatus;
  purchasedAt: string;
  expiresAt: string;
  redeemedAt?: string;
  gift?: boolean;
  /** Amount actually paid for this voucher (price minus its share of a coupon). Payout gross uses this. */
  paid?: number;
  /** Who marked it redeemed, and why ("no-show" = contract clause 4, set by staff). */
  redeemedBy?: string;
  redeemReason?: "no-show";
  redeemReference?: string;
  /** Expiry reminder email sent (once, 14 days before). */
  reminderSentAt?: string;
  /** Review-request email handled (once, the day after redemption), and why it was not sent if skipped. */
  reviewRequestedAt?: string;
  reviewRequestSkipped?: "suppressed" | "reviewed";
  /** Order refunded by an admin (status reembolsado: no longer redeemable). */
  refundedAt?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  email: string;
  items: { offerId: number; qty: number; price: number }[];
  total: number;
  status: "pagado" | "reembolsado" | "pendiente" | "fallido";
  createdAt: string;
  source: "seo" | "google-ads" | "meta-ads" | "directo" | "email";
  /** Checkout extras (orders placed through the real checkout). */
  subtotal?: number;
  discount?: number;
  coupon?: string;
  invoiceNumber?: string;
  paidAt?: string;
  failedAt?: string;
  stripeSessionId?: string;
  stripePaymentIntent?: string;
  /** Refund (Admin › Pedidos): who, when, why, and the Stripe refund id if the payment went through Stripe. */
  refundedAt?: string;
  refundedBy?: string;
  refundReason?: string;
  stripeRefundId?: string;
  /** Real Stripe fee of this payment in € (from its balance transaction). Missing = estimated (payouts.ts). */
  stripeFee?: number;
  /** Stock / coupon use reserved at checkout (released if the payment fails); the fulfilment doesn't count them again. */
  stockReserved?: boolean;
  couponReserved?: boolean;
  accessKey?: string; // lets the buyer open the confirmation page / PDFs without an account
  lang?: Lang;
  phone?: string;
  nif?: string;
  gift?: boolean;
  giftName?: string;
  giftMessage?: string;
  marketing?: boolean;
}

export interface Coupon {
  id: string;
  code: string; // upper case
  kind: "percent" | "fixed";
  value: number; // % or €
  minAmount?: number;
  validFrom?: string; // YYYY-MM-DD
  validTo?: string; // YYYY-MM-DD (inclusive)
  maxUses?: number;
  uses: number;
  /** Only offers of this business. Partner coupons always carry their own vendor. */
  vendor?: string;
  category?: CategorySlug;
  active: boolean;
  owner: "admin" | "partner";
  createdBy: string;
  createdAt: string;
}

export interface Application {
  id: string;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  sector: CategorySlug;
  city: string;
  web?: string;
  instagram?: string;
  description: string;
  status: "nueva" | "aprobada" | "rechazada";
  createdAt: string;
}

export interface Payout {
  id: string;
  vendor: string;
  period: string;
  gross: number;
  /** Stripe processing fees, deducted before the commission split (contract clause 5). */
  stripeFee?: number;
  /** Commission on (gross - stripeFee). */
  commission: number;
  net: number;
  vouchers: number;
  /** retenido = on hold by admin (dispute, chargeback, fraud check; contract clause 5). */
  status: "pendiente" | "pagado" | "retenido";
  paidAt?: string;
  holdReason?: string;
}

export interface Landing {
  slug: string;
  kind: "intento" | "regalo" | "negocio";
  title: string; // <title>
  h1: string;
  /** First H2: repeats the landing's keyword next to the H1 in a natural variant. */
  h2: string;
  description: string;
  intro: string;
  filter?: {
    categories?: CategorySlug[];
    tags?: string[];
    zones?: string[];
    /** Thin offer sets: offers of this filter are appended (after the matches) while there are fewer than MIN_OFFERS_INDEX. */
    fallback?: { categories?: CategorySlug[]; tags?: string[] };
  };
  /** Spanish slugs of the landings listed first under "More ideas" (then same-kind landings fill up the block). */
  related?: string[];
  /** Block bodies may contain [keyword links](/canonical/spanish/path): localised, plain text when not indexable. */
  blocks: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  keyword: string;
}
