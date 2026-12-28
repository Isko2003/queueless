insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('business-images', 'business-images', true, 2097152,
        array['image/jpeg', 'image/png', 'image/webp']);

create policy "Owners can upload business images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'business-images'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and exists (select 1 from public.businesses b where b.owner_id = (select auth.uid()))
  );

create policy "Owners can read their business image files"
  on storage.objects for select to authenticated
  using (bucket_id = 'business-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Owners can delete their business image files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'business-images' and (storage.foldername(name))[1] = (select auth.uid())::text);

alter table public.businesses
  add constraint businesses_logo_path check (logo_url is null or (
    logo_url ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$'
    and split_part(logo_url, '/', 1) = owner_id::text)),
  add constraint businesses_cover_path check (cover_image_url is null or (
    cover_image_url ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$'
    and split_part(cover_image_url, '/', 1) = owner_id::text));