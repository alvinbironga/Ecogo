insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

-- Public read access to files in this bucket
create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

-- Temporary: allow seeding the initial catalogue images via the anon key.
-- This policy is removed in a later migration once seeding is complete —
-- ongoing image uploads happen through Supabase Studio (authenticated as the
-- project owner), which is unaffected by this restriction either way.
create policy "Temporary seed-time uploads"
  on storage.objects for insert
  with check (bucket_id = 'product-images');
