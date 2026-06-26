-- The sandbox used to build this project has restricted network egress and
-- could not reach the Storage API directly, so the initial 22 catalogue
-- photos are bundled as static files in public/images/products/ instead of
-- Supabase Storage (see README "Product images" section). This policy is no
-- longer needed and is removed to keep storage.objects locked down: ongoing
-- uploads happen through Supabase Studio, authenticated as the project
-- owner, which is unaffected by anon-role policies on this table.
drop policy if exists "Temporary seed-time uploads" on storage.objects;
