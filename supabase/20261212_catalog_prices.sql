begin;
-- 12/12/2026: Vanilla Voyage (Maison Asrar). v7 = v6 + este ID.
create or replace function public.duna_catalog_prices_v7()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v6() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in ('4f661cc3-619c-47ed-9e26-e62ec951797d');
$function$;
revoke all on function public.duna_catalog_prices_v7() from public;
grant execute on function public.duna_catalog_prices_v7() to anon, authenticated;
commit;
