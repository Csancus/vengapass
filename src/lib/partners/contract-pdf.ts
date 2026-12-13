import "server-only";
import { contractPdf } from "@/lib/commerce/pdf";
import { slugify } from "@/lib/blog/types";
import type { PartnerApplication, SignedContract } from "./store";

/** File name of a signed contract PDF, e.g. contrato-vengapass-bar-pepe-2026-12-09.pdf */
export const contractFileName = (a: Pick<PartnerApplication, "company">, c: Pick<SignedContract, "signedAt">) =>
  `contrato-vengapass-${slugify(a.company) || "negocio"}-${c.signedAt.slice(0, 10)}.pdf`;

/** The signed contract of an application as PDF bytes (IBAN in full: admin use only). */
export function signedContractPdf(a: Pick<PartnerApplication, "company" | "payoutIban">, c: SignedContract) {
  return contractPdf({
    company: a.company,
    text: c.text,
    legalName: c.legalName,
    taxId: c.taxId,
    signerName: c.signerName,
    signerId: c.signerId,
    signature: c.signature,
    consent: c.consent,
    signedAt: c.signedAt,
    ip: c.ip,
    version: c.version,
    textHash: c.textHash,
    iban: c.iban || a.payoutIban,
  });
}
