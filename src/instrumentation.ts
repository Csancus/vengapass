/** Runs once per server instance before it takes requests: load the catalogue from Supabase (database mode only). */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { refreshCatalog } = await import("./lib/data/catalog-db");
  await refreshCatalog(true);
}
