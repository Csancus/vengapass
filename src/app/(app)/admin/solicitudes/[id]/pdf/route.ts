import { getUser } from "@/lib/auth";
import { contractFileName } from "@/lib/partners/contract-pdf";
import { contractPdfBytes } from "@/lib/partners/contract-file";
import { get } from "@/lib/partners/store";

export const dynamic = "force-dynamic";

/** Signed partner contract as a PDF (admins only). */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const u = await getUser();
  if (!u || u.role !== "admin") return new Response("Forbidden", { status: 403 });
  const a = await get("application", (await ctx.params).id);
  if (!a?.contract) return new Response("Not found", { status: 404 });
  const pdf = (await contractPdfBytes(a))!; // the original signed PDF when stored, otherwise generated
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${contractFileName(a, a.contract)}"`,
      "Cache-Control": "private, no-store",
    },
  });
}
