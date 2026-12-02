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
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  vendor?: string;
  createdAt: string;
  city?: string;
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
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  email: string;
  items: { offerId: number; qty: number; price: number }[];
  total: number;
  status: "pagado" | "reembolsado" | "pendiente";
  createdAt: string;
  source: "seo" | "google-ads" | "meta-ads" | "directo" | "email";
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
  description: string;
  intro: string;
  filter?: { categories?: CategorySlug[]; tags?: string[]; zones?: string[] };
  blocks: { title: string; body: string }[];
  faq: { q: string; a: string }[];
  keyword: string;
}
