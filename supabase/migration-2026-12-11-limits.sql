-- ---------- 2026-12-11 audit: atomic stock / coupon limits, admin-only partner data ----------
-- Stock and coupon uses are reserved when the order is placed (conditional, so concurrent buyers can't exceed the
-- limit) and released when the payment fails or the Stripe session expires (src/lib/commerce/orders.ts).
create or replace function reserve_offer_stock(p_id bigint, p_n int) returns boolean language sql security definer set search_path = public as
$$ with u as (update offers set sold = sold + greatest(p_n, 0) where id = p_id and (stock is null or sold + greatest(p_n, 0) <= stock) returning 1)
   select exists (select 1 from u) $$;
create or replace function release_offer_stock(p_id bigint, p_n int) returns void language sql security definer set search_path = public as
$$ update offers set sold = greatest(sold - greatest(p_n, 0), 0) where id = p_id $$;
create or replace function reserve_coupon_use(p_id text) returns boolean language sql security definer set search_path = public as
$$ with u as (update commerce_records set data = jsonb_set(data, '{uses}', to_jsonb(coalesce((data->>'uses')::int, 0) + 1)), updated_at = now()
     where kind = 'coupon' and id = p_id
       and (data->>'maxUses' is null or coalesce((data->>'uses')::int, 0) < (data->>'maxUses')::int) returning 1)
   select exists (select 1 from u) $$;
create or replace function release_coupon_use(p_id text) returns void language sql security definer set search_path = public as
$$ update commerce_records set data = jsonb_set(data, '{uses}', to_jsonb(greatest(coalesce((data->>'uses')::int, 0) - 1, 0))), updated_at = now()
   where kind = 'coupon' and id = p_id $$;
revoke all on function reserve_offer_stock(bigint, int) from public, anon, authenticated;
revoke all on function release_offer_stock(bigint, int) from public, anon, authenticated;
revoke all on function reserve_coupon_use(text) from public, anon, authenticated;
revoke all on function release_coupon_use(text) from public, anon, authenticated;
-- Contracts, IBANs, payout holds and the activity log: admins only (the app reads/writes them with the service role;
-- an editor's own session could read every IBAN and change payout details through the public API).
drop policy if exists "staff partner records" on partner_records;
create policy "admin partner records" on partner_records for all using (my_role() = 'admin');
-- Offer prices / status change only through moderation (server actions); editors keep read access via "public offers".
drop policy if exists "staff moderates offers" on offers;
create policy "admin moderates offers" on offers for all using (my_role() = 'admin');
