import "server-only";
import QRCode from "qrcode";
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { SELLER } from "./seller";

// Server-side PDFs (pure JS, runs on Vercel serverless): voucher and simplified invoice.

const BRAND = rgb(0x6d / 255, 0x4a / 255, 0xe0 / 255);
const PINK = rgb(0xe0 / 255, 0x33 / 255, 0x8a / 255);
const INK = rgb(0x1d / 255, 0x15 / 255, 0x30 / 255);
const MUTED = rgb(0.45, 0.43, 0.5);
const LINE = rgb(0.88, 0.87, 0.9);
const W = 595.28;
const H = 841.89;
const M = 48;

// Standard fonts use WinAnsi: keep Latin-1 + the WinAnsi extras, replace anything else.
const WIN_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
const clean = (s: string) =>
  s
    .replace(/[→←]/g, "-")
    .replace(/[  ]/g, " ")
    .split("")
    .map((ch) => (ch === "\n" || (ch.charCodeAt(0) >= 32 && ch.charCodeAt(0) <= 255 && !(ch.charCodeAt(0) >= 127 && ch.charCodeAt(0) < 160)) || WIN_EXTRA.includes(ch) ? ch : ""))
    .join("");

function wrap(text: string, font: PDFFont, size: number, width: number): string[] {
  const out: string[] = [];
  for (const para of clean(text).split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(next, size) <= width) line = next;
      else {
        if (line) out.push(line);
        line = word;
      }
    }
    out.push(line);
  }
  return out;
}

class Writer {
  y = H - M;
  page: PDFPage;
  constructor(
    private doc: PDFDocument,
    public font: PDFFont,
    public bold: PDFFont,
  ) {
    this.page = doc.addPage([W, H]);
  }
  ensure(h: number) {
    if (this.y - h < M) {
      this.page = this.doc.addPage([W, H]);
      this.y = H - M;
    }
  }
  text(s: string, o: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb>; x?: number; width?: number; gap?: number } = {}) {
    const size = o.size ?? 10;
    const f = o.bold ? this.bold : this.font;
    const x = o.x ?? M;
    for (const l of wrap(s, f, size, o.width ?? W - x - M)) {
      this.ensure(size * 1.45);
      this.y -= size * 1.25;
      this.page.drawText(l, { x, y: this.y, size, font: f, color: o.color ?? INK });
      this.y -= size * 0.2;
    }
    this.y -= o.gap ?? 0;
  }
  rule(gap = 10) {
    this.ensure(gap * 2);
    this.y -= gap;
    this.page.drawLine({ start: { x: M, y: this.y }, end: { x: W - M, y: this.y }, thickness: 0.7, color: LINE });
    this.y -= gap;
  }
}

async function setup(title: string) {
  const doc = await PDFDocument.create();
  doc.setTitle(clean(title));
  doc.setAuthor("Vengapass");
  doc.setCreator("vengapass.com");
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  return { doc, w: new Writer(doc, font, bold) };
}

function header(w: Writer, right: string) {
  const p = w.page;
  p.drawRectangle({ x: 0, y: H - 86, width: W, height: 86, color: BRAND });
  p.drawRectangle({ x: 0, y: H - 90, width: W, height: 4, color: PINK });
  p.drawText("VENGA!PASS", { x: M, y: H - 54, size: 26, font: w.bold, color: rgb(1, 1, 1) });
  const r = clean(right);
  p.drawText(r, { x: W - M - w.bold.widthOfTextAtSize(r, 11), y: H - 50, size: 11, font: w.bold, color: rgb(1, 1, 1) });
  w.y = H - 120;
}

function drawQr(p: PDFPage, text: string, x: number, y: number, size: number) {
  const qr = QRCode.create(text, { errorCorrectionLevel: "M" });
  const n = qr.modules.size;
  const cell = size / (n + 2);
  p.drawRectangle({ x, y, width: size, height: size, color: rgb(1, 1, 1), borderColor: LINE, borderWidth: 0.7 });
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (qr.modules.get(r, c)) p.drawRectangle({ x: x + (c + 1) * cell, y: y + size - (r + 2) * cell, width: cell + 0.2, height: cell + 0.2, color: INK });
}

const fmtD = (iso: string, lang: "es" | "en") => new Date(iso).toLocaleDateString(lang === "en" ? "en-GB" : "es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "Atlantic/Canary" });
const money = (n: number, lang: "es" | "en") => new Intl.NumberFormat(lang === "en" ? "en-GB" : "es-ES", { style: "currency", currency: "EUR" }).format(n);

export interface VoucherPdfData {
  code: string;
  orderId: string;
  purchasedAt: string;
  expiresAt: string;
  holder: string;
  status: string;
  gift?: boolean;
  giftMessage?: string;
  offerTitle: string;
  vendorName: string;
  address: string;
  phone: string;
  conditions: string[];
}

const VT = {
  es: {
    title: "Tu bono VENGA!PASS",
    offer: "Oferta", business: "Establecimiento", address: "Dirección", phone: "Teléfono", holder: "A nombre de",
    order: "ID DE COMPRA", date: "FECHA DE COMPRA", code: "CÓDIGO DE CANJE", valid: "Válido hasta",
    gift: "Bono regalo", conditions: "Condiciones",
    how: "INSTRUCCIONES DE USO",
    howText: [
      "Para reservar con el establecimiento, indica solo la ID y la fecha de compra.",
      "Cuando llegues al establecimiento presenta este bono, impreso o en el teléfono.",
      "Entrega el código de canje únicamente al establecimiento en el momento de usar tu Vengapass.",
      "Si reservas y no acudes sin cancelar con al menos 24 horas de antelación, el bono se considera canjeado.",
    ],
    status: { canjeado: "CANJEADO", caducado: "CADUCADO", reembolsado: "REEMBOLSADO" } as Record<string, string>,
    foot: "Bono no reembolsable salvo en los casos previstos en las condiciones generales.",
  },
  en: {
    title: "Your VENGA!PASS voucher",
    offer: "Deal", business: "Business", address: "Address", phone: "Phone", holder: "Issued to",
    order: "ORDER ID", date: "PURCHASE DATE", code: "REDEMPTION CODE", valid: "Valid until",
    gift: "Gift voucher", conditions: "Conditions",
    how: "HOW TO USE IT",
    howText: [
      "To book with the business, give them only the order ID and the purchase date.",
      "When you arrive, show this voucher (printed or on your phone).",
      "Give the redemption code only to the business when you use your Vengapass.",
      "If you book and do not show up without cancelling at least 24 hours in advance, the voucher counts as redeemed.",
    ],
    status: { canjeado: "REDEEMED", caducado: "EXPIRED", reembolsado: "REFUNDED" } as Record<string, string>,
    foot: "Non-refundable except in the cases set out in the general terms.",
  },
};

export async function voucherPdf(d: VoucherPdfData, lang: "es" | "en"): Promise<Uint8Array> {
  const t = VT[lang];
  const { doc, w } = await setup(`${t.title} ${d.code}`);
  header(w, d.gift ? t.gift : t.title);
  const p = w.page;
  const qrSize = 150;
  const top = w.y;
  drawQr(p, d.code, W - M - qrSize, top - qrSize, qrSize);
  const colW = W - 2 * M - qrSize - 24;
  w.text(d.offerTitle, { size: 17, bold: true, width: colW, gap: 4 });
  w.text(d.vendorName, { size: 12, bold: true, color: BRAND, width: colW, gap: 2 });
  if (d.address) w.text(`${t.address}: ${d.address}`, { size: 10, color: MUTED, width: colW });
  if (d.phone) w.text(`${t.phone}: ${d.phone}`, { size: 10, color: MUTED, width: colW });
  w.text(`${t.holder}: ${d.holder}`, { size: 10, color: MUTED, width: colW, gap: 8 });
  w.y = Math.min(w.y, top - qrSize - 12);

  // code box
  w.y -= 8;
  p.drawRectangle({ x: M, y: w.y - 92, width: W - 2 * M, height: 92, color: rgb(0.965, 0.955, 0.995), borderColor: BRAND, borderWidth: 1, borderDashArray: [4, 3] });
  const label = (s: string, x: number, y: number) => p.drawText(clean(s), { x, y, size: 8, font: w.bold, color: MUTED });
  const val = (s: string, x: number, y: number, size = 12) => p.drawText(clean(s), { x, y, size, font: w.bold, color: INK });
  const colX = [M + 16, M + 180, M + 330];
  label(t.order, colX[0], w.y - 22);
  val(d.orderId, colX[0], w.y - 38);
  label(t.date, colX[1], w.y - 22);
  val(fmtD(d.purchasedAt, lang), colX[1], w.y - 38, 11);
  label(t.valid.toUpperCase(), colX[2], w.y - 22);
  val(fmtD(d.expiresAt, lang), colX[2], w.y - 38, 11);
  label(t.code, colX[0], w.y - 60);
  p.drawText(d.code, { x: colX[0], y: w.y - 82, size: 20, font: w.bold, color: BRAND });
  const st = t.status[d.status];
  if (st) p.drawText(st, { x: W - M - 16 - w.bold.widthOfTextAtSize(st, 16), y: w.y - 80, size: 16, font: w.bold, color: rgb(0.8, 0.15, 0.2) });
  w.y -= 110;

  if (d.gift && d.giftMessage) w.text(`“${d.giftMessage}”`, { size: 12, color: PINK, gap: 8 });

  w.text(t.how, { size: 11, bold: true, gap: 2 });
  for (const l of t.howText) w.text(`•  ${l}`, { size: 10, x: M + 4 });
  if (d.conditions.length) {
    w.rule(8);
    w.text(t.conditions, { size: 11, bold: true, gap: 2 });
    for (const c of d.conditions) w.text(`•  ${c}`, { size: 9.5, x: M + 4, color: MUTED });
  }
  w.rule(8);
  w.text(`${t.foot} ${SELLER.web} · ${SELLER.email}`, { size: 8, color: MUTED });
  return doc.save();
}

export interface InvoicePdfData {
  number: string;
  date: string;
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerNif?: string;
  lines: { description: string; qty: number; unit: number; total: number }[];
  subtotal: number;
  discount: number;
  coupon?: string;
  total: number;
  refunded?: boolean;
}

const IT = {
  es: {
    title: "FACTURA SIMPLIFICADA", number: "Número", date: "Fecha", order: "Pedido", seller: "Emisor", buyer: "Cliente",
    nif: "NIF", cols: ["Descripción", "Uds.", "Precio", "Importe"], subtotal: "Subtotal", discount: "Descuento", total: "TOTAL",
    igic: (r: string) => `Precios finales con IGIC incluido (tipo aplicable: ${r ? `${r} %` : "[Pendiente]"}).`,
    refunded: "Pedido reembolsado.",
    note: "Los bonos se canjean directamente en el establecimiento colaborador indicado en cada bono.",
  },
  en: {
    title: "SIMPLIFIED INVOICE", number: "Number", date: "Date", order: "Order", seller: "Issued by", buyer: "Customer",
    nif: "Tax ID", cols: ["Description", "Qty", "Price", "Amount"], subtotal: "Subtotal", discount: "Discount", total: "TOTAL",
    igic: (r: string) => `Final prices, IGIC (Canary Islands tax) included (rate: ${r ? `${r} %` : "[Pendiente]"}).`,
    refunded: "Order refunded.",
    note: "Vouchers are redeemed directly at the partner business shown on each voucher.",
  },
};

export async function invoicePdf(d: InvoicePdfData, lang: "es" | "en"): Promise<Uint8Array> {
  const t = IT[lang];
  const { doc, w } = await setup(`${t.title} ${d.number}`);
  header(w, t.title);
  const p = w.page;
  const kv = (k: string, v: string, x: number, y: number) => {
    p.drawText(clean(k), { x, y, size: 8, font: w.bold, color: MUTED });
    p.drawText(clean(v), { x, y: y - 14, size: 11, font: w.bold, color: INK });
  };
  kv(t.number, d.number, M, w.y);
  kv(t.date, fmtD(d.date, lang), M + 170, w.y);
  kv(t.order, d.orderId, M + 340, w.y);
  w.y -= 40;
  const top = w.y;
  const half = (W - 2 * M) / 2 - 10;
  w.text(t.seller.toUpperCase(), { size: 8, bold: true, color: MUTED, width: half });
  w.text(`${SELLER.name} (${SELLER.brand})`, { size: 10, bold: true, width: half });
  w.text(`${t.nif}: ${SELLER.taxId}`, { size: 10, width: half });
  w.text(SELLER.address, { size: 10, width: half });
  w.text(`${SELLER.email} · ${SELLER.web}`, { size: 10, width: half });
  const leftEnd = w.y;
  w.y = top;
  const bx = M + half + 20;
  w.text(t.buyer.toUpperCase(), { size: 8, bold: true, color: MUTED, x: bx, width: half });
  w.text(d.customerName, { size: 10, bold: true, x: bx, width: half });
  if (d.customerNif) w.text(`${t.nif}: ${d.customerNif}`, { size: 10, x: bx, width: half });
  w.text(d.customerEmail, { size: 10, x: bx, width: half });
  w.y = Math.min(w.y, leftEnd) - 16;

  const cx = [M, W - M - 230, W - M - 150, W - M - 70];
  const head = () => {
    w.ensure(30);
    p.drawRectangle({ x: M, y: w.y - 20, width: W - 2 * M, height: 20, color: rgb(0.965, 0.955, 0.995) });
    t.cols.forEach((c, i) => w.page.drawText(c, { x: cx[i] + 6, y: w.y - 14, size: 9, font: w.bold, color: MUTED }));
    w.y -= 26;
  };
  head();
  for (const l of d.lines) {
    const desc = wrap(l.description, w.font, 9.5, cx[1] - cx[0] - 14);
    w.ensure(desc.length * 13 + 8);
    const y0 = w.y;
    desc.forEach((s, i) => w.page.drawText(s, { x: cx[0] + 6, y: y0 - 10 - i * 13, size: 9.5, font: w.font, color: INK }));
    const right = (s: string, i: number) => w.page.drawText(clean(s), { x: cx[i] + 64 - w.font.widthOfTextAtSize(clean(s), 9.5), y: y0 - 10, size: 9.5, font: w.font, color: INK });
    right(String(l.qty), 1);
    right(money(l.unit, lang), 2);
    right(money(l.total, lang), 3);
    w.y = y0 - desc.length * 13 - 8;
    w.page.drawLine({ start: { x: M, y: w.y + 3 }, end: { x: W - M, y: w.y + 3 }, thickness: 0.5, color: LINE });
  }
  w.y -= 8;
  const sum = (k: string, v: string, big = false) => {
    w.ensure(22);
    const size = big ? 14 : 10;
    const f = big ? w.bold : w.font;
    w.page.drawText(clean(k), { x: cx[2] - 40, y: w.y - size, size, font: f, color: INK });
    w.page.drawText(clean(v), { x: W - M - 6 - f.widthOfTextAtSize(clean(v), size), y: w.y - size, size, font: f, color: INK });
    w.y -= size + 8;
  };
  if (d.discount > 0) {
    sum(t.subtotal, money(d.subtotal, lang));
    sum(`${t.discount}${d.coupon ? ` (${d.coupon})` : ""}`, `-${money(d.discount, lang)}`);
  }
  sum(t.total, money(d.total, lang), true);
  w.y -= 6;
  w.text(t.igic(SELLER.igicRate), { size: 9, color: MUTED });
  if (d.refunded) w.text(t.refunded, { size: 9, bold: true, color: rgb(0.8, 0.15, 0.2) });
  w.text(t.note, { size: 9, color: MUTED });
  return doc.save();
}
