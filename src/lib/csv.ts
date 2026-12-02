// CSV for Spanish Excel: UTF-8 with BOM, ";" separator, CRLF, quotes only when needed.
// Cells starting with = + - @ are prefixed with ' so spreadsheets never run them as formulas.

type Cell = string | number | boolean | null | undefined;

const cell = (v: Cell) => {
  if (v === null || v === undefined) return "";
  let s = typeof v === "number" ? String(v).replace(".", ",") : String(v);
  if (/^[=+\-@\t\r]/.test(s) && typeof v !== "number") s = `'${s}`;
  return /[;"\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function toCsv(head: string[], rows: Cell[][]): string {
  return "﻿" + [head, ...rows].map((r) => r.map(cell).join(";")).join("\r\n") + "\r\n";
}

export function csvResponse(filename: string, head: string[], rows: Cell[][]): Response {
  return new Response(toCsv(head, rows), {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export const csvDate = (iso?: string) => (iso ? iso.slice(0, 10) : "");
