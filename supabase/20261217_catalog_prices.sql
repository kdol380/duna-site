begin;
-- 17/12/2026: Rasasi Hawas Ice For Him, Maryam 30 ml, Murade 30 ml, Emir Noir 30 ml, Najme 30 ml e Jbeil 30 ml. v8 = v7 + estes IDs.
create or replace function public.duna_catalog_prices_v8()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v7() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in ('c38345c2-49d0-4805-826c-1cdf8c0cba84','14331bf0-64d1-46ee-83c0-68c2be10e6fe','68f8a138-a9f6-4cae-94dd-a7c1cd35d44f','ca07bb1a-7d80-4e8c-adcc-cfb2a36c0dad','2d9b656b-e0e1-458b-8fd9-a123b64f1ca0','3e8be697-a760-4d76-a8f5-deedb5aa8798');
$function$;
revoke all on function public.duna_catalog_prices_v8() from public;
grant execute on function public.duna_catalog_prices_v8() to anon, authenticated;
commit;
