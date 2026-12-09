import type { Application, Order, Payout, User, Voucher } from "../types";
import { offers, vendors } from "./catalog";

// Demo users – one per role. Password for all: "demo".
const G = globalThis as unknown as { __vpUsers?: User[] };
export const users: User[] = (G.__vpUsers ??= [
  { id: "u-owner", name: "Vengapass", email: "contact@vengapass.com", role: "admin", createdAt: "2025-09-01" }, // owner admin (src/lib/admins.ts)
  { id: "u-admin", name: "Laura Admin", email: "admin@vengapass.com", role: "admin", createdAt: "2025-09-01" },
  { id: "u-editor", name: "Marcos Editor", email: "contenido@vengapass.com", role: "editor", createdAt: "2026-01-15" },
  { id: "u-vendor", name: "Emiliano", email: "info@teidemotoexperience.com", role: "colaborador", vendor: "teide-moto-experience", createdAt: "2026-08-11" },
  { id: "u-staff", name: "Carla (recepción)", email: "recepcion@teidemotoexperience.com", role: "empleado", vendor: "teide-moto-experience", createdAt: "2026-08-20" },
  { id: "u-client", name: "Sofía Hernández", email: "sofia@example.com", role: "cliente", createdAt: "2026-06-03", city: "La Laguna" },
]);

// Deterministic pseudo-random generator so the demo data is stable between builds.
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const firstNames = ["Lucía", "Hugo", "Martina", "Pablo", "Emma", "Daniel", "Sara", "Jonas", "Hannah", "Oliver", "Chloe", "Marco", "Giulia", "Iker", "Nerea", "Tom", "Lena", "Álvaro", "Noa", "Finn"];
const lastNames = ["García", "Pérez", "Smith", "Müller", "Rossi", "Rodríguez", "Brown", "Schmidt", "Díaz", "Martín", "Wilson", "Fischer"];
const sources: Order["source"][] = ["seo", "seo", "seo", "google-ads", "google-ads", "meta-ads", "directo", "email"];

const published = offers.filter((o) => o.status === "publicada");
const r = rng(42);
const day = 86400000;
const now = new Date("2026-12-02T10:00:00Z").getTime();

export const orders: Order[] = [];
export const vouchers: Voucher[] = [];

const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
export function makeCode(rand: () => number = Math.random) {
  let c = "VP-";
  for (let i = 0; i < 8; i++) {
    if (i === 4) c += "-";
    c += CODE_CHARS[Math.floor(rand() * CODE_CHARS.length)];
  }
  return c;
}

for (let i = 0; i < 160; i++) {
  const offer = published[Math.floor(r() * published.length)];
  const isClient = i % 23 === 0;
  const name = isClient ? "Sofía Hernández" : `${firstNames[Math.floor(r() * firstNames.length)]} ${lastNames[Math.floor(r() * lastNames.length)]}`;
  const qty = r() > 0.8 ? 2 : 1;
  const created = new Date(now - Math.floor(r() * 120) * day - Math.floor(r() * day));
  const id = `VP${(10450 + i).toString()}`;
  const refunded = r() > 0.97;
  orders.push({
    id,
    customerId: isClient ? "u-client" : `c-${i}`,
    customerName: name,
    email: isClient ? "sofia@example.com" : `${name.split(" ")[0].toLowerCase()}${i}@example.com`,
    items: [{ offerId: offer.id, qty, price: offer.price }],
    total: offer.price * qty,
    status: refunded ? "reembolsado" : "pagado",
    createdAt: created.toISOString(),
    source: sources[Math.floor(r() * sources.length)],
  });
  for (let q = 0; q < qty; q++) {
    const expires = new Date(created.getTime() + offer.validityDays * day);
    const age = (now - created.getTime()) / day;
    let status: Voucher["status"] = "activo";
    let redeemedAt: string | undefined;
    if (refunded) status = "reembolsado";
    else if (age > 10 && r() > 0.35) {
      status = "canjeado";
      redeemedAt = new Date(created.getTime() + Math.floor(r() * Math.min(age, offer.validityDays)) * day).toISOString();
    } else if (expires.getTime() < now) status = "caducado";
    vouchers.push({
      code: makeCode(r),
      orderId: id,
      offerId: offer.id,
      customerId: isClient ? "u-client" : `c-${i}`,
      holder: name,
      status,
      purchasedAt: created.toISOString(),
      expiresAt: expires.toISOString(),
      redeemedAt,
      gift: r() > 0.85,
    });
  }
}
orders.sort((a, b) => b.createdAt.localeCompare(a.createdAt));

// A fixed active voucher for the vendor-redeem demo.
vouchers.unshift({
  code: "VP-TEID-E189",
  orderId: "VP10999",
  offerId: 7795,
  customerId: "u-client",
  holder: "Sofía Hernández",
  status: "activo",
  purchasedAt: "2026-11-28T12:00:00.000Z",
  expiresAt: "2027-02-26T12:00:00.000Z",
});

export const applications: Application[] = [
  { id: "app-1", firstName: "Nayra", lastName: "Afonso", company: "Café Tagoror", email: "hola@cafetagoror.es", phone: "600 111 222", sector: "dulces", city: "Puerto de la Cruz", instagram: "@cafetagoror", description: "Cafetería con repostería casera junto al Lago Martiánez.", status: "nueva", createdAt: "2026-11-30" },
  { id: "app-2", firstName: "Jens", lastName: "Becker", company: "Médano Kite School", email: "info@medanokite.com", phone: "600 333 444", sector: "experiencias", city: "El Médano", web: "https://medanokite.example", description: "Escuela de kitesurf con cursos para principiantes en inglés y alemán.", status: "nueva", createdAt: "2026-11-29" },
  { id: "app-3", firstName: "Yeray", lastName: "González", company: "Tasca El Puerto", email: "tasca@elpuerto.es", phone: "600 555 666", sector: "restaurantes", city: "Los Cristianos", description: "Pescado fresco y cocina canaria en el puerto.", status: "nueva", createdAt: "2026-11-27" },
  { id: "app-4", firstName: "Elena", lastName: "Rossi", company: "Studio Yoga Adeje", email: "elena@yogaadeje.com", phone: "600 777 888", sector: "bienestar", city: "Costa Adeje", description: "Clases de yoga al amanecer frente al mar.", status: "aprobada", createdAt: "2026-11-20" },
  { id: "app-5", firstName: "Iván", lastName: "Pérez", company: "Party Bus TF", email: "ivan@partybus.example", phone: "600 999 000", sector: "fiesta", city: "Santa Cruz", description: "Autobús de fiesta para despedidas.", status: "rechazada", createdAt: "2026-11-10" },
];

// Monthly payouts from redeemed vouchers.
export const payouts: Payout[] = (() => {
  const list: Payout[] = [];
  const months = ["2026-08", "2026-09", "2026-10", "2026-11"];
  for (const v of vendors) {
    for (const m of months) {
      const redeemed = vouchers.filter((x) => x.status === "canjeado" && x.redeemedAt?.startsWith(m) && offers.find((o) => o.id === x.offerId)?.vendor === v.slug);
      if (!redeemed.length) continue;
      const gross = redeemed.reduce((s, x) => s + (offers.find((o) => o.id === x.offerId)?.price ?? 0), 0);
      const commission = Math.round(gross * v.commission) / 100;
      list.push({
        id: `po-${v.slug}-${m}`,
        vendor: v.slug,
        period: m,
        gross,
        commission,
        net: gross - commission,
        vouchers: redeemed.length,
        status: m === "2026-11" ? "pendiente" : "pagado",
        paidAt: m === "2026-11" ? undefined : `${m}-28`,
      });
    }
  }
  return list.sort((a, b) => b.period.localeCompare(a.period));
})();
