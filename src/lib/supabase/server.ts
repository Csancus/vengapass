import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient as createJsClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { AUTH_COOKIE_OPTIONS } from "./cookie-options";

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

/** Until the Supabase project exists the site runs on demo data and the demo session cookie. */
export const supabaseEnabled = !!(URL && ANON);
/** The real production deployment: demo login and simulated payments are refused there even if env vars go missing. */
export const productionDeploy = process.env.VERCEL_ENV === "production";

export async function createClient() {
  const jar = await cookies();
  return createServerClient(URL, ANON, {
    cookieOptions: AUTH_COOKIE_OPTIONS,
    cookies: {
      getAll: () => jar.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) jar.set(name, value, { ...options, ...AUTH_COOKIE_OPTIONS });
        } catch {
          // Called from a Server Component: cookies are read-only there; the proxy/route refreshes them.
        }
      },
    },
  });
}

/** Service-role client for trusted server code only (webhooks, admin actions). Never import in client code. */
export function createAdminClient() {
  if (!SERVICE) throw new Error("SUPABASE_SERVICE_ROLE_KEY missing");
  return createJsClient(URL, SERVICE, { auth: { persistSession: false, autoRefreshToken: false } });
}
