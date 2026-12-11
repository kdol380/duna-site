begin;
-- 11/12/2026: oito skincares novos (SKIN1004 Spot Cover Patch, Celimax Pore+Dark Spot Brightening Cream, Medicube Deep Vita C Capsule Serum, TXA Niacinamide 15 Serum, PDRN Pink Glutathione Capsule Cleansing Foam, PDRN Silky Sunscreen Stick, Red Succinic Acid Serum, Numbuzin No.9 NAD+ PDRN Glow Boosting Toner).
-- v6 = lista aprovada da v5 + estes IDs. A v5 continua existindo até o site passar a usar a v6.
create or replace function public.duna_catalog_prices_v6()
returns jsonb
language sql stable security definer
set search_path = ''
as $function$
  select pg_catalog.jsonb_build_object(
    'version', 1,
    'products', (public.duna_catalog_prices_v5() -> 'products') ||
      coalesce(pg_catalog.jsonb_agg(pg_catalog.jsonb_build_object(
        'id', p.id, 'price', p.price,
        'available', coalesce(p.active and p.stock > 0, false)
      ) order by p.id), '[]'::jsonb)
  )
  from public.products p
  where p.id in (
    '7a22975c-86d2-4569-b321-cf96e5d9fb05',
    'b0086cf4-3291-4185-ae86-6e88e6f07462',
    '2d8e9070-9e3c-4258-aab7-4480e93b4713',
    '95818dcf-6c6a-4e3e-8bfc-4cd39afba3f1',
    '983d48f6-e540-4dd9-9e55-7b3352fbf4f5',
    '6d7ea7c2-2126-49b9-8e24-23d97335e72f',
    '82fa882c-ae3e-48a9-b27e-58598ccd8557',
    '11b1ff6c-37a6-4d1a-81c2-2f636b13b680'
  );
$function$;
revoke all on function public.duna_catalog_prices_v6() from public;
grant execute on function public.duna_catalog_prices_v6() to anon, authenticated;
commit;
