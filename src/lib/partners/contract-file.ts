import "server-only";
import { createHash } from "node:crypto";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";
import type { PartnerApplication } from "./store";
import { signedContractPdf } from "./contract-pdf";

// Original signed contract PDFs (e.g. the one from the old WordPress) live in a PRIVATE bucket:
// only the server reads them (service role), for the admin and for the partner who signed.
const BUCKET = "contracts";
const dbMode = () => supabaseEnabled && !!process.env.SUPABASE_SERVICE_ROLE_KEY;

export async function storeOriginalContract(appId: string, buf: Buffer): Promise<{ path: string; hash: string }> {
  if (!dbMode()) throw new Error("Necesita la base de datos conectada.");
  const db = createAdminClient();
  const { error: bErr } = await db.storage.createBucket(BUCKET, { public: false, fileSizeLimit: 10 * 1024 * 1024, allowedMimeTypes: ["application/pdf"] });
  if (bErr && !/exist/i.test(bErr.message)) throw new Error(bErr.message);
  const path = `${appId.replace(/[^a-zA-Z0-9-]/g, "")}.pdf`;
  const { error } = await db.storage.from(BUCKET).upload(path, buf, { contentType: "application/pdf", upsert: true });
  if (error) throw new Error(error.message);
  return { path, hash: createHash("sha256").update(buf).digest("hex") };
}

/** The contract PDF of an application: the stored original if there is one, otherwise generated from the record. */
export async function contractPdfBytes(a: PartnerApplication): Promise<Uint8Array | null> {
  const c = a.contract;
  if (!c) return null;
  if (c.pdfPath && dbMode()) {
    const { data, error } = await createAdminClient().storage.from(BUCKET).download(c.pdfPath);
    if (!error && data) return new Uint8Array(await data.arrayBuffer());
    console.error("[contract] original PDF missing:", error?.message);
  }
  return signedContractPdf(a, c);
}
