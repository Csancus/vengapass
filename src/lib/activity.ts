import "server-only";
import { insert, list, newId, type ActivityEntry } from "@/lib/partners/store";
import type { User } from "@/lib/types";

// Audit trail of staff and admin actions (Admin › Actividad).
// Stored like the partner records (partner_records, kind "activity"; in memory in the preview).
// Logging never breaks the action that calls it.

export type Actor = Pick<User, "email"> & Partial<Pick<User, "name" | "role">>;

/** Readable labels for the actions logged so far. New actions work without an entry here. */
export const ACTION_LABEL: Record<string, string> = {
  "solicitud.aprobar": "Solicitud aprobada",
  "solicitud.rechazar": "Solicitud rechazada",
  "solicitud.reenviar_enlace": "Enlace de contrato reenviado",
  "solicitud.comision": "Comisión cambiada",
  "contrato.firmar": "Contrato firmado",
  "oferta.publicar": "Oferta publicada",
  "oferta.rechazar": "Oferta rechazada",
  "oferta.cambios_publicar": "Cambios de oferta publicados",
  "oferta.cambios_rechazar": "Cambios de oferta rechazados",
  "oferta.estado": "Estado de oferta cambiado",
  "oferta.archivar": "Oferta archivada",
  "opinion.moderar": "Opinión moderada",
  "baja.solicitar": "Baja solicitada",
  "baja.cerrar": "Cuenta cerrada",
  "baja.reactivar": "Negocio reactivado",
  "pago.retener": "Pago retenido",
  "pago.liberar": "Pago liberado",
  "pago.pagar": "Pago marcado como pagado",
  "pago.sepa": "Fichero SEPA de pagos descargado",
  "usuario.rol": "Rol de usuario cambiado",
  "bono.canjear": "Bono canjeado",
  "pedido.reembolsar": "Pedido reembolsado",
  "pedido.reenviar_bono": "Email del bono reenviado",
  "pedido.reenviar_aviso_negocio": "Aviso de venta reenviado al negocio",
  "negocio.datos": "Datos del negocio cambiados",
  "negocio.cambio_solicitado": "Cambio de datos solicitado",
  "equipo.invitar": "Empleado invitado",
  "equipo.quitar": "Empleado quitado",
  "cuenta.borrado_solicitado": "Borrado de cuenta solicitado",
};

/**
 * Record who did what to which record.
 * @param actor  the user acting (or a plain string such as "sistema")
 * @param action dotted id, e.g. "oferta.publicar" (see ACTION_LABEL)
 * @param target what was acted on, human-readable (e.g. "Oferta «Menú…» (off-123)")
 * @param details free text or a small object (serialized)
 */
export async function logActivity(actor: Actor | string, action: string, target: string, details?: string | Record<string, unknown>): Promise<void> {
  const a = typeof actor === "string" ? { email: actor } : actor;
  const entry: ActivityEntry = {
    id: newId("act"),
    createdAt: new Date().toISOString(),
    status: action,
    action,
    actor: a.email || "sistema",
    actorName: a.name,
    actorRole: a.role,
    target: target.slice(0, 300),
    details: details === undefined ? undefined : (typeof details === "string" ? details : JSON.stringify(details)).slice(0, 2000),
  };
  try {
    await insert("activity", entry);
  } catch (e) {
    console.error("logActivity failed", e);
  }
}

export interface ActivityFilter {
  actor?: string;
  action?: string;
  from?: string; // yyyy-mm-dd (inclusive)
  to?: string; // yyyy-mm-dd (inclusive)
}

export async function listActivity(f: ActivityFilter = {}): Promise<ActivityEntry[]> {
  const all = await list("activity");
  return all.filter(
    (e) =>
      (!f.actor || e.actor === f.actor) &&
      (!f.action || e.action === f.action) &&
      (!f.from || e.createdAt.slice(0, 10) >= f.from) &&
      (!f.to || e.createdAt.slice(0, 10) <= f.to),
  );
}
