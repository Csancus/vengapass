-- 2026-12-13 hardening (security review).
-- vendor_applications is no longer used by the app (applications go through a server action + service role);
-- the old "anyone applies" policy let anyone insert rows straight through the public API (spam, no rate limit).
drop policy if exists "anyone applies" on vendor_applications;
-- Legacy RPC on the unused vouchers table and the auth trigger function: not callable through the API.
revoke all on function redeem_voucher(text) from public, anon, authenticated;
revoke all on function handle_new_user() from public, anon, authenticated;
