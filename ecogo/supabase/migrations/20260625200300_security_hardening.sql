-- Pin the function's search_path so it can't be hijacked by a malicious schema
-- earlier in the caller's search_path.
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql
set search_path = public;

-- The "product-images" bucket is public, so Supabase already serves objects
-- read-only via the public object URL without needing an RLS policy. The
-- broad SELECT policy below additionally let clients *list* every file in
-- the bucket via the API, which isn't needed for our use case (the app only
-- ever requests specific, known image paths) — removing it closes that off.
drop policy if exists "Public can view product images" on storage.objects;
