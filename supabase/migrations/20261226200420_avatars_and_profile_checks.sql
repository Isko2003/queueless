insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']);

create policy "Users can upload their own avatar"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users can read their own avatar files"
  on storage.objects for select to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

create policy "Users can delete their own avatar files"
  on storage.objects for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);

alter table public.profiles
  add constraint profiles_full_name_length
    check (full_name is null or char_length(full_name) <= 100),
  add constraint profiles_phone_format
    check (phone is null or phone ~ '^\+?[0-9 ()-]{7,20}$'),
  add constraint profiles_avatar_path check (
    avatar_url is null or (
      avatar_url ~ '^[0-9a-f-]{36}/[0-9a-f-]{36}\.(jpg|png|webp)$'
      and split_part(avatar_url, '/', 1) = id::text
    )
  );

comment on column public.profiles.avatar_url is 'Storage path in the avatars bucket, not a URL.';