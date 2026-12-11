begin;
-- 11/12/2026: oito lançamentos (Intenso Fuego, Liquid Brun, Ameer, Kit Queen of Arabia, 212 VIP Rosé, 1 Million EDT, Million Gold For Her EDP, Sospiro Vibrato).
-- v5 = lista aprovada da v4 + estes IDs. A v4 continua existindo até o site passar a usar a v5.
create or replace function public.duna_catalog_prices_v5()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v4() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in (
    'aeb600b1-3d08-4a77-8b5e-216a2a86aab4',
    'e91a87e9-61f9-47df-aab9-66109c41d1d6',
    'aa42e936-5fc8-4179-a794-35f15de3665f',
    '71713493-310c-4cd2-93ef-d5a4866294bb',
    '64bf194a-d62a-4aba-8d1a-b35f7f8d8096',
    '0501c632-d431-4626-966f-d2de2af0734c',
    '47ecd725-1890-4d5a-8f6f-30fb01e4949e',
    'b6890899-a9b6-449b-b698-1bce0063ad5d'
  );
$function$;
revoke all on function public.duna_catalog_prices_v5() from public;
grant execute on function public.duna_catalog_prices_v5() to anon, authenticated;
commit;
