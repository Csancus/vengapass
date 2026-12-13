import { getUser } from "@/lib/auth";
import { contractFileName } from "@/lib/partners/contract-pdf";
import { contractPdfBytes } from "@/lib/partners/contract-file";
import { list } from "@/lib/partners/store";

export const dynamic = "force-dynamic";

/** The partner's own signed contract as PDF (the original when stored). Business owner only. */
export async function GET() {
  const u = await getUser();
  if (!u || u.role !== "colaborador" || !u.vendor) return new Response("Forbidden", { status: 403 });
  const a = (await list("application")).find((x) => x.contract && (x.vendorSlug === u.vendor || x.email === u.email));
  if (!a?.contract) return new Response("Not found", { status: 404 });
  const pdf = (await contractPdfBytes(a))!;
  return new Response(Buffer.from(pdf), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${contractFileName(a, a.contract)}"`, "Cache-Control": "private, no-store" },
  });
}
