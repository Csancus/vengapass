// Pure helpers (no server imports): used by the signing form preview and by the server.

export interface ContractFields {
  empresa: string;
  cif: string;
  direccion: string;
  representante: string;
  dni: string;
  iban: string;
  fecha?: string;
  comision?: number;
}

const blank = (s: string, ph: string) => (s.trim() ? s.trim() : ph);

/** Fills the partner fields. Shared by the live preview (client) and the signed copy (server). */
export function fillContract(tpl: string, f: ContractFields) {
  const vals: Record<string, string> = {
    empresa: blank(f.empresa, "________"),
    cif: blank(f.cif, "________"),
    direccion: blank(f.direccion, "________"),
    representante: blank(f.representante, "________"),
    dni: blank(f.dni, "________"),
    iban: f.iban.trim() ? maskIban(f.iban) : "________",
  };
  return tpl.replace(/\{\{(\w+)\}\}/g, (m, k: string) => vals[k] ?? m);
}

export const normalizeIban = (s: string) => s.replace(/\s+/g, "").toUpperCase();
export const maskIban = (s: string) => {
  const n = normalizeIban(s);
  return n.length > 8 ? `${n.slice(0, 4)} **** **** ${n.slice(-4)}` : n;
};

/** ISO 13616 mod-97 check. */
export function validIban(raw: string) {
  const s = normalizeIban(raw);
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  const moved = (s.slice(4) + s.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
  let rem = 0;
  for (const ch of moved) rem = (rem * 10 + Number(ch)) % 97;
  return rem === 1;
}

/** Spanish NIF/NIE/CIF shape check (format only; the tax agency is the source of truth). */
export const validTaxId = (s: string) => /^([0-9]{8}[A-Z]|[XYZ][0-9]{7}[A-Z]|[ABCDEFGHJNPQRSUVW][0-9]{7}[0-9A-J])$/i.test(s.replace(/[\s-]/g, ""));
