"use server";

import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { offers } from "@/lib/data/catalog";
import { users } from "@/lib/data/ops";
import { logActivity } from "@/lib/activity";
import { eur } from "@/lib/format";
import { notify, notifyAdmin } from "@/lib/email/notify";
import { exitReport, findVendor, partnerContact, payoutsWithState, setOfferLiveStatus, setVendorStatus } from "@/lib/partners/lifecycle";
import { get, insert, newId, put, update, type ExitReport, type PartnerExit, type PayoutState } from "@/lib/partners/store";
import { SITE } from "@/lib/queries";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { Role, User } from "@/lib/types";
import type { FormState } from "./partners";
import { pickLang } from "@/lib/i18n/config";
import { isOwnerAdmin } from "@/lib/admins";

async function requireRoleIn(roles: string[]) {
  const u = await getUser();
  if (!u || !roles.includes(u.role)) throw new Error("forbidden");
  return u;
}
const requireAdmin = () => requireRoleIn(["admin"]);
const clip = (t: string, n = 1000) => t.trim().slice(0, n);

type Mail = { subject: string; heading: string; body: string; ctaLabel?: string };
async function mailPartner(vendorSlug: string, m: { es: Mail; en: Mail }, ctaPath?: string) {
  const c = await partnerContact(vendorSlug);
  if (!c) return;
  // Partner mails exist in ES/EN (Spanish-only dashboard); other languages get English.
  await notify(c.email, "negocios", { lang: c.lang, ...pickLang(m, c.lang), ctaUrl: ctaPath ? `${SITE.url}${ctaPath}` : undefined }, c.name);
}

// ---------------------------------------------------------------- partner exit (contract clause 9)

function reportText(r: ExitReport, en: boolean) {
  const d = (iso: string) => new Date(iso).toLocaleDateString(en ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric" });
  const pend = r.pendingPayouts.reduce((s, p) => s + p.net, 0);
  const held = r.pendingPayouts.filter((p) => p.status === "retenido");
  return en
    ? [
        "PENDING OBLIGATIONS REPORT",
        `• Vouchers sold and not yet redeemed: ${r.activeVouchers} (${eur(r.activeValue)})${r.lastExpiry ? `, the last one expires on ${d(r.lastExpiry)}` : ""}.${r.activeOrders.length ? ` Orders: ${r.activeOrders.slice(0, 30).join(", ")}${r.activeOrders.length > 30 ? "…" : ""}` : ""}`,
        `• Payouts pending: ${r.pendingPayouts.length} (${eur(pend)})${held.length ? `, of which ${held.length} on hold` : ""}.`,
        `• Redeemed vouchers not yet settled: ${r.unsettledRedeemed} (approx. ${eur(r.unsettledNet)} net).`,
        "",
        "You must still honour the vouchers already sold until they expire and validate each code in your dashboard (or send us the code) when the customer uses it: without the code the redemption cannot be validated or paid. Pending payouts are paid the following month, by the 15th at the latest.",
      ].join("\n")
    : [
        "INFORME DE OBLIGACIONES PENDIENTES",
        `• Bonos vendidos sin canjear: ${r.activeVouchers} (${eur(r.activeValue)})${r.lastExpiry ? `; el último caduca el ${d(r.lastExpiry)}` : ""}.${r.activeOrders.length ? ` Pedidos: ${r.activeOrders.slice(0, 30).join(", ")}${r.activeOrders.length > 30 ? "…" : ""}` : ""}`,
        `• Liquidaciones pendientes: ${r.pendingPayouts.length} (${eur(pend)})${held.length ? `, ${held.length} de ellas retenidas` : ""}.`,
        `• Bonos canjeados pendientes de liquidar: ${r.unsettledRedeemed} (aprox. ${eur(r.unsettledNet)} netos).`,
        "",
        "Debes seguir prestando el servicio de los bonos ya vendidos hasta su caducidad y validar cada código en tu panel (o enviarnos el código) cuando el cliente lo use: sin el código no se puede validar el consumo ni pagar la liquidación. Los pagos pendientes se abonan el mes siguiente, como máximo el día 15.",
      ].join("\n");
}

/** Puts a business in baja: offers unpublished, no new sales or offers, sold vouchers still redeemable. */
async function startExit(vendorSlug: string, by: User, requestedBy: "partner" | "admin", reason: string): Promise<FormState> {
  const v = findVendor(vendorSlug);
  if (!v) return { status: "error", message: "Negocio no encontrado." };
  if (v.status === "baja" || v.status === "cerrado") return { status: "error", message: "El negocio ya está dado de baja." };
  const live = offers.filter((o) => o.vendor === v.slug && o.status === "publicada");
  for (const o of live) await setOfferLiveStatus(o, "pausada");
  await setVendorStatus(v, "baja");
  const report = await exitReport(v.slug);
  const exit: PartnerExit = {
    id: newId("baja"), createdAt: new Date().toISOString(), status: "baja", vendorSlug: v.slug, vendorName: v.name,
    requestedBy, requestedByEmail: by.email, reason: clip(reason) || undefined, report, pausedOffers: live.map((o) => o.id),
  };
  await insert("exit", exit);
  await logActivity(by, "baja.solicitar", `Negocio ${v.name} (${v.slug})`, { por: requestedBy, motivo: exit.reason, ofertasPausadas: live.length, bonosSinCanjear: report.activeVouchers });
  await mailPartner(v.slug, {
    es: {
      subject: `Baja de ${v.name} en VENGA!PASS`,
      heading: "Hemos tramitado la baja de tu negocio",
      body: `Hola {{nombre}},\n\n${requestedBy === "partner" ? "Hemos recibido tu solicitud de baja" : "VENGA!PASS ha iniciado la baja de tu negocio"} (cláusula 9 del contrato). Desde hoy tus ofertas ya no se ven ni se venden en la web. Tu acceso al panel sigue activo para validar bonos y consultar pagos.${exit.reason ? `\n\nMotivo: ${exit.reason}` : ""}\n\n${reportText(report, false)}\n\nCuando todo esté liquidado cerraremos la cuenta. Si quieres volver, escríbenos a info@vengapass.com.`,
      ctaLabel: "Ir a mi panel",
    },
    en: {
      subject: `${v.name} leaving VENGA!PASS`,
      heading: "We have processed your business's deactivation",
      body: `Hi {{nombre}},\n\n${requestedBy === "partner" ? "We have received your deactivation request" : "VENGA!PASS has started the deactivation of your business"} (clause 9 of the agreement). From today your offers are no longer shown or sold on the site. Your dashboard stays available to validate vouchers and check payouts.${exit.reason ? `\n\nReason: ${exit.reason}` : ""}\n\n${reportText(report, true)}\n\nOnce everything is settled we will close the account. If you want to come back, write to info@vengapass.com.`,
      ctaLabel: "Go to my dashboard",
    },
  }, "/panel");
  await notifyAdmin(
    `Baja de negocio: ${v.name}`,
    `${requestedBy === "partner" ? `${by.name} (${by.email}) ha solicitado la baja desde el panel.` : `${by.name} ha iniciado la baja.`}${exit.reason ? `\n\nMotivo: ${exit.reason}` : ""}\n\nOfertas despublicadas: ${live.length}.\n\n${reportText(report, false)}`,
    "Ver la baja",
    `${SITE.url}/admin/negocios`,
  );
  revalidatePath("/panel", "layout");
  revalidatePath("/admin/negocios");
  revalidatePath("/[lang]", "layout");
  return { status: "ok", message: requestedBy === "partner" ? "Baja solicitada. Te hemos enviado el informe por email." : `Baja iniciada para ${v.name}. Negocio y administración avisados.` };
}

export async function requestExit(_p: FormState, fd: FormData): Promise<FormState> {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return { status: "error", message: "Solo el titular del negocio puede solicitar la baja." };
  if (fd.get("confirm") !== "on") return { status: "error", field: "confirm", message: "Confirma que entiendes las obligaciones pendientes." };
  return startExit(u.vendor, u, "partner", String(fd.get("reason") ?? ""));
}

export async function adminStartExit(vendorSlug: string, reason: string): Promise<FormState> {
  const me = await requireAdmin();
  return startExit(vendorSlug, me, "admin", reason);
}

/** Closes the account after settlement: needs no pending or held payouts. */
export async function closeExit(exitId: string, note: string): Promise<FormState> {
  const me = await requireAdmin();
  const e = await get("exit", exitId);
  if (!e || e.status !== "baja") return { status: "error", message: "Esta baja ya no está abierta." };
  const v = findVendor(e.vendorSlug);
  const report = await exitReport(e.vendorSlug);
  if (report.pendingPayouts.length) return { status: "error", message: `Antes de cerrar, liquida o resuelve ${report.pendingPayouts.length} pago(s) pendiente(s) o retenido(s) en Pagos.` };
  if (v) await setVendorStatus(v, "cerrado");
  await update("exit", e.id, { status: "cerrado", closedAt: new Date().toISOString(), report });
  await logActivity(me, "baja.cerrar", `Negocio ${e.vendorName} (${e.vendorSlug})`, clip(note) || `Bonos sin canjear al cierre: ${report.activeVouchers}`);
  await mailPartner(e.vendorSlug, {
    es: { subject: `Cuenta cerrada: ${e.vendorName}`, heading: "Hemos cerrado tu cuenta", body: `Hola {{nombre}},\n\nTodas las liquidaciones de ${e.vendorName} están cerradas y hemos dado por terminada la colaboración.${clip(note) ? `\n\n${clip(note)}` : ""}${report.activeVouchers ? `\n\nRecuerda: quedan ${report.activeVouchers} bonos vendidos sin canjear. Tienes que seguir aceptándolos hasta que caduquen y enviarnos el código de cada uno.` : ""}\n\nGracias por haber formado parte de VENGA!PASS.` },
    en: { subject: `Account closed: ${e.vendorName}`, heading: "We have closed your account", body: `Hi {{nombre}},\n\nAll payouts for ${e.vendorName} are settled and the partnership has ended.${clip(note) ? `\n\n${clip(note)}` : ""}${report.activeVouchers ? `\n\nPlease remember: ${report.activeVouchers} sold vouchers are not yet redeemed. You must keep accepting them until they expire and send us each code.` : ""}\n\nThank you for having been part of VENGA!PASS.` },
  });
  revalidatePath("/admin/negocios");
  revalidatePath("/panel", "layout");
  return { status: "ok", message: `Cuenta de ${e.vendorName} cerrada.` };
}

/** Back from baja (or cerrado) to activo. Offers stay paused: the business reactivates them itself. */
export async function reactivateVendor(exitId: string, note: string): Promise<FormState> {
  const me = await requireAdmin();
  const e = await get("exit", exitId);
  if (!e || e.status === "reactivada") return { status: "error", message: "Esta baja ya se ha resuelto." };
  const v = findVendor(e.vendorSlug);
  if (!v) return { status: "error", message: "Negocio no encontrado." };
  await setVendorStatus(v, "activo");
  await update("exit", e.id, { status: "reactivada", reactivatedAt: new Date().toISOString() });
  await logActivity(me, "baja.reactivar", `Negocio ${v.name} (${v.slug})`, clip(note) || undefined);
  await mailPartner(v.slug, {
    es: { subject: `${v.name} vuelve a estar activo en VENGA!PASS`, heading: "¡Tu negocio vuelve a estar activo!", body: `Hola {{nombre}},\n\nHemos reactivado ${v.name}. Tus ofertas siguen pausadas: actívalas desde Mis ofertas cuando quieras volver a vender.${clip(note) ? `\n\n${clip(note)}` : ""}`, ctaLabel: "Ir a mis ofertas" },
    en: { subject: `${v.name} is active again on VENGA!PASS`, heading: "Your business is active again!", body: `Hi {{nombre}},\n\nWe have reactivated ${v.name}. Your offers are still paused: switch them on from My offers when you want to sell again.${clip(note) ? `\n\n${clip(note)}` : ""}`, ctaLabel: "Go to my offers" },
  }, "/panel/ofertas");
  revalidatePath("/admin/negocios");
  revalidatePath("/panel", "layout");
  revalidatePath("/[lang]", "layout");
  return { status: "ok", message: `${v.name} reactivado. Sus ofertas siguen pausadas.` };
}

// ---------------------------------------------------------------- payouts: hold / release / paid (contract clause 5)

async function payoutWithState(id: string) {
  return (await payoutsWithState()).find((p) => p.id === id);
}
async function savePayoutState(id: string, vendorSlug: string, patch: Partial<PayoutState>) {
  const cur = await get("payout", id);
  await put("payout", { ...(cur ?? { id, createdAt: new Date().toISOString(), vendorSlug, status: "pendiente" as const }), ...patch });
}

export async function holdPayout(id: string, reason: string): Promise<FormState> {
  const me = await requireAdmin();
  const p = await payoutWithState(id);
  if (!p || p.status !== "pendiente") return { status: "error", message: "Solo se puede retener un pago pendiente." };
  const why = clip(reason, 500);
  if (why.length < 4) return { status: "error", message: "Indica el motivo de la retención (disputa, contracargo, revisión antifraude…)." };
  await savePayoutState(id, p.vendor, { status: "retenido", holdReason: why, heldAt: new Date().toISOString(), heldBy: me.email });
  await logActivity(me, "pago.retener", `Liquidación ${p.period} de ${findVendor(p.vendor)?.name ?? p.vendor} (${p.id})`, `${eur(p.net)} · ${why}`);
  await mailPartner(p.vendor, {
    es: { subject: `Liquidación ${p.period} retenida`, heading: "Hemos retenido temporalmente una liquidación", body: `Hola {{nombre}},\n\nLa liquidación de ${p.period} (${eur(p.net)}) queda retenida mientras revisamos una incidencia, según la cláusula 5 del contrato (disputas y contracargos).\n\nMotivo: ${why}\n\nTe avisaremos en cuanto se libere. Si tienes información que nos ayude, responde a este email.`, ctaLabel: "Ver mis pagos" },
    en: { subject: `Payout ${p.period} on hold`, heading: "We have temporarily put a payout on hold", body: `Hi {{nombre}},\n\nThe ${p.period} payout (${eur(p.net)}) is on hold while we review an issue, under clause 5 of the agreement (disputes and chargebacks).\n\nReason: ${why}\n\nWe will let you know as soon as it is released. If you have information that helps, reply to this email.`, ctaLabel: "See my payouts" },
  }, "/panel/pagos");
  revalidatePath("/admin/pagos");
  revalidatePath("/panel/pagos");
  return { status: "ok", message: "Pago retenido y negocio avisado." };
}

export async function releasePayout(id: string, note: string): Promise<FormState> {
  const me = await requireAdmin();
  const p = await payoutWithState(id);
  if (!p || p.status !== "retenido") return { status: "error", message: "Este pago no está retenido." };
  await savePayoutState(id, p.vendor, { status: "pendiente", holdReason: undefined, releasedAt: new Date().toISOString() });
  await logActivity(me, "pago.liberar", `Liquidación ${p.period} de ${findVendor(p.vendor)?.name ?? p.vendor} (${p.id})`, clip(note, 500) || `Motivo de la retención: ${p.holdReason ?? "—"}`);
  await mailPartner(p.vendor, {
    es: { subject: `Liquidación ${p.period} liberada`, heading: "Tu liquidación ya no está retenida", body: `Hola {{nombre}},\n\nHemos resuelto la incidencia: la liquidación de ${p.period} (${eur(p.net)}) vuelve a estar pendiente de pago y se abonará en el próximo ciclo.${clip(note, 500) ? `\n\n${clip(note, 500)}` : ""}`, ctaLabel: "Ver mis pagos" },
    en: { subject: `Payout ${p.period} released`, heading: "Your payout is no longer on hold", body: `Hi {{nombre}},\n\nThe issue is resolved: the ${p.period} payout (${eur(p.net)}) is pending again and will be paid in the next cycle.${clip(note, 500) ? `\n\n${clip(note, 500)}` : ""}`, ctaLabel: "See my payouts" },
  }, "/panel/pagos");
  revalidatePath("/admin/pagos");
  revalidatePath("/panel/pagos");
  return { status: "ok", message: "Pago liberado: vuelve a estar pendiente." };
}

export async function markPayoutPaid(id: string): Promise<FormState> {
  const me = await requireAdmin();
  const p = await payoutWithState(id);
  if (!p) return { status: "error", message: "Pago no encontrado." };
  if (p.status === "retenido") return { status: "error", message: "El pago está retenido. Libéralo antes de pagarlo." };
  if (p.status !== "pendiente") return { status: "error", message: "El pago ya está pagado." };
  // The month is still open: later redemptions would land in a payout already marked paid.
  const thisMonth = new Intl.DateTimeFormat("sv-SE", { timeZone: "Atlantic/Canary", year: "numeric", month: "2-digit" }).format(new Date());
  if (p.period >= thisMonth) return { status: "error", message: `El mes ${p.period} aún no ha terminado. Se liquida a partir del día 1 del mes siguiente.` };
  const paidAt = new Date().toISOString().slice(0, 10);
  await savePayoutState(id, p.vendor, { status: "pagado", paidAt });
  await logActivity(me, "pago.pagar", `Liquidación ${p.period} de ${findVendor(p.vendor)?.name ?? p.vendor} (${p.id})`, eur(p.net));
  revalidatePath("/admin/pagos");
  revalidatePath("/panel/pagos");
  return { status: "ok", message: "Pago marcado como pagado." };
}

/** Marks paid every payout of the current SEPA batch (closed months, pending, with IBAN), after the bank ran it. */
export async function markSepaBatchPaid(): Promise<FormState> {
  await requireAdmin();
  const { sepaPlan } = await import("@/lib/commerce/sepa");
  const { ready } = await sepaPlan();
  if (!ready.length) return { status: "error", message: "No hay liquidaciones en el lote SEPA." };
  let ok = 0;
  for (const l of ready) if ((await markPayoutPaid(l.payout.id)).status === "ok") ok++;
  return { status: ok ? "ok" : "error", message: `${ok} de ${ready.length} liquidaciones marcadas como pagadas.` };
}

// ---------------------------------------------------------------- user roles (Admin › Usuarios)

const ROLES: Role[] = ["admin", "editor", "colaborador", "empleado", "cliente"];

export async function setUserRole(userId: string, role: string): Promise<FormState> {
  const me = await requireAdmin();
  if (!ROLES.includes(role as Role)) return { status: "error", message: "Rol no válido." };
  if (userId === me.id && role !== "admin") return { status: "error", message: "No puedes quitarte a ti mismo el rol de administrador." };
  const u = users.find((x) => x.id === userId);
  let from: string | undefined = u?.role;
  let label = u ? `${u.name} <${u.email}>` : userId;
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    const { data: p } = await db.from("profiles").select("name, role").eq("id", userId).maybeSingle();
    if (!p && !u) return { status: "error", message: "Usuario no encontrado." };
    from = p?.role ?? from;
    label = p?.name ?? label;
    const { data: au } = await db.auth.admin.getUserById(userId);
    if (role !== "admin" && isOwnerAdmin(au?.user?.email)) return { status: "error", message: "Es una cuenta de administración principal (ADMIN_EMAILS): siempre es administrador." };
    const { error } = await db.from("profiles").update({ role }).eq("id", userId);
    if (error) return { status: "error", message: error.message };
  } else if (!u) return { status: "error", message: "Usuario no encontrado." };
  else if (role !== "admin" && isOwnerAdmin(u.email)) return { status: "error", message: "Es una cuenta de administración principal (ADMIN_EMAILS): siempre es administrador." };
  if (u) u.role = role as Role;
  if (from === role) return { status: "ok", message: "Sin cambios." };
  await logActivity(me, "usuario.rol", `Usuario ${label}`, `${from ?? "?"} → ${role}`);
  revalidatePath("/admin/usuarios");
  return { status: "ok", message: "Rol actualizado." };
}
