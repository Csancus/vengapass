import "server-only";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { SITE } from "@/lib/queries";
import { fillContract, type ContractFields } from "./contract-fill";

export { maskIban, normalizeIban, validIban, validTaxId, fillContract, type ContractFields } from "./contract-fill";

export const CONTRACT_VERSION = "2026-12-wp"; // text taken from the live WP contract (Fluent Form 5)
/** Old WP contract: 30 %, "libremente negociado" per partner. */
export const DEFAULT_COMMISSION = 30;

/** Template with the fixed values filled in; the six partner fields stay as {{placeholders}}. */
export async function contractTemplate(fecha?: string, comision?: number) {
  const tpl = await readFile(path.join(process.cwd(), "content/contracts/contrato-colaborador.md"), "utf8");
  const promo = new Date(SITE.launchPromoUntil).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const fixed: Record<string, string> = {
    version: CONTRACT_VERSION,
    fecha: fecha ?? new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" }),
    comision: String(comision ?? DEFAULT_COMMISSION),
    promo,
  };
  return tpl.replace(/\{\{(version|fecha|comision|promo)\}\}/g, (_, k: string) => fixed[k]);
}

export async function contractText(f: ContractFields, fecha?: string, comision?: number) {
  return fillContract(await contractTemplate(fecha, comision), f);
}

export const hashText = (t: string) => createHash("sha256").update(t, "utf8").digest("hex");

