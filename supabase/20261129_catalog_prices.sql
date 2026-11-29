begin;
create or replace function public.duna_catalog_prices_v3()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v2() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in (
    '90b66a25-c8c4-45e8-ba9a-2b2ee6192e1e',
    '701c9bed-b038-4d81-9811-4a66ab6fb7d4',
    '9a62cef9-a592-490f-8893-b19ba6be8aeb',
    'd2fd3aa2-b658-45d9-a705-e7996c9cd9cc'
  );
$function$;
revoke all on function public.duna_catalog_prices_v3() from public;
grant execute on function public.duna_catalog_prices_v3() to anon, authenticated;
commit;
