begin;
-- 10/12/2026: oito perfumes novos (Old Money, Fluffy Pink, S*x on the Rocks, Asad, Asad Bourbon, Yara, Yara Elixir, Rose Seduction VIP).
-- v4 = lista aprovada da v3 + estes IDs. A v3 continua existindo até o site passar a usar a v4.
create or replace function public.duna_catalog_prices_v4()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v3() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in (
    'ffbbb189-ecb8-40bc-b785-1a858d0df567',
    'd91239ba-7678-4a17-be43-8946061d5b2b',
    '62a426f5-73ed-4952-8427-de61ce1ff8c4',
    '896453fd-e3f8-4d0a-b961-5ed0ffa1358e',
    '2d95b541-787d-48ea-871a-2ad155ff8d47',
    'c4b874de-0451-4a70-b3cc-e6b188409929',
    '30206d1c-c38b-431b-b6ae-7563fb06eb29',
    '44b23ec1-e1ea-4998-8dbc-8d2c72feacbd'
  );
$function$;
revoke all on function public.duna_catalog_prices_v4() from public;
grant execute on function public.duna_catalog_prices_v4() to anon, authenticated;
commit;
