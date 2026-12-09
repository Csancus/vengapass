import "server-only";
import { randomBytes } from "node:crypto";
import { findVendor, payoutsWithState } from "@/lib/partners/lifecycle";
import { normalizeIban, validIban } from "@/lib/partners/contract";
import { list } from "@/lib/partners/store";
import type { Payout } from "@/lib/types";

/**
 * Monthly partner payouts as a SEPA credit transfer batch (ISO 20022 pain.001.001.03), the file
 * Spanish banks (CaixaBank, Santander, BBVA, Sabadell…) import in online banking. Manual SEPA route
 * until/unless Stripe Connect is chosen. Only closed months, pending (not held, not paid), net > 0,
 * with a valid IBAN. After the bank executes the batch the admin marks them paid (Admin › Pagos).
 *
 * Env: SEPA_DEBTOR_IBAN (our account, required), SEPA_DEBTOR_BIC (optional, "NOTPROVIDED" otherwise),
 * SEPA_DEBTOR_NAME (defaults to INVOICE_SELLER_NAME, then "Vengapass").
 */

export const currentPeriod = () =>
  new Intl.DateTimeFormat("sv-SE", { timeZone: "Atlantic/Canary", year: "numeric", month: "2-digit" }).format(new Date());

export interface SepaLine { payout: Payout; name: string; iban: string }
export interface SepaPlan { ready: SepaLine[]; missingIban: Payout[]; debtorIban?: string; debtorName: string; debtorBic?: string }

/** IBAN of each business: added later in Panel › Pagos, else the one given when signing the contract. */
async function ibanByVendor(): Promise<Map<string, { iban: string; name?: string }>> {
  const m = new Map<string, { iban: string; name?: string }>();
  for (const a of await list("application")) {
    if (!a.vendorSlug) continue;
    const raw = a.payoutIban ?? a.contract?.iban;
    if (raw && validIban(raw)) m.set(a.vendorSlug, { iban: normalizeIban(raw), name: a.contract?.legalName });
  }
  return m;
}

export async function sepaPlan(): Promise<SepaPlan> {
  const now = currentPeriod();
  const due = (await payoutsWithState()).filter((p) => p.status === "pendiente" && p.period < now && p.net > 0);
  const ibans = await ibanByVendor();
  const ready: SepaLine[] = [];
  const missingIban: Payout[] = [];
  for (const p of due) {
    const i = ibans.get(p.vendor);
    if (i) ready.push({ payout: p, iban: i.iban, name: i.name || findVendor(p.vendor)?.name || p.vendor });
    else missingIban.push(p);
  }
  const debtorIban = process.env.SEPA_DEBTOR_IBAN && validIban(process.env.SEPA_DEBTOR_IBAN) ? normalizeIban(process.env.SEPA_DEBTOR_IBAN) : undefined;
  const debtorName = process.env.SEPA_DEBTOR_NAME || process.env.INVOICE_SELLER_NAME || "Vengapass";
  return { ready, missingIban, debtorIban, debtorName, debtorBic: process.env.SEPA_DEBTOR_BIC || undefined };
}

// SEPA allows only a restricted Latin character set: strip accents, replace the rest, cut to the field length.
const latin = (s: string, max: number) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9/\-?:().,'+ ]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
const amt = (n: number) => (Math.round(n * 100) / 100).toFixed(2);

export function sepaXml(plan: SepaPlan & { debtorIban: string }, executionDate: string): { xml: string; msgId: string; total: number } {
  const msgId = `VP-${new Date().toISOString().replace(/\D/g, "").slice(0, 14)}-${randomBytes(3).toString("hex")}`;
  const total = plan.ready.reduce((s, l) => s + Math.round(l.payout.net * 100), 0) / 100;
  const agent = plan.debtorBic ? `<FinInstnId><BIC>${latin(plan.debtorBic, 11)}</BIC></FinInstnId>` : "<FinInstnId><Othr><Id>NOTPROVIDED</Id></Othr></FinInstnId>";
  const txs = plan.ready
    .map(
      (l) => `
      <CdtTrfTxInf>
        <PmtId><EndToEndId>${latin(l.payout.id, 35)}</EndToEndId></PmtId>
        <Amt><InstdAmt Ccy="EUR">${amt(l.payout.net)}</InstdAmt></Amt>
        <Cdtr><Nm>${latin(l.name, 70)}</Nm></Cdtr>
        <CdtrAcct><Id><IBAN>${l.iban}</IBAN></Id></CdtrAcct>
        <RmtInf><Ustrd>${latin(`Vengapass liquidacion ${l.payout.period} ${l.payout.vouchers} bonos`, 140)}</Ustrd></RmtInf>
      </CdtTrfTxInf>`,
    )
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <CstmrCdtTrfInitn>
    <GrpHdr>
      <MsgId>${msgId}</MsgId>
      <CreDtTm>${new Date().toISOString().slice(0, 19)}</CreDtTm>
      <NbOfTxs>${plan.ready.length}</NbOfTxs>
      <CtrlSum>${amt(total)}</CtrlSum>
      <InitgPty><Nm>${latin(plan.debtorName, 70)}</Nm></InitgPty>
    </GrpHdr>
    <PmtInf>
      <PmtInfId>${msgId}-1</PmtInfId>
      <PmtMtd>TRF</PmtMtd>
      <BtchBookg>true</BtchBookg>
      <NbOfTxs>${plan.ready.length}</NbOfTxs>
      <CtrlSum>${amt(total)}</CtrlSum>
      <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf>
      <ReqdExctnDt>${executionDate}</ReqdExctnDt>
      <Dbtr><Nm>${latin(plan.debtorName, 70)}</Nm></Dbtr>
      <DbtrAcct><Id><IBAN>${plan.debtorIban}</IBAN></Id></DbtrAcct>
      <DbtrAgt>${agent}</DbtrAgt>
      <ChrgBr>SLEV</ChrgBr>${txs}
    </PmtInf>
  </CstmrCdtTrfInitn>
</Document>
`;
  return { xml, msgId, total };
}
