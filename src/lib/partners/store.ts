import "server-only";
import type { Lang } from "@/lib/i18n/config";
import { randomBytes } from "node:crypto";
import { applications as seedApps } from "@/lib/data/ops";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { CategorySlug } from "@/lib/types";

// Records of the partner lifecycle: application → approval → signed contract → offers → feedback.
// With Supabase they live in `partner_records` (one row per record, payload in jsonb);
// in the preview they live in server memory, so the whole flow can be clicked through.

export type AppStatus = "nueva" | "aprobada" | "firmada" | "rechazada";

export interface SignedContract {
  version: string;
  textHash: string; // sha256 of the exact text shown and signed
  text: string; // the signed text itself (evidence)
  legalName: string;
  taxId: string;
  fiscalAddress: string;
  iban: string;
  signerName: string;
  signerId: string;
  signature: string; // PNG data URL ("" for contracts accepted on the old WordPress form: see consent)
  /** Contracts migrated from the old WordPress: the accepted checkbox text (there was no drawn signature). */
  consent?: string;
  /** Where the contract was signed when it was not on this site, e.g. "wordpress". */
  source?: string;
  /** The original signed PDF (private storage bucket "contracts"), served instead of a generated one. */
  pdfPath?: string;
  pdfHash?: string; // sha256 of that file
  ip: string;
  userAgent: string;
  signedAt: string;
}

export interface PartnerApplication {
  id: string;
  createdAt: string;
  status: AppStatus;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  sector: CategorySlug;
  address?: string;
  city: string;
  state?: string;
  zip?: string;
  country?: string;
  web?: string;
  instagram?: string;
  facebook?: string;
  description: string;
  lang: Lang;
  token?: string; // contract link token, set on approval
  /** When the current token was issued; links expire CONTRACT_LINK_TTL_DAYS later. Falls back to approvedAt. */
  tokenIssuedAt?: string;
  approvedAt?: string;
  rejectedAt?: string;
  contract?: SignedContract;
  vendorSlug?: string;
  /** IBAN added later from Panel > Pagos (the contract allows signing without it). */
  payoutIban?: string;
  /** Negotiated commission in % (contract clause 5). Undefined = DEFAULT_COMMISSION. Locked once signed. */
  commission?: number;
}

export type OfferStatus = "pendiente" | "publicada" | "rechazada" | "pausada";
export interface OfferSubmission {
  id: string;
  createdAt: string;
  status: OfferStatus;
  vendorSlug: string;
  vendorName: string;
  ownerEmail: string;
  title: string;
  summary: string;
  price: number;
  originalPrice: number;
  validityDays: number;
  category: CategorySlug;
  zone: string;
  /** Cover photo (= images[0]); kept for older records. */
  image: string;
  /** Gallery, up to 10 photo links; the first one is the cover. */
  images?: string[];
  /** Scheduled publication day (YYYY-MM-DD, Canary time). Empty = as soon as it is approved. */
  publishAt?: string;
  includes: string[];
  conditions: string[];
  days: string[];
  stock?: number;
  note?: string; // admin note when asking for changes / rejecting
  publishedSlug?: string;
  /** Set when this is an edit of a live offer: the live offer stays unchanged until staff approves. */
  revisionOf?: number;
  /** Snapshot of the live offer's fields when the edit was sent (for the admin diff). */
  previous?: OfferFields;
  /** Set when a rejected submission was fixed and sent again (rechazada → pendiente). */
  resubmittedAt?: string;
  reviewedAt?: string;
}

/** The fields a partner edits in the offer editor (compared in the admin diff). */
export type OfferFields = Pick<OfferSubmission, "title" | "summary" | "price" | "originalPrice" | "validityDays" | "category" | "zone" | "image" | "images" | "publishAt" | "includes" | "conditions" | "days" | "stock">;

export interface Feedback {
  id: string;
  createdAt: string;
  status: "nueva" | "publicada" | "oculta";
  vendorSlug: string;
  orderId?: string;
  rating: number;
  comment: string;
  name: string;
  email: string;
  lang: Lang;
}

/** Audit trail entry (src/lib/activity.ts). status = action, so it can be filtered in SQL too. */
export interface ActivityEntry {
  id: string;
  createdAt: string;
  status: string;
  actor: string; // email, or "sistema"
  actorName?: string;
  actorRole?: string;
  action: string;
  target: string;
  details?: string;
}

/** Admin state of a monthly payout (the amounts are computed from redeemed vouchers). id = payout id. */
export interface PayoutState {
  id: string;
  createdAt: string;
  status: "pendiente" | "retenido" | "pagado";
  vendorSlug: string;
  holdReason?: string;
  heldAt?: string;
  heldBy?: string;
  releasedAt?: string;
  paidAt?: string;
}

/** Report of pending obligations at exit (contract clause 9). */
export interface ExitReport {
  activeVouchers: number;
  activeValue: number;
  activeOrders: string[]; // order ids of sold, not yet redeemed vouchers
  lastExpiry?: string;
  pendingPayouts: { id: string; period: string; net: number; status: string }[];
  unsettledRedeemed: number; // redeemed after the last liquidated period
  unsettledNet: number;
  generatedAt: string;
}

/** Partner exit (contract clause 9): baja → cerrado (after settlement) or reactivada. */
export interface PartnerExit {
  id: string;
  createdAt: string;
  status: "baja" | "cerrado" | "reactivada";
  vendorSlug: string;
  vendorName: string;
  requestedBy: "partner" | "admin";
  requestedByEmail: string;
  reason?: string;
  report: ExitReport;
  pausedOffers: number[];
  closedAt?: string;
  reactivatedAt?: string;
}

type Kind = "application" | "offer" | "feedback" | "activity" | "payout" | "exit";
type Rec = { application: PartnerApplication; offer: OfferSubmission; feedback: Feedback; activity: ActivityEntry; payout: PayoutState; exit: PartnerExit };

const g = globalThis as unknown as { __vpStore?: { [K in Kind]: Rec[K][] } };
function mem() {
  if (!g.__vpStore) {
    g.__vpStore = {
      application: seedApps.map((a) =>
        // Demo: the approved application's contract link has expired ("Enlace caducado" + "Reenviar enlace").
        a.status === "aprobada"
          ? { ...a, lang: "es" as const, status: a.status as AppStatus, token: `demo-enlace-caducado-${a.id}`, approvedAt: "2026-11-01T10:00:00.000Z", tokenIssuedAt: "2026-11-01T10:00:00.000Z" }
          : { ...a, lang: "es" as const, status: a.status as AppStatus },
      ),
      offer: [],
      feedback: [],
      activity: [],
      payout: [],
      exit: [],
    };
  }
  // A store created by an older build in the same process (dev reload) may lack newer kinds.
  for (const k of ["activity", "payout", "exit"] as const) g.__vpStore[k] ??= [];
  return g.__vpStore;
}
const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export const newId = (p: string) => `${p}-${Date.now().toString(36)}${randomBytes(3).toString("hex")}`;
export const newToken = () => randomBytes(24).toString("base64url");

export async function list<K extends Kind>(kind: K): Promise<Rec[K][]> {
  if (!dbMode()) return [...(mem()[kind] as Rec[K][])].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const { data } = await createAdminClient().from("partner_records").select("data").eq("kind", kind).order("created_at", { ascending: false });
  return (data ?? []).map((r) => r.data as Rec[K]);
}

export async function get<K extends Kind>(kind: K, id: string): Promise<Rec[K] | undefined> {
  if (!dbMode()) return (mem()[kind] as Rec[K][]).find((r) => r.id === id);
  const { data } = await createAdminClient().from("partner_records").select("data").eq("kind", kind).eq("id", id).maybeSingle();
  return data?.data as Rec[K] | undefined;
}

export async function findApplicationByToken(token: string) {
  if (!token || token.length < 20) return undefined;
  if (!dbMode()) return mem().application.find((a) => a.token === token);
  const { data } = await createAdminClient().from("partner_records").select("data").eq("kind", "application").eq("token", token).maybeSingle();
  return data?.data as PartnerApplication | undefined;
}

export async function insert<K extends Kind>(kind: K, rec: Rec[K]) {
  if (!dbMode()) {
    (mem()[kind] as Rec[K][]).unshift(rec);
    return rec;
  }
  const { error } = await createAdminClient()
    .from("partner_records")
    .insert({ id: rec.id, kind, status: rec.status, token: "token" in rec ? (rec.token ?? null) : null, data: rec, created_at: rec.createdAt });
  if (error) throw new Error(error.message);
  return rec;
}

/** Insert or replace a record by id. */
export async function put<K extends Kind>(kind: K, rec: Rec[K]) {
  return (await get(kind, rec.id)) ? update(kind, rec.id, rec) : insert(kind, rec);
}

export async function update<K extends Kind>(kind: K, id: string, patch: Partial<Rec[K]>): Promise<Rec[K] | undefined> {
  const cur = await get(kind, id);
  if (!cur) return undefined;
  const next = { ...cur, ...patch } as Rec[K];
  if (!dbMode()) {
    const arr = mem()[kind] as Rec[K][];
    arr[arr.findIndex((r) => r.id === id)] = next;
    return next;
  }
  const { error } = await createAdminClient()
    .from("partner_records")
    .update({ status: next.status, token: "token" in next ? (next.token ?? null) : null, data: next })
    .eq("id", id);
  if (error) throw new Error(error.message);
  return next;
}
