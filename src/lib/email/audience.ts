import "server-only";
import { categories, vendors, zones } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { CategorySlug } from "@/lib/types";

export interface Contact {
  email: string;
  name: string;
  kind: "negocio" | "cliente";
  /** negocio: business category (restaurantes, bebidas…) */
  category?: CategorySlug;
  zone?: string;
  business?: string;
  /** cliente: agreed to commercial email (LSSI art. 21). Businesses are B2B contacts. */
  marketing: boolean;
  lang: "es" | "en";
  demo?: boolean;
}

// Demo customers so the list can be tried. They use example.com addresses and are never sent to.
const DEMO_CUSTOMERS: [string, string, boolean, "es" | "en"][] = [
  ["Lucía García", "lucia.garcia@example.com", true, "es"],
  ["Hugo Pérez", "hugo.perez@example.com", true, "es"],
  ["Hannah Smith", "hannah.smith@example.com", true, "en"],
  ["Oliver Brown", "oliver.brown@example.com", false, "en"],
  ["Martina Díaz", "martina.diaz@example.com", true, "es"],
  ["Jonas Müller", "jonas.mueller@example.com", false, "en"],
  ["Nerea Martín", "nerea.martin@example.com", true, "es"],
  ["Chloe Wilson", "chloe.wilson@example.com", true, "en"],
];

function demoAudience(): Contact[] {
  const owners = new Map(users.filter((u) => u.role === "colaborador" && u.vendor).map((u) => [u.vendor!, u]));
  const biz: Contact[] = vendors
    .filter((v) => v.status !== "suspendido")
    .map((v) => {
      const owner = owners.get(v.slug);
      return {
        email: owner?.email ?? `hola@${v.slug}.example.com`,
        name: owner?.name ?? v.name,
        kind: "negocio" as const,
        category: v.category,
        zone: v.zone,
        business: v.name,
        marketing: true,
        lang: "es" as const,
        demo: !owner,
      };
    });
  const clients: Contact[] = [
    ...users.filter((u) => u.role === "cliente").map((u) => ({ email: u.email, name: u.name, kind: "cliente" as const, marketing: u.marketing ?? true, lang: "es" as const, demo: true })),
    ...DEMO_CUSTOMERS.map(([name, email, marketing, lang]) => ({ email, name, kind: "cliente" as const, marketing, lang, demo: true })),
  ];
  return [...biz, ...clients];
}

/** Everyone the admin can write to: business owners + customers (with their consent flag). */
export async function getAudience(): Promise<Contact[]> {
  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return demoAudience();
  const db = createAdminClient();
  const [{ data: profiles }, { data: authUsers }, { data: suppressed }] = await Promise.all([
    db.from("profiles").select("id, name, role, marketing_opt_in, vendors(name, category, zone)"),
    db.auth.admin.listUsers({ perPage: 1000 }),
    db.from("email_suppressions").select("email"),
  ]);
  const emailOf = new Map((authUsers?.users ?? []).map((u) => [u.id, u.email ?? ""]));
  const blocked = new Set((suppressed ?? []).map((s) => s.email.toLowerCase()));
  const out: Contact[] = [];
  for (const p of profiles ?? []) {
    const email = emailOf.get(p.id);
    if (!email || blocked.has(email.toLowerCase())) continue;
    const v = (Array.isArray(p.vendors) ? p.vendors[0] : p.vendors) as { name: string; category: CategorySlug; zone: string } | null;
    if (p.role === "colaborador" && v) out.push({ email, name: p.name ?? v.name, kind: "negocio", category: v.category, zone: v.zone, business: v.name, marketing: true, lang: "es" });
    else if (p.role === "cliente") out.push({ email, name: p.name ?? "", kind: "cliente", marketing: !!p.marketing_opt_in, lang: "es" });
  }
  return out;
}

/** Addresses that unsubscribed (never get commercial email, whatever list they come from). */
export async function suppressedEmails(): Promise<Set<string>> {
  if (!supabaseEnabled || !process.env.SUPABASE_SERVICE_ROLE_KEY) return new Set();
  const { data, error } = await createAdminClient().from("email_suppressions").select("email");
  if (error) throw new Error(error.message);
  return new Set((data ?? []).map((s) => s.email.toLowerCase()));
}

export const CATEGORY_LABEL = Object.fromEntries(categories.map((c) => [c.slug, c.name])) as Record<string, string>;
export const ZONE_LABEL = Object.fromEntries(zones.map((z) => [z.slug, z.name])) as Record<string, string>;
