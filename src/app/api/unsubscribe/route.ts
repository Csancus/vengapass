import { NextResponse } from "next/server";
import { checkUnsubToken } from "@/lib/email/send";
import { createAdminClient, supabaseEnabled } from "@/lib/supabase/server";

/** Adds the address to the suppression list and turns off the customer's marketing consent. */
async function unsubscribe(email: string, token: string) {
  if (!email || !token || !checkUnsubToken(email, token)) return false;
  if (supabaseEnabled && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const db = createAdminClient();
    await db.from("email_suppressions").upsert({ email: email.toLowerCase(), reason: "unsubscribe" });
    await db.rpc("set_marketing_opt_out", { p_email: email.toLowerCase() });
  }
  return true;
}

// One-click unsubscribe from the mail client (RFC 8058: List-Unsubscribe-Post).
export async function POST(req: Request) {
  const u = new URL(req.url);
  const ok = await unsubscribe(u.searchParams.get("e") ?? "", u.searchParams.get("t") ?? "");
  return new NextResponse(null, { status: ok ? 200 : 400 });
}
